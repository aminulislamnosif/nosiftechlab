(() => {
  if (document.getElementById("ntl-ai-launcher")) return;
  const style = document.createElement("style");
  style.textContent = `
  #ntl-ai-launcher{position:fixed;right:18px;bottom:18px;z-index:99999;border:0;border-radius:999px;padding:14px 18px;background:#087cf0;color:white;font:600 15px system-ui;box-shadow:0 8px 28px #0005;cursor:pointer}
  #ntl-ai-panel{position:fixed;right:18px;bottom:78px;z-index:99999;width:min(360px,calc(100vw - 28px));height:min(500px,calc(100vh - 110px));display:none;flex-direction:column;background:#071426;color:#eaf5ff;border:1px solid #1b8bd0;border-radius:18px;box-shadow:0 16px 50px #0008;overflow:hidden;font:14px system-ui}
  #ntl-ai-panel.open{display:flex}#ntl-ai-head{padding:14px;background:#0b2543;font-weight:700}#ntl-ai-log{padding:12px;overflow:auto;flex:1;display:flex;flex-direction:column;gap:10px}
  .ntl-ai-msg{padding:10px 12px;border-radius:12px;max-width:90%;white-space:pre-wrap;line-height:1.45}.ntl-ai-user{align-self:flex-end;background:#075fae}.ntl-ai-bot{align-self:flex-start;background:#102b46}
  #ntl-ai-form{display:flex;gap:7px;padding:10px;border-top:1px solid #1b4261}#ntl-ai-input{min-width:0;flex:1;border-radius:10px;border:1px solid #315875;background:#0a1d31;color:white;padding:11px}#ntl-ai-send{border:0;border-radius:10px;background:#0787e8;color:white;padding:0 14px;font-weight:700}
  `;
  document.head.appendChild(style);
  const launcher=document.createElement("button");launcher.id="ntl-ai-launcher";launcher.textContent="✦ Ask NOSIF AI";
  const panel=document.createElement("section");panel.id="ntl-ai-panel";
  panel.innerHTML='<div id="ntl-ai-head">NOSIF TECH LAB AI <span style="float:right;cursor:pointer" id="ntl-ai-close">✕</span></div><div id="ntl-ai-log"><div class="ntl-ai-msg ntl-ai-bot">আসসালামু আলাইকুম! আমি NOSIF TECH LAB AI। কী জানতে চান?</div></div><form id="ntl-ai-form"><input id="ntl-ai-input" maxlength="4000" placeholder="আপনার প্রশ্ন লিখুন..." autocomplete="off"><button id="ntl-ai-send">পাঠান</button></form>';
  document.body.append(launcher,panel);
  const log=panel.querySelector("#ntl-ai-log"),input=panel.querySelector("#ntl-ai-input");
  launcher.onclick=()=>panel.classList.toggle("open");panel.querySelector("#ntl-ai-close").onclick=()=>panel.classList.remove("open");
  panel.querySelector("#ntl-ai-form").onsubmit=async e=>{
    e.preventDefault();const message=input.value.trim();if(!message)return;
    const add=(value,cls)=>{const el=document.createElement("div");el.className="ntl-ai-msg "+cls;el.textContent=value;log.appendChild(el);log.scrollTop=log.scrollHeight;return el;};
    add(message,"ntl-ai-user");input.value="";input.disabled=true;const pending=add("উত্তর তৈরি হচ্ছে…","ntl-ai-bot");
    try{const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message})});const data=await res.json();pending.textContent=data.answer||data.error||"দুঃখিত, সমস্যা হয়েছে।";}
    catch{pending.textContent="সংযোগে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।";}
    finally{input.disabled=false;input.focus();log.scrollTop=log.scrollHeight;}
  };
})();