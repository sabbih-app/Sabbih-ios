/* Sabbih library design C (v22): CSS reskin + a portrait header on the reciter page. No library logic (playback, download, storage) is touched. */
(function(){
"use strict";
var st=document.createElement("style");st.id="libc-css";st.textContent=
"#listen .lib-grid{grid-template-columns:repeat(4,1fr);gap:14px 6px;margin-top:12px}"+
"#listen .lib-rc{border:0;background:transparent;border-radius:0;padding:0 2px;min-width:0}"+
"#listen .lib-av{width:64px;height:64px;margin:0 auto 6px;box-shadow:0 0 0 2px var(--line),0 0 0 3px var(--green)}"+
"#listen .lib-rc b{font-size:12px;line-height:1.5;font-weight:700;overflow-wrap:anywhere}"+
"#listen .lib-rc small{font-size:10.5px}"+
"@media (max-width:340px){#listen .lib-grid{grid-template-columns:repeat(3,1fr)}}"+
"#listen #libRows{display:grid;grid-template-columns:1fr 1fr;gap:10px}"+
"#listen .lib-row{flex-wrap:wrap;align-items:center;gap:6px 8px;padding:10px 10px 10px 8px;border:1px solid var(--line);border-radius:16px;background:var(--surface2);min-width:0}"+
"#listen .lib-row:last-child{border-bottom:1px solid var(--line)}"+
"#listen .lib-row .lib-n{flex:0 0 100%;min-width:0;text-align:right;font-size:12px}"+
"#listen .lib-row .lib-nm{flex:1 1 60px;min-width:0;font-size:15px}"+
"#listen .lib-row .lib-btn.sm{width:38px;height:38px;padding:0;border-radius:50%;font-size:15px;line-height:1;flex:0 0 auto}"+
"#listen .lib-mtabs{flex-wrap:wrap;overflow:visible}"+
"#listen .libc-head{display:flex;align-items:center;gap:14px;margin:12px 0 4px}"+
"#listen .libc-head .lib-av{width:84px;height:84px;margin:0;flex:0 0 auto}"+
"#listen .libc-head b{display:block;font-size:19px;line-height:1.6;color:var(--ink)}"+
"#listen .libc-head small{display:block;font-size:12.5px;color:var(--muted)}"+
"#listen .libc-rec>.card-title{display:none}";
document.head.appendChild(st);
var last=null;
document.addEventListener("click",function(e){var t=e.target&&e.target.closest&&e.target.closest("#libV1 .lib-rc");
 if(!t)return;var im=t.querySelector("img"),sp=t.querySelector(".lib-av span"),sm=t.querySelector("small"),b=t.querySelector("b");
 last={src:im?im.getAttribute("src"):null,ini:sp?sp.textContent:"",name:b?b.textContent:"",sub:sm?sm.textContent:""}},true);
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function head(){var v=document.getElementById("libV1");if(!v)return;
 var card=v.querySelector(".card");
 if(!document.getElementById("libBack")||!card||card.querySelector(".libc-head")||!last)return;
 var ttl=card.querySelector(".card-title");if(!ttl||ttl.textContent.trim()!==last.name.trim())return;
 var h=document.createElement("div");h.className="libc-head";
 h.innerHTML='<div class="lib-av"><span>'+esc(last.ini)+'</span>'+(last.src?'<img src="'+esc(last.src)+'" alt="">':'')+'</div><div><b>'+esc(last.name)+'</b><small>'+esc(last.sub)+'</small></div>';
 card.classList.add("libc-rec");ttl.parentNode.insertBefore(h,ttl)}
function arm(){var v=document.getElementById("libV1");if(!v)return false;new MutationObserver(head).observe(v,{childList:true});head();return true}
if(!arm())document.addEventListener("DOMContentLoaded",arm);
})();
