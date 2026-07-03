import{_ as W}from"./preload-helper.BlTxHScW.js";document.addEventListener("DOMContentLoaded",async()=>{const x=document.getElementById("smesh-chat-trigger"),i=document.getElementById("smesh-chat-panel"),y=document.getElementById("smesh-close-chat"),v=document.getElementById("smesh-chat-input-form"),f=document.getElementById("smesh-chat-input"),n=document.getElementById("smesh-chat-messages"),w=document.getElementById("smesh-chat-quick-options");if(!x||!i||!y||!v||!f||!n)return;const I="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljdmxqcnpyY2hhZWpqYWlxZWp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzMTk3NjUsImV4cCI6MjA5Nzg5NTc2NX0.Nrs0qmHlHWGC9d7EhWJvvvimXzMNj0Bi21ldNh2QxKY",_="https://ycvljrzrchaejjaiqejv.supabase.co/functions/v1/chat";let r=sessionStorage.getItem("smesh_chat_session_id"),k=0,E=!1;x.addEventListener("click",()=>{i.classList.contains("hidden")?(i.classList.remove("hidden"),setTimeout(()=>{i.classList.remove("scale-95","opacity-0")},10)):C()}),y.addEventListener("click",C);function C(){i&&(i.classList.add("scale-95","opacity-0"),setTimeout(()=>{i.classList.add("hidden")},300))}function T(t){let e=t;return e=e.replace(/\*\*([\s\S]*?)\*\*/g,"<strong>$1</strong>"),e=e.replace(/\*([\s\S]*?)\*/g,"<em>$1</em>"),e=e.replace(/`([^`]+)`/g,'<code class="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono text-[9px] text-pink-600">$1</code>'),e=e.replace(/^\s*[-*]\s+(.*)$/gm,'<li class="ml-4 list-disc font-light my-0.5">$1</li>'),e=e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="underline text-indigo-600 hover:text-indigo-800 font-semibold" target="_blank" rel="noopener">$1</a>'),e=e.replace(/\n/g,"<br/>"),e}function B(t){if(!n)return;const e=document.createElement("div");e.className="flex items-start space-x-2.5 justify-end",e.innerHTML=`
        <div class="bg-indigo-600 text-white p-3.5 rounded-2xl rounded-tr-none shadow-md max-w-[80%] font-light">
          ${t}
        </div>
      `,n.appendChild(e),n.scrollTop=n.scrollHeight}function j(){const t=document.createElement("div");return t.className="flex items-start space-x-2.5 smesh-typing",t.innerHTML=`
        <div class="w-6.5 h-6.5 rounded-full bg-indigo-50 text-indigo-650 flex items-center justify-center flex-shrink-0 text-[10px] font-bold border border-indigo-100">🤖</div>
        <div class="bg-white border border-[color:var(--line)] p-3 rounded-2xl rounded-tl-none text-slate-400 italic shadow-sm max-w-[80%] flex items-center gap-1 font-light">
          <span class="animate-bounce font-bold">.</span><span class="animate-bounce font-bold [animation-delay:0.2s]">.</span><span class="animate-bounce font-bold [animation-delay:0.4s]">.</span>
          <span class="text-[9px] ml-1">Typing...</span>
        </div>
      `,n.appendChild(t),n.scrollTop=n.scrollHeight,t}function q(){const t=document.createElement("div");return t.className="flex items-start space-x-2.5",t.innerHTML=`
        <div class="w-6.5 h-6.5 rounded-full bg-indigo-50 text-indigo-650 flex items-center justify-center flex-shrink-0 text-[10px] font-bold border border-indigo-100">🤖</div>
        <div class="bg-white border border-[color:var(--line)] p-3.5 rounded-2xl rounded-tl-none text-[color:var(--ink)] shadow-sm max-w-[80%] font-light leading-relaxed break-words bot-bubble-text">
        </div>
      `,n.appendChild(t),t}function H(){window.open(`https://wa.me/923422222752?text=${encodeURIComponent("Hi Haider, I am on the Smesh.dev chat widget and would like to talk about a custom automation project.")}`,"_blank")}window.submitChatWidgetLead=async function(e){e.preventDefault();const s=document.getElementById("chat-lead-name"),a=document.getElementById("chat-lead-email"),b=document.getElementById("chat-lead-phone"),c=document.getElementById("chat-lead-message"),l=document.getElementById("smesh-inline-lead-card");if(!s||!a||!b||!l)return;const m=s.value.trim(),u=a.value.trim(),d=b.value.trim(),g=c?c.value.trim():"Form submission from Smesh chat widget.";if(!m||!u||!d){alert("Please fill in all required fields.");return}const p=l.querySelector("button");p&&(p.disabled=!0,p.innerText="Submitting...");try{const{supabase:o}=await W(async()=>{const{supabase:S}=await import("./supabase.F4aHocaJ.js");return{supabase:S}},[]),{error:h}=await o.from("leads").insert({session_id:r,name:m,email:u,phone:d,interest:"Custom Automation Setup",message:g});if(h)throw h;r&&await o.from("chat_sessions").update({lead_captured:!0}).eq("id",r),l.innerHTML=`
          <div class="text-teal-700 bg-teal-50 border border-teal-150 p-3 rounded-xl font-bold text-center flex items-center justify-center gap-2">
            <span>✓</span> Saved! Haider will contact you on WhatsApp shortly.
          </div>
        `}catch(o){console.error("Lead submission failed:",o),l.innerHTML=`
          <div class="text-teal-700 bg-teal-50 border border-teal-150 p-3 rounded-xl font-bold text-center">
            Details noted! Let's connect on WhatsApp at +923422222752 directly.
          </div>
        `}};function D(){k>=2&&!E&&(E=!0,setTimeout(()=>{const t=document.createElement("div");t.className="my-2 p-4 bg-teal-50/80 border border-teal-200/60 rounded-2xl space-y-2.5 shadow-sm max-w-[85%] ml-9 animate-fadeIn",t.id="smesh-inline-lead-card",t.innerHTML=`
            <p class="font-bold text-teal-950 text-xs flex items-center gap-1.5">
              <span>📬</span> Free Automation Consultation
            </p>
            <p class="text-teal-900 font-light text-[10px] leading-relaxed">
              Want a grounded chatbot or n8n workflow for your business? Share your details to schedule a free project call:
            </p>
            <form onsubmit="submitChatWidgetLead(event)" class="space-y-1.5 text-[10px]">
              <input type="text" id="chat-lead-name" placeholder="Your Name" required class="w-full px-2.5 py-1.5 rounded-lg border border-teal-200 bg-white" />
              <input type="email" id="chat-lead-email" placeholder="Email Address" required class="w-full px-2.5 py-1.5 rounded-lg border border-teal-200 bg-white" />
              <input type="tel" id="chat-lead-phone" placeholder="WhatsApp Number" required class="w-full px-2.5 py-1.5 rounded-lg border border-teal-200 bg-white" />
              <textarea id="chat-lead-message" placeholder="Describe your workflow bottleneck..." class="w-full px-2.5 py-1.5 rounded-lg border border-teal-200 bg-white h-10 resize-none"></textarea>
              <button type="submit" class="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-1.5 font-bold transition active:scale-95 shadow">Book Free Consultation</button>
            </form>
          `,n.appendChild(t),n.scrollTop=n.scrollHeight},1500))}async function L(t){w&&w.remove(),B(t),k++;const e=j();try{const s=await fetch(_,{method:"POST",headers:{"Content-Type":"application/json",apikey:I,Authorization:`Bearer ${I}`},body:JSON.stringify({message:t,sessionId:r})});if(e.remove(),!s.ok)throw new Error("API returned error state");const b=q().querySelector(".bot-bubble-text"),c=s.body?.getReader(),l=new TextDecoder;let m=!1,u=!0,d="";if(c)for(;!m;){const{value:g,done:p}=await c.read();if(m=p,g){const o=l.decode(g);if(u&&o.startsWith("__SESSION_ID__:")){const h=o.split(`
`);r=h[0].replace("__SESSION_ID__:",""),sessionStorage.setItem("smesh_chat_session_id",r);const N=h.slice(1).join(`
`);d+=N,u=!1}else d+=o;b.innerHTML=T(d),n.scrollTop=n.scrollHeight}}D()}catch(s){console.error("Streaming error:",s),e.remove(),appendBotBubble();const a=n.lastElementChild?.querySelector(".bot-bubble-text");a&&(a.innerHTML=`
            <p class="text-rose-600 font-semibold mb-1">Server Connection Timeout</p>
            <p class="font-light text-slate-600">Direct server communication is offline. Let's talk to Haider directly on WhatsApp at +923422222752:</p>
            <button onclick="openWhatsAppEscalation()" class="mt-2.5 w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-1.5 font-bold transition flex items-center justify-center gap-1.5 active:scale-95 shadow">
              🟢 Chat on WhatsApp
            </button>
          `)}}const A=()=>{document.querySelectorAll(".smesh-quick-btn").forEach(e=>{e.addEventListener("click",s=>{s.preventDefault();const a=e.innerText.trim();a==="Direct Haider se baat karni hai"?H():L(a)})})};v.addEventListener("submit",t=>{t.preventDefault();const e=f.value.trim();e&&(f.value="",L(e))}),A()});
