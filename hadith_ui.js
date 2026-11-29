/* Sabbih hadith section redesign (v23). Style only: texts, grades and sources come unchanged from hadith-data.js and the existing code. */
(function(){
"use strict";
var s=document.createElement("style");s.id="hdUiCss";
s.textContent=
"#hadith .header{background:linear-gradient(160deg,var(--surface2,#193b37),var(--surface,#14302e));border:1px solid var(--accent,#e6d6a8);border-radius:22px;margin-bottom:12px}"+
"#hadith .card:has(#hdAbout){border-right:3px solid var(--accent,#e6d6a8);border-radius:16px;background:var(--surface,#14302e)}"+
"#hadith .hd-note{font-size:12.5px;line-height:2.05}"+
"#hdSearch{border-radius:16px!important;min-height:48px;font-size:15px!important;border:1px solid var(--accent,#e6d6a8)!important}"+
"#hdChips{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:8px;padding:6px 2px 10px;scrollbar-width:none}"+
"#hdChips::-webkit-scrollbar{display:none}#hdChips .dua-chip{flex:0 0 auto;white-space:nowrap}"+
"#hdCount{font-size:12px!important;color:var(--accent,#e6d6a8)!important}"+
"#hdList{counter-reset:hdn}"+
"#hdList .hd-item{counter-increment:hdn;position:relative;padding:14px 58px 14px 14px;border-radius:18px;background:var(--surface,#14302e);border:1px solid var(--line,#c4d4bd24);box-shadow:0 2px 0 var(--line,#c4d4bd24);transition:transform .12s}"+
"#hdList .hd-item:active{transform:scale(.985)}"+
"#hdList .hd-item::before{content:counter(hdn,arabic-indic);position:absolute;right:12px;top:14px;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--accent,#e6d6a8);border:1px solid var(--accent,#e6d6a8);background:var(--surface2,#193b37)}"+
"#hdList .hd-item b{font-size:15px;line-height:2.05;font-weight:600}"+
"#hdList .hd-item small{font-size:11.5px;flex-wrap:wrap;gap:6px 10px}"+
"#hdList .hd-item small span:last-child{color:var(--accent,#e6d6a8);border:1px solid var(--accent,#e6d6a8);border-radius:10px;padding:1px 9px}"+
"#hdMore{border-radius:16px;min-height:48px}"+
"#hdDetail .hd-bar{background:linear-gradient(180deg,var(--surface2,#193b37),var(--surface,#14302e));border-bottom:1px solid var(--accent,#e6d6a8);padding-top:calc(12px + env(safe-area-inset-top,0px))}"+
"#hdDetail .hd-bar span{font-size:14px;color:var(--accent,#e6d6a8)}"+
"#hdBody{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px 14px 30px;max-width:720px;width:100%;margin:0 auto;box-sizing:border-box}"+
"#hdBody>.hd-h:first-child{font-size:14px;line-height:2;text-align:center;color:var(--ink,#f6f0df);margin:0 0 12px!important}"+
"#hdBody .hd-matn{padding:20px 16px;border:1px solid var(--accent,#e6d6a8);border-radius:20px;background:var(--surface,#14302e);box-shadow:0 0 0 4px var(--paper,#061d18),0 0 0 5px var(--line,#c4d4bd24);font-size:22px;line-height:2.35;text-align:center}"+
"#hdBody .hd-meta{justify-content:center;margin:14px 0 6px}"+
"#hdBody .hd-chip{font-size:12.5px;padding:7px 14px;border-radius:14px}"+
"#hdBody .hd-h{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;margin:22px 0 8px}"+
"#hdBody .hd-h:not(:first-child)::before{content:'';width:8px;height:8px;transform:rotate(45deg);background:var(--accent,#e6d6a8);flex:0 0 auto}"+
"#hdBody .hd-t{font-size:14.5px;line-height:2.15;padding:12px 14px;background:var(--surface,#14302e);border:1px solid var(--line,#c4d4bd24);border-radius:14px}"+
"#hdBody .hd-ul{font-size:14px;line-height:2.1;padding:12px 30px 12px 14px;background:var(--surface,#14302e);border:1px solid var(--line,#c4d4bd24);border-radius:14px}"+
"#hdBody .hd-ul li{margin-bottom:6px}#hdBody .hd-ul li::marker{color:var(--accent,#e6d6a8)}"+
"#hdBody .hd-src{font-size:11.5px;line-height:2;text-align:center}";
document.head.appendChild(s)})();
