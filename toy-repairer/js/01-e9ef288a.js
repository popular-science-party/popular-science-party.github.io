/* 自適應一頁一畫面：程式量測、程式調整，不靠人工調字級。
   版面本身是流式的（卡片至少內容高、格子只分多餘空間），
   這支程式負責最後保證：量測實際溢出 → 先降密度（間距/圖高）
   → 再微降字級（下限 0.84，保可讀）→ 仍放不下才等比縮放。
   任一步驟都不會讓文字重疊或被裁切。容器尺寸一變自動重算。 */
window.fitOnePage=function(pageEl,fitEl){
 if(!pageEl||!fitEl||pageEl.clientHeight===0)return 1;
 var cs=getComputedStyle(pageEl);
 var padT=parseFloat(cs.paddingTop),padB=parseFloat(cs.paddingBottom);
 var padL=parseFloat(cs.paddingLeft),padR=parseFloat(cs.paddingRight);
 var availH=pageEl.clientHeight-padT-padB;
 var availW=pageEl.clientWidth-padL-padR;
 if(availH<=0||availW<=0)return 1;
 /* 頁緣批註/摺角本來就伸進右內距，寬度上限含右內距 */
 var limitW=availW+padR;
 fitEl.style.transform="";fitEl.style.width="";
 /* 手機橫放：高度太矮，縮到看不清時改成保持字級、上下滑動 */
 var phoneSide=!!document.querySelector("#frame.phone"),keepTop=fitEl.scrollTop;
 var pageKey=(fitEl.textContent||"").trim().slice(0,30);
 if(fitEl.__pageKey!==pageKey)keepTop=0;
 fitEl.__pageKey=pageKey;fitEl.classList.remove("scrollPage");
 fitEl.querySelectorAll(".tabTitle").forEach(function(t){t.style.fontSize=""});
 var density=1,fs=1;
 function apply(){
  pageEl.style.setProperty("--density",density.toFixed(3));
  pageEl.style.setProperty("--fs",fs.toFixed(3));
 }
 function overflow(){
  var ov=Math.max(fitEl.scrollHeight-availH,fitEl.scrollWidth-limitW);
  /* 卡片/按鈕內部若有文字被壓住，也算溢出（scrollHeight 會露出來） */
  var els=fitEl.querySelectorAll("button,.mn-step,.mn-fault,.mn-diagram,.tabTitle,.tabBand,.tabFoot,.mn-lockedpage,.mn-cover");
  for(var i=0;i<els.length;i++){
   ov=Math.max(ov,els[i].scrollHeight-els[i].clientHeight,
                  els[i].scrollWidth-els[i].clientWidth);
  }
  return ov;
 }
 apply();
 var guard=0;
 while(overflow()>1&&guard++<48){
  if(density>0.55)density=Math.max(0.55,density-0.09);
  else if(fs>0.84)fs=Math.max(0.84,fs-0.04);
  else break;
  apply();
 }
 if(phoneSide&&availH/Math.max(1,fitEl.scrollHeight)<.86){
  density=.7;fs=1;apply();fitEl.classList.add("scrollPage");fitEl.scrollTop=keepTop;
  fitEl.setAttribute("data-fit-scale","1.000");
  return 1;
 }
 /* 目錄標題個別保險：單張卡仍溢出就只縮那張標題（下限 14px） */
 fitEl.querySelectorAll(".tabTitle").forEach(function(t){
  var size=parseFloat(getComputedStyle(t).fontSize),g=0;
  while((t.scrollHeight>t.clientHeight+1||t.scrollWidth>t.clientWidth+1)&&size>14&&g++<14){
   size-=1;t.style.fontSize=size+"px";
  }
 });
 var scale=1;
 /* 最後保險：等比縮到剛好一頁，不設會留下溢出的下限——
    寧可整頁小一點，也永遠不重疊、不裁切。加寬版面後高度會變，
    所以迭代兩次取真正塞得下的比例。 */
 for(var si=0;si<4;si++){
  /* scrollHeight 是未縮放值，乘上目前 scale 才是實際佔位 */
  var need=Math.min(availH/Math.max(1,fitEl.scrollHeight*scale),
                    limitW/Math.max(1,fitEl.scrollWidth*scale));
  if(!(need>0)||need>=0.999)break;
  scale*=need*0.998;
  fitEl.style.width=(100/scale)+"%";
  fitEl.style.transform="scale("+scale+")";
 }
 fitEl.setAttribute("data-fit-density",density.toFixed(2));
 fitEl.setAttribute("data-fit-fs",fs.toFixed(2));
 fitEl.setAttribute("data-fit-scale",scale.toFixed(3));
 return scale;
};
/* 書頁容器尺寸改變（旋轉、視窗縮放、外框高度變化）自動重排 */
if(window.ResizeObserver){
 var __fitT=null;
 var __fitRO=new ResizeObserver(function(){
  clearTimeout(__fitT);
  __fitT=setTimeout(function(){
   var mo=document.querySelector("#manualOverlay");
   var mp=document.querySelector("#mnPage");
   var mf=mp?mp.querySelector(".mn-fit"):null;
   if(mo&&mp&&mf&&mo.classList.contains("show"))window.fitOnePage(mp,mf);
   var no=document.querySelector("#notebookOverlay");
   var nc=document.querySelector("#nbCard");
   var nf=document.querySelector("#nbPage");
   if(no&&nc&&nf&&no.classList.contains("show"))window.fitOnePage(nc,nf);
  },60);
 });
 ["#mnBook","#nbCard"].forEach(function(sel){
  var el=document.querySelector(sel);
  if(el)__fitRO.observe(el);
 });
}
