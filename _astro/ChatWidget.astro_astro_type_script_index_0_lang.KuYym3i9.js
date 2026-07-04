import{_ as S}from"./preload-helper.BlTxHScW.js";document.addEventListener("DOMContentLoaded",async()=>{const w=document.getElementById("smesh-chat-trigger"),r=document.getElementById("smesh-chat-panel"),v=document.getElementById("smesh-close-chat"),I=document.getElementById("smesh-chat-input-form"),g=document.getElementById("smesh-chat-input"),s=document.getElementById("smesh-chat-messages"),L=document.getElementById("smesh-chat-quick-options");if(!w||!r||!v||!I||!g||!s)return;let u=sessionStorage.getItem("smesh_chat_session_id");u||(u=crypto.randomUUID(),sessionStorage.setItem("smesh_chat_session_id",u));let E=0,C=!1;const f={services:`At **Smesh.dev**, we design and implement custom digital infrastructure:

- **Custom n8n Workflow Automation**: Lead routing, email responders, reporting pipelines.
- **Grounded AI Chatbots (RAG)**: Customer support bots trained on your data with human-handoff rules.
- **WhatsApp Business Automation**: Auto-order intake, product catalogs, customer service systems.
- **Business Websites, Dashboards & SaaS MVPs**: High-speed Astro pages, operational dashboards, database frontends.

All services include **100% codebase ownership** and **30-day post-launch support**.`,cost:`Our pricing is transparent and based on fixed-price project milestones:

- **Standard Workflows (n8n)**: Starting $500–$1,200 (5-10 days delivery)
- **AI Chatbots / WhatsApp Engines**: Starting $800–$3,550 (2-4 weeks delivery)
- **Custom Web Apps / SaaS MVPs**: Starting $850–$4,500 (3-5 weeks delivery)

We provide free, zero-commitment scoping audits before booking.`,whatsapp:`Our WhatsApp automation connects the official WhatsApp Cloud API directly to your Supabase or SQL database via n8n.

Key features include:
- **Interactive catalogs**: Customers browse collections and add items to their cart directly in WhatsApp.
- **Instant checkouts**: Automated checkout forms, invoicing, and payment links.
- **Automated confirmation**: Real-time delivery and shipping status notifications.
- **Database sync**: Auto-update stock levels and customer database records.`};function B(t){const e=t.toLowerCase().trim();return e.includes("service")||e.includes("offer")||e.includes("what do you do")?{response:f.services,showLeadForm:!1}:e.includes("cost")||e.includes("price")||e.includes("pricing")||e.includes("rate")||e.includes("how much")?{response:f.cost,showLeadForm:!1}:e.includes("whatsapp")||e.includes("wa.me")||e.includes("bot")||e.includes("catalog")?{response:f.whatsapp,showLeadForm:!1}:e.includes("haider")||e.includes("talk")||e.includes("contact")||e.includes("human")||e.includes("call")||e.includes("audit")||e.includes("direct")?{response:"I'd love to help connect you directly with Haider! Please fill out the brief form below to schedule a free project call:",showLeadForm:!0}:{response:"I've noted your question. Since I'm currently running in guided support mode, please submit your contact details below so Haider can get back to you directly:",showLeadForm:!0}}w.addEventListener("click",()=>{r.classList.contains("hidden")?(r.classList.remove("hidden"),setTimeout(()=>{r.classList.remove("scale-95","opacity-0")},10)):k()}),v.addEventListener("click",k);function k(){r&&(r.classList.add("scale-95","opacity-0"),setTimeout(()=>{r.classList.add("hidden")},300))}function T(t){let e=t;return e=e.replace(/\*\*([\s\S]*?)\*\*/g,"<strong>$1</strong>"),e=e.replace(/\*([\s\S]*?)\*/g,"<em>$1</em>"),e=e.replace(/`([^`]+)`/g,'<code class="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono text-[9px] text-pink-600">$1</code>'),e=e.replace(/^\s*[-*]\s+(.*)$/gm,'<li class="ml-4 list-disc font-light my-0.5">$1</li>'),e=e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="underline text-indigo-600 hover:text-indigo-800 font-semibold" target="_blank" rel="noopener">$1</a>'),e=e.replace(/\n/g,"<br/>"),e}function W(t){if(!s)return;const e=document.createElement("div");e.className="flex items-start space-x-2.5 justify-end",e.innerHTML=`
        <div class="bg-indigo-600 text-white p-3.5 rounded-2xl rounded-tr-none shadow-md max-w-[80%] font-light">
          ${t}
        </div>
      `,s.appendChild(e),s.scrollTop=s.scrollHeight}function q(){const t=document.createElement("div");return t.className="flex items-start space-x-2.5 smesh-typing",t.innerHTML=`
        <div class="w-6.5 h-6.5 rounded-full bg-indigo-50 text-indigo-650 flex items-center justify-center flex-shrink-0 text-[10px] font-bold border border-indigo-100">🤖</div>
        <div class="bg-white border border-[color:var(--line)] p-3 rounded-2xl rounded-tl-none text-slate-400 italic shadow-sm max-w-[80%] flex items-center gap-1 font-light">
          <span class="animate-bounce font-bold">.</span><span class="animate-bounce font-bold [animation-delay:0.2s]">.</span><span class="animate-bounce font-bold [animation-delay:0.4s]">.</span>
          <span class="text-[9px] ml-1">Typing...</span>
        </div>
      `,s.appendChild(t),s.scrollTop=s.scrollHeight,t}function H(){const t=document.createElement("div");return t.className="flex items-start space-x-2.5",t.innerHTML=`
        <div class="w-6.5 h-6.5 rounded-full bg-indigo-50 text-indigo-650 flex items-center justify-center flex-shrink-0 text-[10px] font-bold border border-indigo-100">🤖</div>
        <div class="bg-white border border-[color:var(--line)] p-3.5 rounded-2xl rounded-tl-none text-[color:var(--ink)] shadow-sm max-w-[80%] font-light leading-relaxed break-words bot-bubble-text">
        </div>
      `,s.appendChild(t),t}window.openWhatsAppEscalation=function(){window.open(`https://wa.me/923422222752?text=${encodeURIComponent("Hi Haider, I am on the Smesh.dev chat widget and would like to talk about a custom automation project.")}`,"_blank")},window.submitChatWidgetLead=async function(e){e.preventDefault();const a=document.getElementById("chat-lead-name"),n=document.getElementById("chat-lead-email"),c=document.getElementById("chat-lead-phone"),i=document.getElementById("chat-lead-message"),o=document.getElementById("smesh-inline-lead-card");if(!a||!n||!c||!o)return;const m=a.value.trim(),p=n.value.trim(),h=c.value.trim(),y=i?i.value.trim():"Form submission from Smesh chat widget.";if(!m||!p||!h){alert("Please fill in all required fields.");return}const d=o.querySelector("button");d&&(d.disabled=!0,d.innerText="Submitting...");try{const{supabase:l}=await S(async()=>{const{supabase:x}=await import("./supabase.F4aHocaJ.js");return{supabase:x}},[]),{error:b}=await l.from("leads").insert({session_id:u,name:m,email:p,phone:h,interest:"Custom Automation Setup",message:y});if(b)throw b;o.innerHTML=`
          <div class="text-teal-700 bg-teal-50 border border-teal-150 p-3 rounded-xl font-bold text-center flex items-center justify-center gap-2">
            <span>✓</span> Saved! Haider will contact you on WhatsApp shortly.
          </div>
        `}catch(l){console.error("Lead submission failed:",l),o.innerHTML=`
          <div class="text-teal-700 bg-teal-50 border border-teal-150 p-3 rounded-xl font-bold text-center">
            Details noted! Let's connect on WhatsApp at +923422222752 directly.
          </div>
        `}},window.submitCustomChatWidgetLead=async function(e){e.preventDefault();const a=document.getElementById("custom-lead-name"),n=document.getElementById("custom-lead-email"),c=document.getElementById("custom-lead-phone"),i=document.getElementById("custom-lead-message"),o=document.getElementById("smesh-custom-lead-card");if(!a||!n||!c||!o)return;const m=a.value.trim(),p=n.value.trim(),h=c.value.trim(),y=i?i.value.trim():"Custom inquiry from chat widget.";if(!m||!p||!h){alert("Please fill in all required fields.");return}const d=o.querySelector("button");d&&(d.disabled=!0,d.innerText="Submitting...");try{const{supabase:l}=await S(async()=>{const{supabase:x}=await import("./supabase.F4aHocaJ.js");return{supabase:x}},[]),{error:b}=await l.from("leads").insert({session_id:u,name:m,email:p,phone:h,interest:"Custom Chat Inquiry",message:y});if(b)throw b;o.innerHTML=`
          <div class="text-teal-700 bg-teal-50 border border-teal-150 p-3 rounded-xl font-bold text-center flex items-center justify-center gap-2">
            <span>✓</span> Sent! Haider will get in touch with you shortly.
          </div>
        `}catch(l){console.error("Lead submission failed:",l),o.innerHTML=`
          <div class="text-teal-700 bg-teal-50 border border-teal-150 p-3 rounded-xl font-bold text-center">
            Message noted! Let's connect on WhatsApp at +923422222752 directly.
          </div>
        `}};function _(){E>=2&&!C&&(C=!0,setTimeout(()=>{const t=document.createElement("div");t.className="my-2 p-4 bg-teal-50/80 border border-teal-200/60 rounded-2xl space-y-2.5 shadow-sm max-w-[85%] ml-9 animate-fadeIn",t.id="smesh-inline-lead-card",t.innerHTML=`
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
          `,s.appendChild(t),s.scrollTop=s.scrollHeight},1e3))}function D(t){if(document.getElementById("smesh-custom-lead-card"))return;const e=document.createElement("div");e.className="my-2 p-4 bg-teal-50/80 border border-teal-200/60 rounded-2xl space-y-2.5 shadow-sm max-w-[85%] ml-9 animate-fadeIn",e.id="smesh-custom-lead-card",e.innerHTML=`
        <p class="font-bold text-teal-950 text-xs flex items-center gap-1.5">
          <span>📬</span> Share Your Requirements
        </p>
        <p class="text-teal-900 font-light text-[10px] leading-relaxed">
          Haider will review your inquiry and reply on WhatsApp or email shortly:
        </p>
        <form onsubmit="submitCustomChatWidgetLead(event)" class="space-y-1.5 text-[10px]">
          <input type="text" id="custom-lead-name" placeholder="Your Name" required class="w-full px-2.5 py-1.5 rounded-lg border border-teal-200 bg-white" />
          <input type="email" id="custom-lead-email" placeholder="Email Address" required class="w-full px-2.5 py-1.5 rounded-lg border border-teal-200 bg-white" />
          <input type="tel" id="custom-lead-phone" placeholder="WhatsApp Number" required class="w-full px-2.5 py-1.5 rounded-lg border border-teal-200 bg-white" />
          <textarea id="custom-lead-message" placeholder="Details about your inquiry..." class="w-full px-2.5 py-1.5 rounded-lg border border-teal-200 bg-white h-12 resize-none">${t}</textarea>
          <button type="submit" class="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-1.5 font-bold transition active:scale-95 shadow">Submit Inquiry</button>
        </form>
      `,s.appendChild(e),s.scrollTop=s.scrollHeight}async function A(t){L&&L.remove(),W(t),E++;const e=q();setTimeout(async()=>{e.remove();const{response:a,showLeadForm:n}=B(t),i=H().querySelector(".bot-bubble-text");i.innerHTML=T(a),s.scrollTop=s.scrollHeight,n?D(t):_()},800)}const M=()=>{document.querySelectorAll(".smesh-quick-btn").forEach(e=>{e.addEventListener("click",a=>{a.preventDefault();const n=e.innerText.trim();n==="Talk directly to Haider"?window.openWhatsAppEscalation():A(n)})})};I.addEventListener("submit",t=>{t.preventDefault();const e=g.value.trim();e&&(g.value="",A(e))}),M()});
