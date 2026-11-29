/* Sabbih tafsir overlay (v22). Does not touch the mushaf reader: it only reads window.qLast() and adds its own button and panel. */
(function(){
"use strict";
var D=null,loading=false,panel=null,pg=1,own=false;
function $(i){return document.getElementById(i)}
function css(){var s=document.createElement("style");s.textContent=
"#tfBtn{font:inherit}#tfPanel select{max-width:42%;min-width:0}#tfPanel button{white-space:nowrap}"+
"#tfPanel{display:none;position:fixed;top:0;left:0;right:0;bottom:0;height:100vh;height:100dvh;box-sizing:border-box;overflow:hidden;z-index:80;background:var(--paper,#0b201f);color:var(--ink,#f6f0df);flex-direction:column;direction:rtl}"+
"#tfPanel.open{display:flex}"+
"#tfPanel .tf-bar{flex:0 0 auto;padding-top:calc(10px + env(safe-area-inset-top,0px))!important;display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--surface,#14302e);border-bottom:1px solid var(--line,#c4d4bd24)}"+
"#tfPanel .tf-bar b{flex:1;text-align:center;font-size:17px}"+
"#tfPanel button,#tfPanel select{font:inherit;color:inherit;background:var(--surface2,#193b37);border:1px solid var(--line,#c4d4bd24);border-radius:10px;padding:8px 12px}"+
"#tfBody{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;padding:14px 16px 24px;-webkit-overflow-scrolling:touch}"+
"#tfBody .tf-s{margin:14px 0 8px;text-align:center;color:var(--accent,#e6d6a8);font-weight:700;font-size:18px}"+
"#tfBody .tf-a{margin:0 0 14px;line-height:2;font-size:19px;font-family:Amiri,serif}"+
"#tfBody .tf-a i{font-style:normal;color:var(--accent,#e6d6a8);margin-left:6px;font-size:15px}"+
"#tfPanel .tf-foot{display:flex;gap:8px;align-items:center;padding:8px 12px calc(14px + env(safe-area-inset-bottom,0px));flex:0 0 auto;background:var(--surface,#14302e);border-top:1px solid var(--line,#c4d4bd24)}"+
"#tfPanel .tf-foot span{flex:1;text-align:center;font-size:13px;color:var(--muted,#a7b9af)}"+
"#tfBody .tf-c{margin-top:18px;padding-top:10px;border-top:1px solid var(--line,#c4d4bd24);font-size:12.5px;line-height:1.8;color:var(--muted,#a7b9af);text-align:center}"+
"#tfPanel .tf-bar{background:linear-gradient(180deg,var(--surface2,#193b37),var(--surface,#14302e));border-bottom:1px solid var(--accent,#e6d6a8)}"+
"#tfPanel .tf-bar b{font-size:18px;color:var(--accent,#e6d6a8);letter-spacing:.3px}"+
"#tfPanel .tf-bar b small{display:block;font-size:11px;font-weight:400;color:var(--muted,#a7b9af);margin-top:2px}"+
"#tfBody{padding:16px 14px 28px;max-width:720px;width:100%;margin:0 auto;box-sizing:border-box}"+
"#tfBody .tf-s{position:relative;margin:18px 0 14px;padding:10px 12px;border:1px solid var(--accent,#e6d6a8);border-radius:14px;background:var(--surface,#14302e);box-shadow:0 0 0 3px var(--paper,#0b201f),0 0 0 4px var(--line,#c4d4bd24)}"+
"#tfBody .tf-a{background:var(--surface,#14302e);border:1px solid var(--line,#c4d4bd24);border-right:3px solid var(--accent,#e6d6a8);border-radius:12px;padding:12px 14px;line-height:2.05}"+
"#tfBody .tf-sj{margin:22px 0 6px;padding:14px 14px 12px;border:1px solid var(--accent,#e6d6a8);border-radius:16px;background:var(--surface2,#193b37);text-align:center}"+
"#tfBody .tf-sj b{display:block;color:var(--accent,#e6d6a8);font-size:15px;margin-bottom:6px}"+
"#tfBody .tf-sj p{margin:0;font-size:13.5px;line-height:1.95;color:var(--ink,#f6f0df)}"+
"#tfPanel .tf-foot button{min-width:96px;border-color:var(--accent,#e6d6a8)}"+
"#tfPanel button:active{transform:scale(.97)}";
document.head.appendChild(s)}
function safe(t){var e=t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),o="&lt;span class='aya'&gt;",c="&lt;/span&gt;";var a=e.split(o).length-1,b=e.split(c).length-1;if(a!==b)return e;return e.split(o).join('<span class="aya">').split(c).join('</span>')}
function ar(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function range(p){var a=D.p[p-1],b=D.p[p];var out=[];var s=a[0],y=a[1];
 while(s<b[0]||(s===b[0]&&y<b[1])){if(s>114)break;out.push([s,y]);y++;if(y>D.t[s-1].length){s++;y=1}}return out}
function surahOf(p){return D.p[p-1][0]}
function draw(ts){
 var h="",last=0,last2=null,rs=range(pg);
 rs.forEach(function(r){
  if(r[0]!==last){last=r[0];if(r[1]===1)h+='<div class="tf-s" data-s="'+r[0]+'">سورة '+D.n[r[0]-1]+'</div>';else if(r===rs[0])h+='<div class="tf-s" data-s="'+r[0]+'">سورة '+D.n[r[0]-1]+'</div>'}
  var t=D.t[r[0]-1][r[1]-1];
  if(last2===t)return;last2=t;
  h+='<div class="tf-a">'+safe(t)+'</div>'});
 h+='<div class="tf-sj"><b>صدقة جارية</b><p>إتاحة هذا التفسير داخل التطبيق من باب الصدقة الجارية. التفسير من إصدارات مجمع الملك فهد، والتطبيق ناقل له فقط.</p></div>';
 h+='<div class="tf-c">التفسير الميسر، من إصدارات مجمع الملك فهد لطباعة المصحف الشريف (ملفات المطورين، الإصدار '+D.v+'، آخر تعديل ٢٠٢٣/٠١/٠٨). النص كما ورد في ملف المجمع دون أي تعديل، وتوزيع الصفحات من الملف نفسه. لا يُغني عن الرجوع إلى أهل العلم.</div>';
 $("tfBody").innerHTML=h;$("tfBody").scrollTop=0;
 $("tfInfo").textContent="صفحة "+ar(pg)+" من "+ar(604);
 var sel=$("tfSel");if(sel)sel.value=String(ts||surahOf(pg));
 if(ts){var bd=$("tfBody"),e=bd.querySelector('[data-s="'+ts+'"]');if(e)bd.scrollTop=Math.max(0,e.getBoundingClientRect().top-bd.getBoundingClientRect().top+bd.scrollTop-8)}}
function build(){
 panel=document.createElement("div");panel.id="tfPanel";panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");
 var opts="";for(var i=0;i<114;i++)opts+='<option value="'+(i+1)+'">'+ar(i+1)+" - "+D.n[i]+"</option>";
 panel.innerHTML='<div class="tf-bar"><button id="tfX" aria-label="رجوع إلى المصحف">✕</button><b>التفسير الميسر<small>مجمع الملك فهد لطباعة المصحف الشريف</small></b><select id="tfSel" aria-label="السورة">'+opts+'</select></div><div id="tfBody"></div><div class="tf-foot"><button id="tfPrev">▶ السابقة</button><span id="tfInfo"></span><button id="tfNext">التالية ◀</button></div>';
 document.body.appendChild(panel);
 $("tfX").onclick=close;
 $("tfPrev").onclick=function(){if(pg>1){pg--;draw()}};
 $("tfNext").onclick=function(){if(pg<604){pg++;draw()}};
 $("tfSel").onchange=function(){var s=+this.value,p=1;for(var k=1;k<=604;k++){var a=D.p[k-1];if(a[0]>s||(a[0]===s&&a[1]>1))break;p=k}pg=p;draw(s)}}
function open(){
 var cur=1;try{cur=Math.max(1,Math.min(604,Math.round(Number(window.qLast&&window.qLast())||1)))}catch(e){}
 pg=cur;
 if(window.SABBIH_TAFSIR){D=window.SABBIH_TAFSIR;show();return}
 if(loading)return;loading=true;
 var s=document.createElement("script");s.src="tafsir/sabbih-kfgqpc-data-v3.js";
 s.onload=function(){loading=false;D=window.SABBIH_TAFSIR;show()};
 s.onerror=function(){loading=false;alert("ملف التفسير غير موجود في التطبيق")};
 document.head.appendChild(s)}
var sv=null;
function show(){fnt();if(!panel)build();if(!sv)sv=[document.documentElement.style.overflow,document.body.style.overflow];document.documentElement.style.overflow="hidden";document.body.style.overflow="hidden";panel.classList.add("open");draw()}
function close(){if(panel)panel.classList.remove("open");if(sv){document.documentElement.style.overflow=sv[0];document.body.style.overflow=sv[1];sv=null}}
function addBtn(){
 var bar=document.querySelector("#qReader .qr-bar");if(!bar||$("tfBtn"))return;
 var b=document.createElement("button");b.id="tfBtn";b.type="button";b.textContent="📖 تفسير";b.setAttribute("aria-label","التفسير الميسر");
 b.addEventListener("click",function(e){e.stopPropagation();open()});
 bar.appendChild(b)}
css();addBtn();
function fnt(){if(D&&D.font&&!document.getElementById("tfFont")){var f=document.createElement("style");f.id="tfFont";f.textContent="@font-face{font-family:KfgHafs;src:url("+D.font+") format(\"truetype\")}#tfBody .aya{font-family:KfgHafs,Amiri,serif;white-space:nowrap}";document.head.appendChild(f)}}
window.sabbihTafsirClose=close;
})();
