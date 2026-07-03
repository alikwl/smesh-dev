import{_ as M}from"./preload-helper.BlTxHScW.js";document.addEventListener("DOMContentLoaded",async()=>{const x=document.getElementById("smesh-chat-trigger"),r=document.getElementById("smesh-chat-panel"),y=document.getElementById("smesh-close-chat"),v=document.getElementById("smesh-chat-input-form"),g=document.getElementById("smesh-chat-input"),n=document.getElementById("smesh-chat-messages"),w=document.getElementById("smesh-chat-quick-options");if(!x||!r||!y||!v||!g||!n)return;const I="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljdmxqcnpyY2hhZWpqYWlxZWp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzMTk3NjUsImV4cCI6MjA5Nzg5NTc2NX0.Nrs0qmHlHWGC9d7EhWJvvvimXzMNj0Bi21ldNh2QxKY",T="https://ycvljrzrchaejjaiqejv.supabase.co/functions/v1/chat",B=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;let s=sessionStorage.getItem("smesh_chat_session_id");(!s||!B.test(s))&&(s=null);let k=0,E=!1;x.addEventListener("click",()=>{r.classList.contains("hidden")?(r.classList.remove("hidden"),setTimeout(()=>{r.classList.remove("scale-95","opacity-0")},10)):C()}),y.addEventListener("click",C);function C(){r&&(r.classList.add("scale-95","opacity-0"),setTimeout(()=>{r.classList.add("hidden")},300))}function j(t){let e=t;return e=e.replace(/\*\*([\s\S]*?)\*\*/g,"<strong>$1</strong>"),e=e.replace(/\*([\s\S]*?)\*/g,"<em>$1</em>"),e=e.replace(/`([^`]+)`/g,'<code class="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono text-[9px] text-pink-600">$1</code>'),e=e.replace(/^\s*[-*]\s+(.*)$/gm,'<li class="ml-4 list-disc font-light my-0.5">$1</li>'),e=e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="underline text-indigo-600 hover:text-indigo-800 font-semibold" target="_blank" rel="noopener">$1</a>'),e=e.replace(/\n/g,"<br/>"),e}function q(t){if(!n)return;const e=document.createElement("div");e.className="flex items-start space-x-2.5 justify-end",e.innerHTML=`
        <div class="bg-indigo-600 text-white p-3.5 rounded-2xl rounded-tr-none shadow-md max-w-[80%] font-light">
          ${t}
        </div>
      `,n.appendChild(e),n.scrollTop=n.scrollHeight}function H(){const t=document.createElement("div");return t.className="flex items-start space-x-2.5 smesh-typing",t.innerHTML=`
        <div class="w-6.5 h-6.5 rounded-full bg-indigo-50 text-indigo-650 flex items-center justify-center flex-shrink-0 text-[10px] font-bold border border-indigo-100">🤖</div>
        <div class="bg-white border border-[color:var(--line)] p-3 rounded-2xl rounded-tl-none text-slate-400 italic shadow-sm max-w-[80%] flex items-center gap-1 font-light">
          <span class="animate-bounce font-bold">.</span><span class="animate-bounce font-bold [animation-delay:0.2s]">.</span><span class="animate-bounce font-bold [animation-delay:0.4s]">.</span>
          <span class="text-[9px] ml-1">Typing...</span>
        </div>
      `,n.appendChild(t),n.scrollTop=n.scrollHeight,t}function L(){const t=document.createElement("div");return t.className="flex items-start space-x-2.5",t.innerHTML=`
        <div class="w-6.5 h-6.5 rounded-full bg-indigo-50 text-indigo-650 flex items-center justify-center flex-shrink-0 text-[10px] font-bold border border-indigo-100">🤖</div>
        <div class="bg-white border border-[color:var(--line)] p-3.5 rounded-2xl rounded-tl-none text-[color:var(--ink)] shadow-sm max-w-[80%] font-light leading-relaxed break-words bot-bubble-text">
        </div>
      `,n.appendChild(t),t}function D(){window.open(`https://wa.me/923422222752?text=${encodeURIComponent("Hi Haider, I am on the Smesh.dev chat widget and would like to talk about a custom automation project.")}`,"_blank")}window.submitChatWidgetLead=async function(e){e.preventDefault();const a=document.getElementById("chat-lead-name"),o=document.getElementById("chat-lead-email"),b=document.getElementById("chat-lead-phone"),c=document.getElementById("chat-lead-message"),l=document.getElementById("smesh-inline-lead-card");if(!a||!o||!b||!l)return;const m=a.value.trim(),u=o.value.trim(),d=b.value.trim(),f=c?c.value.trim():"Form submission from Smesh chat widget.";if(!m||!u||!d){alert("Please fill in all required fields.");return}const p=l.querySelector("button");p&&(p.disabled=!0,p.innerText="Submitting...");try{const{supabase:i}=await M(async()=>{const{supabase:_}=await import("./supabase.F4aHocaJ.js");return{supabase:_}},[]),{error:h}=await i.from("leads").insert({session_id:s,name:m,email:u,phone:d,interest:"Custom Automation Setup",message:f});if(h)throw h;s&&await i.from("chat_sessions").update({lead_captured:!0}).eq("id",s),l.innerHTML=`
          <div class="text-teal-700 bg-teal-50 border border-teal-150 p-3 rounded-xl font-bold text-center flex items-center justify-center gap-2">
            <span>✓</span> Saved! Haider will contact you on WhatsApp shortly.
          </div>
        `}catch(i){console.error("Lead submission failed:",i),l.innerHTML=`
          <div class="text-teal-700 bg-teal-50 border border-teal-150 p-3 rounded-xl font-bold text-center">
            Details noted! Let's connect on WhatsApp at +923422222752 directly.
          </div>
        `}};function A(){k>=2&&!E&&(E=!0,setTimeout(()=>{const t=document.createElement("div");t.className="my-2 p-4 bg-teal-50/80 border border-teal-200/60 rounded-2xl space-y-2.5 shadow-sm max-w-[85%] ml-9 animate-fadeIn",t.id="smesh-inline-lead-card",t.innerHTML=`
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
          `,n.appendChild(t),n.scrollTop=n.scrollHeight},1500))}async function S(t){w&&w.remove(),q(t),k++;const e=H();try{const a=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",apikey:I,Authorization:`Bearer ${I}`},body:JSON.stringify({message:t,sessionId:s})});if(e.remove(),!a.ok)throw new Error("API returned error state");const b=L().querySelector(".bot-bubble-text"),c=a.body?.getReader(),l=new TextDecoder;let m=!1,u=!0,d="";if(c)for(;!m;){const{value:f,done:p}=await c.read();if(m=p,f){const i=l.decode(f);if(u&&i.startsWith("__SESSION_ID__:")){const h=i.split(`
`);s=h[0].replace("__SESSION_ID__:",""),sessionStorage.setItem("smesh_chat_session_id",s);const W=h.slice(1).join(`
`);d+=W,u=!1}else d+=i;b.innerHTML=j(d),n.scrollTop=n.scrollHeight}}A()}catch(a){console.error("Streaming error:",a),e.remove(),L();const o=n.lastElementChild?.querySelector(".bot-bubble-text");o&&(o.innerHTML=`
            <p class="text-rose-600 font-semibold mb-1">Server Connection Timeout</p>
            <p class="font-light text-slate-600">Direct server communication is offline. Let's talk to Haider directly on WhatsApp at +923422222752:</p>
            <button onclick="openWhatsAppEscalation()" class="mt-2.5 w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-1.5 font-bold transition flex items-center justify-center gap-1.5 active:scale-95 shadow">
              🟢 Chat on WhatsApp
            </button>
          `)}}const N=()=>{document.querySelectorAll(".smesh-quick-btn").forEach(e=>{e.addEventListener("click",a=>{a.preventDefault();const o=e.innerText.trim();o==="Direct Haider se baat karni hai"?D():S(o)})})};v.addEventListener("submit",t=>{t.preventDefault();const e=g.value.trim();e&&(g.value="",S(e))}),N()});
