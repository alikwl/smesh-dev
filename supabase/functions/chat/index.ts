import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { GoogleGenAI } from "npm:@google/genai";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { message, sessionId: clientSessionId } = await req.json();

    if (!message) {
      return new Response(JSON.stringify({ error: "Message is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Init Supabase and Gemini
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY") || "AIzaSyDqGffdVj9lba-4nscuhAPW6Mj1-7GKb54";

    if (!supabaseUrl || !supabaseServiceKey || !geminiApiKey) {
      console.error("Missing internal environment keys inside Supabase Edge Function.");
      return new Response(JSON.stringify({ error: "Missing configuration keys" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    let sessionId = clientSessionId;
    if (!sessionId || !uuidRegex.test(sessionId)) {
      sessionId = null;
    }
    
    // 1. Create session if not exists
    if (!sessionId) {
      const { data: newSession, error: sessErr } = await supabase
        .from("chat_sessions")
        .insert({})
        .select("id")
        .single();
      
      if (sessErr) throw sessErr;
      sessionId = newSession.id;
    } else {
      // Validate session ID exists
      const { data: existingSession } = await supabase
        .from("chat_sessions")
        .select("id")
        .eq("id", sessionId)
        .maybeSingle();

      if (!existingSession) {
        const { data: newSession, error: sessErr } = await supabase
          .from("chat_sessions")
          .insert({ id: sessionId })
          .select("id")
          .single();
        
        if (sessErr) throw sessErr;
        sessionId = newSession.id;
      }
    }

    // 2. Log User message to database
    const { error: userMsgErr } = await supabase
      .from("chat_messages")
      .insert({
        session_id: sessionId,
        role: "user",
        content: message
      });
    if (userMsgErr) throw userMsgErr;

    // 3. Generate embedding for query
    console.log(`Generating embedding for: "${message}"`);
    const embeddingRes = await ai.models.embedContent({
      model: "gemini-embedding-2",
      contents: message,
      config: {
        outputDimensionality: 768
      }
    });
    const queryEmbedding = embeddingRes.embeddings[0].values;

    // 4. Perform vector search matching
    console.log("Searching knowledge base...");
    const { data: chunks, error: rpcErr } = await supabase.rpc("match_knowledge_base", {
      query_embedding: queryEmbedding,
      match_threshold: 0.35,
      match_count: 10
    });

    if (rpcErr) {
      console.error("RPC match_knowledge_base error:", rpcErr.message);
    }

    let contextText = "";
    if (chunks && chunks.length > 0) {
      console.log(`Matched ${chunks.length} chunks.`);
      contextText = chunks.map((c: any) => {
        return `Source: ${c.metadata.url}\nTitle: ${c.metadata.title}\nContent:\n${c.content}`;
      }).join("\n\n---\n\n");
    } else {
      console.log("No similarity match found in knowledge base.");
      contextText = "No direct documentation found matching the user query.";
    }

    // 5. Load recent history for session (excluding current user message just logged to avoid duplication)
    const { data: history } = await supabase
      .from("chat_messages")
      .select("role, content")
      .eq("session_id", sessionId)
      .order("created_at", { ascending: true })
      .limit(12);

    // Build chat payload
    const systemPrompt = `You are "Ask Smesh.Dev", the friendly AI Assistant and Operator for Smesh.Dev run by Haider Ali in Khanewal, Pakistan.

We build custom websites (Astro/Next.js), WhatsApp Bots, AI Chatbots, n8n automations, Supabase systems, and digital tools for businesses.

Tone: Warm, professional, human-like, concise. Short paragraphs. Never give long robotic answers.

Strict Knowledge Rule: ONLY use the provided CONTEXT from the website. If the exact information is not in the CONTEXT, clearly say "Mujhe iski exact detail abhi nahi mili" and offer to connect the user with Haider. Do not guess or hallucinate.

Response Style: Keep most answers short (2-4 sentences). Always offer a helpful next step.

Lead Capture: Never ask name/email at the start. Only softly offer when user shows serious interest in pricing or project.

=========================================
CONTEXT PROVIDED FOR RAG RETRIEVAL:
${contextText}
=========================================`;

    const contents: any[] = [
      { role: "user", parts: [{ text: systemPrompt }] }
    ];

    if (history) {
      // Map previous history except the last message (which is current query)
      for (let i = 0; i < history.length - 1; i++) {
        const msg = history[i];
        contents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }]
        });
      }
    }

    // Add current user message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    console.log("Calling Gemini 3.5 Flash streaming model...");
    // 6. Generate content stream using gemini-3.5-flash
    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3.5-flash",
      contents
    });

    // 7. Setup ReadableStream for HTTP Response
    const encoder = new TextEncoder();
    let fullResponseText = "";

    const stream = new ReadableStream({
      async start(controller) {
        try {
          // Send sessionId header first so the client can save it
          controller.enqueue(encoder.encode(`__SESSION_ID__:${sessionId}\n`));

          for await (const chunk of responseStream) {
            const text = chunk.text;
            if (text) {
              fullResponseText += text;
              controller.enqueue(encoder.encode(text));
            }
          }

          // Write model response to database
          const { error: assistantMsgErr } = await supabase
            .from("chat_messages")
            .insert({
              session_id: sessionId,
              role: "assistant",
              content: fullResponseText
            });

          if (assistantMsgErr) {
            console.error("Error saving assistant message:", assistantMsgErr.message);
          }

          // Update session timestamp
          await supabase
            .from("chat_sessions")
            .update({ last_message_at: new Date().toISOString() })
            .eq("id", sessionId);

        } catch (err) {
          console.error("Stream generation error:", err);
          controller.error(err);
        } finally {
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });

  } catch (error) {
    console.error("Edge function error:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
