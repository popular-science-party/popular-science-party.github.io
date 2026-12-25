"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var CHARS=[
 /* 主角外型設計保留於此；遊戲中採第一人稱，玩家本人不登場、不露手 */
 {id:"apprentice",name:"學徒主角",role:"第一人稱（玩家）",rel:1.00,w:452,
  body:"梨形、中等身高，頭頂一撮呆毛",fur:"焦糖棕短毛",
  face:"圓臉盤、亮圓眼、腮紅淡",sign:"搓手想事情",idle:"rub",freq:.8,amp:1,
  line:"先別急著拆，我把手電筒拿近一點，慢慢檢查給你看。",
  fc:{eyeL:[182,245],eyeR:[306,245],er:16,mouth:[245,273],mw:48,blushL:[160,278],blushR:[330,278],br:[36,21],blushBase:.34,browY:208,browColor:"#8a5a33"},
  apps:[["ahoge",178,8,101,66,240,68,3.2]]},
 {id:"xiaoman",name:"小滿",role:"客人・第一天",rel:0.74,w:892,
  body:"矮小圓球形、兩條長垂耳",fur:"粉奶油長毛",
  face:"寬橢圓臉盤、特大圓眼、腮紅重",sign:"抱緊背包帶",idle:"hug",freq:.82,amp:.8,
  line:"我的手電筒不亮了……昨天露營回來就這樣，搖起來還有聲音。",
  fc:{eyeL:[348,286],eyeR:[541,288],er:35,mouth:[444,340],mw:44,blushL:[312,342],blushR:[578,342],br:[58,40],blushBase:.5,browY:230,browColor:"#a85f4e"},
  apps:[["earL",29,82,238,516,245,122,1.7],["earR",596,74,274,524,655,122,1.7]]},
 /* 助手外型設計保留於此，暫不登場，後續另找用途 */
 {id:"assistant",name:"助手（我）",role:"櫃檯小助手",rel:0.92,w:586,
  body:"經典圓卵形，無耳無尾",fur:"奶油米短毛",
  face:"寬圓角臉盤、溫和圓眼",sign:"抱記事本左右看",idle:"look",freq:.75,amp:1,
  line:"我記下來了。線索都在記事本裡，你慢慢想，不用急。",
  fc:{eyeL:[219,210],eyeR:[387,210],er:18,mouth:[305,246],mw:54,blushL:[202,250],blushR:[404,250],br:[38,23],blushBase:.38,browY:174,browColor:"#8f7a58"},
  apps:[]},
 {id:"granny",name:"陳奶奶",role:"客人・收音機",rel:0.80,w:685,
  body:"矮胖寬身、頭頂灰髮髻",fur:"灰藍長捲毛",
  face:"窄垂臉盤、小垂眼位置低、腮紅幾乎沒有",sign:"慢慢點頭",idle:"nod",freq:.5,amp:1.1,
  line:"這台收音機陪我好多年了，聲音沙沙的，還修得好嗎？",
  fc:{eyeL:[264,320],eyeR:[378,298],er:12,mouth:[335,348],mw:38,blushL:[250,348],blushR:[408,326],br:[32,17],blushBase:.16,browY:284,browColor:"#647d88",droopBase:.45},
  apps:[["bun",214,14,136,72,280,80,2.2]]},
 {id:"azhe",name:"阿哲",role:"客人・第三天",rel:1.28,w:435,
  body:"高瘦長身、長立耳、長尾巴",fur:"黑白斑塊毛",
  face:"窄長橢圓臉盤、眼大而銳",sign:"腳尖打拍子",idle:"beat",freq:1.05,amp:.9,
  line:"我的玩具車冒煙了……拜託你看看，別讓我哥知道。",
  /* 比例重整：底圖/耳/尾/sprite 同步橫向 1.12、縱向 0.88，
     頭與上半身佔比拉回與其他客人一致，仍高瘦長耳長尾；
     耳尾資產的矩形光暈（頭頂橫線來源）已清除 */
  fc:{eyeL:[263,301],eyeR:[325,312],er:16,mouth:[294,332],mw:52,blushL:[249,329],blushR:[338,338],br:[27,13],blushBase:.26,browY:274,browColor:"#3a3a3a"},
  apps:[["earL",177,130,101,104,224,227,2.6],["earR",294,155,110,79,345,227,2.6],["tail",11,621,209,259,157,646,4.2]]},
 {id:"laowu",name:"老吳",role:"客人・第四天",rel:0.88,w:657,
  body:"寬厚方身、短尾巴球、粗手臂",fur:"深炭褐捲毛",
  face:"特寬扁臉盤、小眼、圓眼鏡",sign:"推眼鏡",idle:"push",freq:.6,amp:.7,
  line:"嗯……這顆螺絲的牙紋磨平了。先看清楚，再動手。",
  fc:{eyeL:[329,169],eyeR:[447,175],er:14,mouth:[391,207],mw:70,blushL:[298,207],blushR:[482,210],br:[44,25],blushBase:.42,browY:134,browColor:"#4a382c"},
  apps:[["tail",31,634,117,119,135,705,3.4]]},
 {id:"aguo",name:"阿國",role:"客人・第七天",rel:0.95,w:648,
  body:"梯形大肚、短腿、頭頂三角鬃毛、小圓耳、短圓尾",fur:"深青綠短毛、奶油肚",
  face:"寬橢圓臉盤、眼距寬眼小而亮、嘴大、腮紅中",sign:"拍肚子左右搖擺",idle:"sway",freq:.7,amp:1.1,
  line:"招牌昨天加了兩串燈，昨晚一開就跳電，線還熱熱的。",
  fc:{eyeL:[240,310],eyeR:[413,310],er:19,mouth:[326,383],mw:112,blushL:[180,371],blushR:[473,371],br:[47,25],blushBase:.4,browY:263,browColor:"#14524a"},
  apps:[]},
 {id:"guest",name:"客人",role:"客人・第十天",rel:1.02,w:643,
  body:"鐘形長袍、垂尖兜帽、捲尾巴",fur:"深靛紫短毛",
  face:"圓臉盤、小眼、嘴小、腮紅淡",sign:"兜帽尖輕晃",idle:"hood",freq:.55,amp:.8,
  line:"……不在了啊。我來晚了。這音樂盒是很多年前在這裡做的，沒聲音了。",
  fc:{eyeL:[292,255],eyeR:[375,255],er:15,mouth:[334,305],mw:46,blushL:[268,292],blushR:[400,292],br:[30,16],blushBase:.3,browY:222,browColor:"#4a3a7a"},
  apps:[]}
];
function charById(id){return CHARS.filter(function(c){return c.id===id})[0]}

/* ---------- live actor engine: continuous life + expression overlay ----------
   底圖是清掉五官的無臉版；眼睛/眉毛/嘴巴/腮紅是向量零件，逐隻校準。
   呼吸、眨眼、視線、頭傾、重心、耳尾次級晃動永遠在跑，
   表情參數以指數平滑過渡疊加在上面，不切換靜態圖。 */
var EXPRS={
 calm:   {eyeOpen:1,  arc:0,droop:0,  brow:0,   browY:0,  curve:.55, open:0,  round:0,blush:1,  tear:0,slump:0, label:"平靜"},
 talk:   {eyeOpen:1,  arc:0,droop:0,  brow:.15,browY:-3, curve:.45, open:0,  round:0,blush:1.05,tear:0,slump:0,label:"說話"},
 worry:  {eyeOpen:.84,arc:0,droop:.45,brow:1,  browY:-5, curve:-.38,open:.14,round:.3,blush:.55,tear:0,slump:.4,label:"擔心"},
 sad:    {eyeOpen:.74,arc:0,droop:.72,brow:.85,browY:-2, curve:-.72,open:0,  round:0,blush:.38,tear:0,slump:.7,label:"難過"},
 happy:  {eyeOpen:1,  arc:1,droop:0,  brow:.25,browY:-8, curve:1,   open:.78,round:0,blush:1.35,tear:0,slump:-.4,label:"快樂"},
 sorrow: {eyeOpen:.56,arc:0,droop:.92,brow:1,  browY:1,  curve:-.92,open:.2, round:.2,blush:.22,tear:1,slump:1,label:"悲傷"},
 surprise:{eyeOpen:1.28,arc:0,droop:0,brow:.4, browY:-16,curve:.05, open:.6, round:1,blush:.85,tear:0,slump:-.2,label:"驚訝"},
 wait:   {eyeOpen:1,  arc:0,droop:.08,brow:.3, browY:-4, curve:.3,  open:0,  round:0,blush:.9, tear:0,slump:.1,label:"等待"},
 angry:  {eyeOpen:.8, arc:0,droop:.3, brow:-1, browY:7,  curve:-.55,open:.3, round:0,blush:.7, tear:0,slump:.2,label:"生氣"}
};
var PARAM_KEYS=Object.keys(EXPRS.calm).filter(function(k){return k!=="label"});
var actors=[],actorSeq=0;
var blinkEnabled=true,blinkRate=1;
var reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function svgEl(tag,attrs){var e=document.createElementNS("http://www.w3.org/2000/svg",tag);
  for(var k in attrs)e.setAttribute(k,attrs[k]);return e}
/* ===== 電路接線美工零件庫（2026-12-23）=====
   全關卡共用同一套微縮寫實語言：光源右上、接觸影在左下、
   絕緣皮五層（影／暗邊／本體／中間調／高光）做出圓柱光澤，
   銅芯／線耳／焊點／端子螺絲／彈簧片／開關座／PCB 走線與
   元件（電阻／電容／IC／喇叭／馬達）都由這裡出，逐關組裝，
   不再各關自己畫扁平線條。p 是漸層 id 前綴，避免跨 SVG 撞名。 */
var WIRE_COL={
 red:{edge:"#571208",body:"#b02a1a",mid:"#cf4630",hi:"#ffb59a"},
 black:{edge:"#0a0a0c",body:"#232327",mid:"#3c3c44",hi:"#c9d2da"},
 blue:{edge:"#10283f",body:"#24507e",mid:"#35699e",hi:"#a9cbe8"},
 yellow:{edge:"#7a5410",body:"#d9a41e",mid:"#efc33e",hi:"#ffe9a8"},
 brown:{edge:"#3a2110",body:"#6d4423",mid:"#8a5a30",hi:"#e0b98a"},
 green:{edge:"#0f2c22",body:"#1f6b4a",mid:"#2c8a60",hi:"#a8dcc0"},
 white:{edge:"#8a7a5e",body:"#e8dcc0",mid:"#f6eed8",hi:"#ffffff"}};
function cWire(d,col,w){
 var c=WIRE_COL[col]||WIRE_COL.red;w=w||9;
 function p(stroke,sw,op,tr){
  return '<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+sw
   +'" stroke-linecap="round" stroke-linejoin="round"'
   +(op?' opacity="'+op+'"':"")+(tr?' transform="'+tr+'"':"")+"/>";
 }
 return p("rgba(28,11,3,.38)",w+2.5,1,"translate(2.5 4.5)")
  +p(c.edge,w+3.2)+p(c.body,w)
  +p(c.mid,(w*.58).toFixed(1),.55,"translate(-.7 -1.1)")
  +p(c.hi,Math.max(1.4,w*.26).toFixed(1),.8,"translate(-1.5 -2.3)");
}
function cTrace(d,w){
 w=w||7;
 function p(stroke,sw,op,tr){
  return '<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+sw
   +'" stroke-linecap="round" stroke-linejoin="round"'
   +(op?' opacity="'+op+'"':"")+(tr?' transform="'+tr+'"':"")+"/>";
 }
 return p("rgba(6,26,18,.5)",w+3.5)+p("#b57e2e",w)
  +p("#e8c85a",(w*.42).toFixed(1),.75,"translate(-.6 -.8)");
}
function cDefs(p){
 function rg(id,stops,cx,cy){
  var s='<radialGradient id="'+p+id+'" cx="'+(cx||.35)+'" cy="'+(cy||.3)+'" r=".9">';
  stops.forEach(function(st){s+='<stop offset="'+st[0]+'" stop-color="'+st[1]+'"/>'});
  return s+"</radialGradient>";
 }
 function lg(id,stops,x2,y2){
  var s='<linearGradient id="'+p+id+'" x1="0" y1="0" x2="'+(x2||0)+'" y2="'+(y2||1)+'">';
  stops.forEach(function(st){s+='<stop offset="'+st[0]+'" stop-color="'+st[1]+'"/>'});
  return s+"</linearGradient>";
 }
 return "<defs>"
  +rg("brass",[[0,"#f7e2a0"],[.45,"#d9a94e"],[.8,"#a97c2c"],[1,"#7a5410"]])
  +rg("steel",[[0,"#f2f5f7"],[.45,"#c7ccd0"],[.8,"#8a9096"],[1,"#5f666c"]])
  +rg("copper",[[0,"#f0b27a"],[.45,"#d98a4a"],[.8,"#a85a28"],[1,"#7c3f18"]])
  +rg("solder",[[0,"#ffffff"],[.4,"#dde3e8"],[.75,"#aeb6ba"],[1,"#7d8489"]],.38,.32)
  +rg("glass",[[0,"#fffbe8"],[.55,"#fdf0c0"],[1,"#e8cf8a"]],.42,.38)
  +rg("cone",[[0,"#e8d9b8"],[.55,"#cbb083"],[1,"#9a7c4e"]],.5,.5)
  +lg("batt",[[0,"#8a6420"],[.14,"#e8b81e"],[.34,"#ffd93e"],[.62,"#f2cd2e"],[.88,"#c99414"],[1,"#7a5410"]],1,0)
  +lg("motor",[[0,"#eef1f3"],[.3,"#c7ccd0"],[.62,"#9aa1a6"],[.88,"#6d747a"],[1,"#4c5257"]])
  +lg("tape",[[0,"#55555c"],[.4,"#1c1c20"],[.75,"#101013"],[1,"#33333a"]])
  +lg("bake",[[0,"#7a3a2a"],[.35,"#a83a26"],[.75,"#8f2c1c"],[1,"#5d1a10"]])
  +lg("cream",[[0,"#fdf6e0"],[.55,"#f0dfb4"],[1,"#d9be86"]])
  +lg("chip",[[0,"#3c3c44"],[.5,"#232327"],[1,"#101013"]])
  +"</defs>";
}
function cSolder(p,x,y,r){
 return '<ellipse cx="'+x+'" cy="'+(y+r*.32)+'" rx="'+(r*1.05)+'" ry="'+(r*.5)
  +'" fill="rgba(28,11,3,.3)"/>'
  +'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+(r*.8)+'" fill="url(#'+p+'solder)"/>'
  +'<ellipse cx="'+(x-r*.34)+'" cy="'+(y-r*.34)+'" rx="'+(r*.36)+'" ry="'+(r*.22)
  +'" fill="rgba(255,255,255,.9)"/>';
}
function cScrew(p,x,y,r,ang,mat){
 mat=mat||"brass";ang=ang||0;
 return '<ellipse cx="'+(x+1.5)+'" cy="'+(y+r*.55)+'" rx="'+(r*1.15)+'" ry="'+(r*.5)
  +'" fill="rgba(28,11,3,.35)"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.22)+'" fill="url(#'+p+mat+')" opacity=".55"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+p+mat
  +')" stroke="rgba(70,45,10,.65)" stroke-width="1.6"/>'
  +'<g transform="rotate('+ang+" "+x+" "+y+')">'
  +'<rect x="'+(x-r*.78)+'" y="'+(y-r*.19)+'" width="'+(r*1.56)+'" height="'+(r*.38)
  +'" rx="'+(r*.19)+'" fill="rgba(52,34,8,.82)"/>'
  +'<rect x="'+(x-r*.78)+'" y="'+(y+r*.19)+'" width="'+(r*1.56)+'" height="'+(r*.14)
  +'" rx="'+(r*.07)+'" fill="rgba(255,244,210,.55)"/></g>'
  +'<path d="M'+(x-r*.62)+" "+(y-r*.62)+" A"+r+" "+r+" 0 0 1 "+(x+r*.3)+" "+(y-r*.92)
  +'" fill="none" stroke="rgba(255,250,230,.85)" stroke-width="'+Math.max(1.6,r*.16)
  +'" stroke-linecap="round"/>';
}
function cLug(p,x,y,r,rot,conn){
 var s='<g transform="translate('+x+" "+y+") rotate("+(rot||0)+')">'
  +'<ellipse cx="2" cy="'+(r*.7)+'" rx="'+(r*1.05)+'" ry="'+(r*.42)+'" fill="rgba(28,11,3,.35)"/>'
  +'<rect x="-6.5" y="'+(-r-15)+'" width="13" height="17" rx="3.5" fill="url(#'+p+'copper)"'
  +' stroke="rgba(90,45,12,.6)" stroke-width="1.4"/>'
  +'<path d="M-6.5 '+(-r-9)+" H6.5 M-6.5 "+(-r-4)+' H6.5" stroke="rgba(90,45,12,.55)"'
  +' stroke-width="1.8"/>'
  +'<circle r="'+r+'" fill="none" stroke="url(#'+p+'copper)" stroke-width="'+(r*.52)+'"/>'
  +'<circle r="'+(r*.74)+'" fill="rgba(40,20,6,.28)"/>'
  +'<path d="M'+(-r*.72)+" "+(-r*.72)+" A"+r+" "+r+" 0 0 1 "+(r*.35)+" "+(-r*.94)
  +'" fill="none" stroke="rgba(255,240,210,.9)" stroke-width="'+Math.max(1.8,r*.2)
  +'" stroke-linecap="round"/>';
 if(conn)s+='<circle r="'+(r*.78)+'" fill="url(#'+p+'steel)" opacity=".92"/>'
  +cScrew(p,0,0,r*.58,32,"brass");
 return s+"</g>";
}
function cBare(x,y,len,rot,spread){
 var shades=["#e8a05e","#d98a4a","#c47434","#f0b27a","#b5622a","#e09550"],s="";
 spread=spread||7;
 for(var i=0;i<6;i++){
  var yy=(i-2.5)*2.6,wave=(i%2?3.2:-3.2);
  s+='<path d="M'+(-len/2)+" "+yy+" C"+(-len/6)+" "+(yy+wave)+" "+(len/6)+" "+(yy-wave)
   +" "+(len/2)+" "+(yy+(i-2.5)*spread/2.5)+'" fill="none" stroke="'+shades[i]
   +'" stroke-width="2.7" stroke-linecap="round"/>';
 }
 return '<g transform="translate('+x+" "+y+") rotate("+(rot||0)+')">'+s+"</g>";
}
function cTape(p,x,y,w,h,rot){
 var s='<g transform="translate('+x+" "+y+") rotate("+(rot||0)+')">'
  +'<rect x="'+(-w/2+3)+'" y="'+(-h/2+5)+'" width="'+w+'" height="'+h+'" rx="9"'
  +' fill="rgba(28,11,3,.38)"/>'
  +'<rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="9"'
  +' fill="url(#'+p+'tape)" stroke="rgba(255,235,190,.45)" stroke-width="1.8"/>';
 for(var i=-1;i<=1;i++)
  s+='<path d="M'+(i*w/3-w/7)+" "+(h/2-2)+" L"+(i*w/3+w/7)+" "+(-h/2+2)
   +'" stroke="rgba(255,255,255,.16)" stroke-width="5" stroke-linecap="round"/>';
 s+='<rect x="'+(-w/2+4)+'" y="'+(-h/2+3)+'" width="'+(w-8)+'" height="'+(h*.3)
  +'" rx="'+(h*.15)+'" fill="rgba(255,255,255,.2)"/>'
  +'<path d="M'+(-w/2+3)+" "+(h/2-3)+" H"+(w/2-3)
  +'" stroke="rgba(0,0,0,.55)" stroke-width="2.5" stroke-linecap="round"/></g>';
 return s;
}
function cBattery(p,x,y,w,h){
 var s='<ellipse cx="'+(x+3)+'" cy="'+(y+h/2+3)+'" rx="'+(w*.55)+'" ry="7"'
  +' fill="rgba(28,11,3,.35)"/>'
  +'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="9"'
  +' fill="url(#'+p+'batt)" stroke="rgba(110,75,10,.55)" stroke-width="1.6"/>'
  +'<path d="M'+(x-w/2)+" "+(y+h*.08)+" L"+(x+w/2)+" "+(y-h*.14)+" L"+(x+w/2)+" "
  +(y+h*.3)+" L"+(x-w/2)+" "+(y+h*.5)+' Z" fill="rgba(232,110,26,.88)"/>'
  +'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="11" rx="5"'
  +' fill="url(#'+p+'steel)"/>'
  +'<rect x="'+(x-8)+'" y="'+(y-h/2-9)+'" width="16" height="10" rx="3"'
  +' fill="url(#'+p+'steel)" stroke="rgba(70,75,80,.6)" stroke-width="1.3"/>'
  +'<rect x="'+(x-w/2+3)+'" y="'+(y+h/2-8)+'" width="'+(w-6)+'" height="5" rx="2.5"'
  +' fill="rgba(110,75,10,.5)"/>'
  +'<rect x="'+(x-w*.3)+'" y="'+(y-h/2+13)+'" width="'+(w*.17)+'" height="'+(h-24)
  +'" rx="'+(w*.08)+'" fill="rgba(255,255,255,.34)"/>'
  +'<text x="'+x+'" y="'+(y-h*.22)+'" text-anchor="middle" font-size="21"'
  +' font-weight="900" fill="#5d4208">＋</text>'
  +'<text x="'+x+'" y="'+(y+h*.44)+'" text-anchor="middle" font-size="21"'
  +' font-weight="900" fill="#5d4208">－</text>';
 return s;
}
function cBulb(p,x,y,r,lit){
 var s="";
 if(lit)s+='<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.85)
  +'" fill="rgba(255,214,110,.4)"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*1.3)
  +'" fill="rgba(255,232,160,.5)"/>';
 s+='<path d="M'+(x-r*.46)+" "+(y+r*.66)+" L"+(x-r*.4)+" "+(y+r*1.28)+" H"+(x+r*.4)
  +" L"+(x+r*.46)+" "+(y+r*.66)+' Z" fill="url(#'+p+'brass)"'
  +' stroke="rgba(110,75,10,.6)" stroke-width="1.6"/>'
  +'<path d="M'+(x-r*.44)+" "+(y+r*.88)+" H"+(x+r*.44)+" M"+(x-r*.42)+" "+(y+r*1.06)
  +" H"+(x+r*.42)+'" stroke="rgba(110,75,10,.55)" stroke-width="2.4"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+p+'glass)"'
  +' stroke="'+(lit?"#d98a1e":"#a97c2c")+'" stroke-width="2.6"/>'
  +'<path d="M'+(x-r*.34)+" "+(y+r*.62)+" L"+(x-r*.2)+" "+(y-r*.05)+" L"+x+" "+(y+r*.3)
  +" L"+(x+r*.2)+" "+(y-r*.05)+" L"+(x+r*.34)+" "+(y+r*.62)+'" fill="none" stroke="'
  +(lit?"#e8720c":"#8a6a4a")+'" stroke-width="'+(lit?3.6:2.8)+'" stroke-linecap="round"'
  +' stroke-linejoin="round"/>'
  +'<path d="M'+(x-r*.58)+" "+(y-r*.55)+" A"+(r*.82)+" "+(r*.82)+" 0 0 1 "+(x-r*.1)+" "
  +(y-r*.8)+'" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="3.4"'
  +' stroke-linecap="round"/>'
  +'<circle cx="'+x+'" cy="'+(y-r-2)+'" r="3.6" fill="url(#'+p+'steel)"/>';
 return s;
}
function cResistor(p,x,y,len,ang){
 var bands=["#b83224","#6d4423","#d9a41e","#c7ccd0"],s="";
 s+='<g transform="translate('+x+" "+y+") rotate("+(ang||0)+')">'
  +'<path d="M'+(-len/2)+' 0 H'+(len/2)+'" stroke="#aeb6ba" stroke-width="3.2"'
  +' stroke-linecap="round"/>'
  +'<rect x="'+(-len*.28)+'" y="-7.5" width="'+(len*.56)+'" height="15" rx="7.5"'
  +' fill="#e3c491" stroke="#a97c2c" stroke-width="1.6"/>';
 bands.forEach(function(b,i){
  s+='<rect x="'+(-len*.28+5+i*len*.13)+'" y="-7.5" width="4.6" height="15" fill="'+b+'"/>';
 });
 s+='<rect x="'+(-len*.28+3)+'" y="-6" width="'+(len*.56-6)+'" height="4.4" rx="2.2"'
  +' fill="rgba(255,255,255,.45)"/></g>';
 return s;
}
function cCap(p,x,y,r,h){
 return '<ellipse cx="'+(x+2)+'" cy="'+(y+h/2+2)+'" rx="'+r+'" ry="5"'
  +' fill="rgba(10,20,14,.4)"/>'
  +'<rect x="'+(x-r)+'" y="'+(y-h/2)+'" width="'+(r*2)+'" height="'+h+'" rx="4"'
  +' fill="url(#'+p+'chip)"/>'
  +'<rect x="'+(x+r*.34)+'" y="'+(y-h/2)+'" width="'+(r*.62)+'" height="'+h
  +'" fill="#d9c9a0"/>'
  +'<text x="'+(x+r*.65)+'" y="'+(y+4)+'" text-anchor="middle" font-size="13"'
  +' font-weight="900" fill="#4a3a20">－</text>'
  +'<ellipse cx="'+x+'" cy="'+(y-h/2)+'" rx="'+r+'" ry="'+(r*.34)
  +'" fill="url(#'+p+'steel)"/>'
  +'<path d="M'+(x-r*.55)+" "+(y-h/2)+" H"+(x+r*.55)+" M"+x+" "+(y-h/2-r*.24)+" V"
  +(y-h/2+r*.24)+'" stroke="rgba(70,75,80,.7)" stroke-width="1.8"/>'
  +'<rect x="'+(x-r*.72)+'" y="'+(y-h/2+4)+'" width="'+(r*.34)+'" height="'+(h-8)
  +'" rx="'+(r*.17)+'" fill="rgba(255,255,255,.28)"/>';
}
function cIC(p,x,y,w,h){
 var s='<rect x="'+(x-w/2+3)+'" y="'+(y-h/2+5)+'" width="'+w+'" height="'+h+'" rx="5"'
  +' fill="rgba(10,20,14,.4)"/>';
 for(var i=0;i<5;i++){
  var py=y-h/2+8+i*(h-16)/4;
  s+='<rect x="'+(x-w/2-9)+'" y="'+(py-2.4)+'" width="10" height="4.8" rx="1.6"'
   +' fill="url(#'+p+'steel)"/><rect x="'+(x+w/2-1)+'" y="'+(py-2.4)
   +'" width="10" height="4.8" rx="1.6" fill="url(#'+p+'steel)"/>';
 }
 s+='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="5"'
  +' fill="url(#'+p+'chip)" stroke="rgba(0,0,0,.6)" stroke-width="1.4"/>'
  +'<path d="M'+(x-9)+" "+(y-h/2)+" A9 9 0 0 0 "+(x+9)+" "+(y-h/2)
  +'" fill="rgba(255,255,255,.16)"/>'
  +'<circle cx="'+(x-w/2+11)+'" cy="'+(y-h/2+11)+'" r="3.4" fill="rgba(255,255,255,.5)"/>'
  +'<rect x="'+(x-w/2+5)+'" y="'+(y-h/2+4)+'" width="'+(w-10)+'" height="5" rx="2.5"'
  +' fill="rgba(255,255,255,.2)"/>';
 return s;
}
function cCoil(p,x,y,r){
 var s='<rect x="'+(x-r-5)+'" y="'+(y+r*.72)+'" width="'+((r+5)*2)+'" height="9" rx="3"'
  +' fill="#4a3a20"/>';
 for(var i=0;i<5;i++)
  s+='<ellipse cx="'+x+'" cy="'+(y-r*.62+i*r*.31)+'" rx="'+r+'" ry="'+(r*.2)
   +'" fill="none" stroke="url(#'+p+'copper)" stroke-width="4.6"/>';
 s+='<ellipse cx="'+x+'" cy="'+(y-r*.72)+'" rx="'+(r*.52)+'" ry="'+(r*.2)
  +'" fill="#6d4a2a"/>';
 return s;
}
function cSpeaker(p,x,y,r){
 var s='<circle cx="'+(x+3)+'" cy="'+(y+5)+'" r="'+r+'" fill="rgba(10,20,14,.4)"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+p+'steel)"'
  +' stroke="rgba(70,75,80,.65)" stroke-width="2"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.88)+'" fill="#3a352c"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.8)+'" fill="url(#'+p+'cone)"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.52)+'" fill="none"'
  +' stroke="rgba(120,90,50,.45)" stroke-width="2.4"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.3)+'" fill="url(#'+p+'cone)"'
  +' stroke="rgba(120,90,50,.55)" stroke-width="1.8"/>'
  +'<path d="M'+(x-r*.52)+" "+(y-r*.52)+" A"+(r*.74)+" "+(r*.74)+" 0 0 1 "+(x-r*.05)
  +" "+(y-r*.74)+'" fill="none" stroke="rgba(255,250,230,.75)" stroke-width="4"'
  +' stroke-linecap="round"/>';
 [[-.72,-.72],[.72,-.72],[-.72,.72],[.72,.72]].forEach(function(o){
  s+=cScrew(p,x+o[0]*r,y+o[1]*r,r*.11,40,"steel");
 });
 s+='<rect x="'+(x-r*.34)+'" y="'+(y+r*.86)+'" width="13" height="10" rx="2.5"'
  +' fill="url(#'+p+'brass)"/><rect x="'+(x+r*.34-13)+'" y="'+(y+r*.86)
  +'" width="13" height="10" rx="2.5" fill="url(#'+p+'brass)"/>'
  +cSolder(p,x-r*.34+6.5,y+r*.86+5,5)+cSolder(p,x+r*.34-6.5,y+r*.86+5,5);
 return s;
}
function cMotor(p,x,y,w,h){
 var s='<ellipse cx="'+(x+3)+'" cy="'+(y+h/2+4)+'" rx="'+(w*.52)+'" ry="8"'
  +' fill="rgba(28,11,3,.35)"/>'
  +'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="'+(h*.34)
  +'" fill="url(#'+p+'motor)" stroke="rgba(70,75,80,.6)" stroke-width="1.8"/>'
  +'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+(w*.2)+'" height="'+h+'" rx="'+(h*.3)
  +'" fill="rgba(70,75,80,.4)"/>'
  +'<rect x="'+(x-w*.08)+'" y="'+(y-h/2+3)+'" width="'+(w*.34)+'" height="'+(h-6)
  +'" rx="4" fill="rgba(31,122,109,.75)"/>'
  +'<rect x="'+(x-w/2+6)+'" y="'+(y-h*.36)+'" width="'+(w-12)+'" height="'+(h*.2)
  +'" rx="'+(h*.1)+'" fill="rgba(255,255,255,.4)"/>'
  +'<rect x="'+(x+w/2-2)+'" y="'+(y-4.5)+'" width="17" height="9" rx="3"'
  +' fill="url(#'+p+'steel)"/>'
  +cScrew(p,x-w*.4,y-h*.26,5.4,24,"steel")+cScrew(p,x-w*.4,y+h*.26,5.4,70,"steel")
  +'<rect x="'+(x-w*.3)+'" y="'+(y+h/2-2)+'" width="12" height="11" rx="2.5"'
  +' fill="url(#'+p+'brass)"/><rect x="'+(x+w*.16)+'" y="'+(y+h/2-2)
  +'" width="12" height="11" rx="2.5" fill="url(#'+p+'brass)"/>'
  +cSolder(p,x-w*.3+6,y+h/2+3.5,5)+cSolder(p,x+w*.16+6,y+h/2+3.5,5);
 return s;
}
function cGear(p,x,y,r,teeth){
 var pts="",i,a,rr;
 for(i=0;i<teeth*4;i++){
  a=i/(teeth*4)*Math.PI*2;rr=(i%4===1||i%4===2)?r:r*.84;
  pts+=(x+Math.cos(a)*rr).toFixed(1)+","+(y+Math.sin(a)*rr).toFixed(1)+" ";
 }
 var s='<circle cx="'+(x+2.5)+'" cy="'+(y+4)+'" r="'+(r*.92)
  +'" fill="rgba(28,11,3,.32)"/>'
  +'<polygon points="'+pts+'" fill="url(#'+p+'brass)"'
  +' stroke="rgba(110,75,10,.65)" stroke-width="1.8" stroke-linejoin="round"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.62)+'" fill="none"'
  +' stroke="rgba(110,75,10,.5)" stroke-width="2.2"/>';
 for(i=0;i<4;i++){
  a=i*Math.PI/2+.5;
  s+='<circle cx="'+(x+Math.cos(a)*r*.44)+'" cy="'+(y+Math.sin(a)*r*.44)
   +'" r="'+(r*.15)+'" fill="rgba(80,50,14,.5)"/>';
 }
 s+='<circle cx="'+x+'" cy="'+y+'" r="'+(r*.24)+'" fill="url(#'+p+'steel)"'
  +' stroke="rgba(70,75,80,.6)" stroke-width="1.6"/>'
  +'<path d="M'+(x-r*.55)+" "+(y-r*.55)+" A"+(r*.78)+" "+(r*.78)+" 0 0 1 "+(x-r*.02)
  +" "+(y-r*.78)+'" fill="none" stroke="rgba(255,250,230,.8)" stroke-width="3.4"'
  +' stroke-linecap="round"/>';
 return s;
}
function cSpring(x,y,w,h,horiz){
 var s="",i,n=6;
 for(i=0;i<n;i++){
  var t=-.5+(i+.5)/n;
  s+=horiz
   ?'<ellipse cx="'+(x+t*w)+'" cy="'+y+'" rx="'+(w/n*.3)+'" ry="'+(h/2)
    +'" fill="none" stroke="#aeb6ba" stroke-width="3.6"/>'
   :'<ellipse cx="'+x+'" cy="'+(y+t*h)+'" rx="'+(w/2)+'" ry="'+(h/n*.3)
    +'" fill="none" stroke="#aeb6ba" stroke-width="3.6"/>';
 }
 s+=horiz
  ?'<path d="M'+(x-w/2)+" "+(y-h*.3)+" H"+(x+w/2)
   +'" stroke="rgba(255,255,255,.75)" stroke-width="1.8" stroke-linecap="round"/>'
  :'<path d="M'+(x-w*.3)+" "+(y-h/2)+" V"+(y+h/2)
   +'" stroke="rgba(255,255,255,.75)" stroke-width="1.8" stroke-linecap="round"/>';
 return s;
}
function cClip(x,y,rot,dark){
 return '<g transform="translate('+x+" "+y+") rotate("+(rot||0)+')">'
  +'<rect x="-11" y="-8" width="22" height="16" rx="5" fill="'
  +(dark?"#4a4038":"#e8dcc0")+'" stroke="rgba(90,65,35,.55)" stroke-width="1.6"/>'
  +'<rect x="-11" y="-8" width="22" height="6" rx="3" fill="rgba(255,255,255,.4)"/>'
  +'<circle cx="0" cy="3.4" r="2.8" fill="rgba(90,65,35,.75)"/></g>';
}
function cSwitchBase(p,x,y,w,h){
 return '<rect x="'+(x-w/2+3)+'" y="'+(y-h/2+5)+'" width="'+w+'" height="'+h+'" rx="11"'
  +' fill="rgba(28,11,3,.38)"/>'
  +'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="11"'
  +' fill="url(#'+p+'bake)" stroke="rgba(70,25,12,.65)" stroke-width="1.8"/>'
  +'<rect x="'+(x-w/2+5)+'" y="'+(y-h/2+4)+'" width="'+(w-10)+'" height="'+(h*.34)
  +'" rx="8" fill="rgba(255,220,190,.3)"/>'
  +cScrew(p,x-w/2+13,y,6,28,"steel")+cScrew(p,x+w/2-13,y,6,64,"steel");
}
function cLabel(x,y,t,size,anchor,fill){
 /* 手機上背板約 330px 寬、viewBox 760，字級放大 1.35 倍＋描邊，
    零件標籤才讀得到；描邊讓標籤壓在光暈/線條上也不被洗掉 */
 anchor=anchor||"middle";fill=fill||"#ffe9c4";size=Math.round((size||19)*1.35);
 var dark=fill==="#ffe9c4"||fill==="#fff6e0";
 return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size
  +'" font-weight="900" letter-spacing="1" fill="'+fill+'" stroke="'
  +(dark?"rgba(30,16,4,.72)":"rgba(255,248,230,.85)")+'" stroke-width="'
  +(size*.16).toFixed(1)+'" paint-order="stroke" stroke-linejoin="round">'+t+"</text>";
}
function cVia(x,y){
 return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="#d9a94e"'
  +' stroke="rgba(110,75,10,.7)" stroke-width="1.6"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="2.6" fill="#14352a"/>';
}
function cCornerScrews(p,w,h,inset){
 inset=inset||22;
 return cScrew(p,inset,inset,8,24,"steel")+cScrew(p,w-inset,inset,8,58,"steel")
  +cScrew(p,inset,h-inset,8,76,"steel")+cScrew(p,w-inset,h-inset,8,12,"steel");
}
function makeActor(char,heightCss){
  var fc=char.fc,uid="g"+(++actorSeq);
  var el=document.createElement("div");el.className="actor";
  el.style.aspectRatio=char.w+" / 900";
  if(heightCss)el.style.height=heightCss;
  el.setAttribute("role","img");el.setAttribute("aria-label",char.name);
  var base=document.createElement("img");base.className="base";
  base.src=assetUrl("assets/"+char.id+"-base.webp");base.alt="";el.appendChild(base);
  var appEls=char.apps.map(function(a,i){
    var im=document.createElement("img");im.className="app";im.alt="";
    im.src=assetUrl("assets/"+char.id+"-"+a[0]+".webp");
    im.style.left=(a[1]/char.w*100)+"%";im.style.top=(a[2]/900*100)+"%";
    im.style.width=(a[3]/char.w*100)+"%";
    im.style.transformOrigin=((a[5]-a[1])/a[3]*100)+"% "+((a[6]-a[2])/a[4]*100)+"%";
    el.appendChild(im);return im;
  });
  var svg=svgEl("svg",{viewBox:"0 0 "+char.w+" 900","class":"face","aria-hidden":"true"});
  var defs=svgEl("defs",{});
  var grad=svgEl("radialGradient",{id:uid});
  grad.appendChild(svgEl("stop",{offset:"0%","stop-color":"#f2938c","stop-opacity":".85"}));
  grad.appendChild(svgEl("stop",{offset:"70%","stop-color":"#f2938c","stop-opacity":".38"}));
  grad.appendChild(svgEl("stop",{offset:"100%","stop-color":"#f2938c","stop-opacity":"0"}));
  defs.appendChild(grad);svg.appendChild(defs);
  var gFace=svgEl("g",{});svg.appendChild(gFace);
  function layer(name){var g=svgEl("g",{"data-layer":name});gFace.appendChild(g);return g}
  var gBlush=layer("blush"),gBrows=layer("brows"),gEyes=layer("eyes"),gMouth=layer("mouth");
  var blushL=svgEl("ellipse",{cx:fc.blushL[0],cy:fc.blushL[1],rx:fc.br[0],ry:fc.br[1],fill:"url(#"+uid+")"});
  var blushR=svgEl("ellipse",{cx:fc.blushR[0],cy:fc.blushR[1],rx:fc.br[0],ry:fc.br[1],fill:"url(#"+uid+")"});
  gBlush.appendChild(blushL);gBlush.appendChild(blushR);
  var browW=Math.max(3.5,Math.min(8,fc.er*.26));
  var browL=svgEl("path",{fill:"none",stroke:fc.browColor,"stroke-width":browW,"stroke-linecap":"round"});
  var browR=svgEl("path",{fill:"none",stroke:fc.browColor,"stroke-width":browW,"stroke-linecap":"round"});
  gBrows.appendChild(browL);gBrows.appendChild(browR);
  function makeEye(){
    var g=svgEl("g",{});
    var ball=svgEl("ellipse",{fill:"#241d1a"});
    var hi=svgEl("circle",{fill:"#fff"});
    var hi2=svgEl("circle",{fill:"#fff",opacity:.75});
    var arc=svgEl("path",{fill:"none",stroke:"#241d1a","stroke-linecap":"round",opacity:0});
    var lid=svgEl("path",{fill:"none",stroke:fc.browColor,"stroke-linecap":"round",opacity:0});
    g.appendChild(ball);g.appendChild(hi);g.appendChild(hi2);g.appendChild(arc);g.appendChild(lid);
    gEyes.appendChild(g);return{ball:ball,hi:hi,hi2:hi2,arc:arc,lid:lid};
  }
  var eyeL=makeEye(),eyeR=makeEye();
  var tear=svgEl("path",{fill:"#7fc4d8",opacity:0});
  gEyes.appendChild(tear);
  var mouthFill=svgEl("path",{fill:"#7a3b34",opacity:0});
  var tongue=svgEl("ellipse",{fill:"#e88a8a",opacity:0});
  var mouthLine=svgEl("path",{fill:"none",stroke:"#5a3a32","stroke-linecap":"round"});
  gMouth.appendChild(mouthFill);gMouth.appendChild(tongue);gMouth.appendChild(mouthLine);
  el.appendChild(svg);
  var actor={char:char,el:el,appEls:appEls,gFace:gFace,
    parts:{blushL:blushL,blushR:blushR,browL:browL,browR:browR,eyeL:eyeL,eyeR:eyeR,
           tear:tear,mouthFill:mouthFill,tongue:tongue,mouthLine:mouthLine},
    layers:{eyes:gEyes,brows:gBrows,mouth:gMouth,blush:gBlush},
    expr:"calm",cur:{},tgt:{},phase:Math.random()*20,
    blinkAt:performance.now()+800+Math.random()*3200,blinkStart:-1,blinkFactor:1,
    gazeX:0,gazeY:0,gazeTX:0,gazeTY:0,gazeAt:0,
    mouthCur:0,mouthTgt:0,speech:null,babble:false,paused:false,speed:1,
    bodyState:"idle",readout:null};
  PARAM_KEYS.forEach(function(k){actor.cur[k]=EXPRS.calm[k];actor.tgt[k]=EXPRS.calm[k]});
  actor.setExpr=function(name){actor.expr=name;
    PARAM_KEYS.forEach(function(k){actor.tgt[k]=EXPRS[name][k]})};
  actor.speak=function(text,onChar,done){
    actor.speech={text:text,i:0,next:performance.now()+60,onChar:onChar,done:done};
    if(actor.expr==="calm"||actor.expr==="wait")actor.setExpr("talk");
  };
  actor.stopSpeak=function(){actor.speech=null;actor.mouthTgt=0};
  actors.push(actor);return actor;
}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function drawFace(a){
  var fc=a.char.fc,p=a.cur;
  var droop=clamp(p.droop+(fc.droopBase||0)*.55,0,1);
  var eyeF=p.eyeOpen*a.blinkFactor;
  a.parts.blushL.setAttribute("opacity",(fc.blushBase*p.blush).toFixed(3));
  a.parts.blushR.setAttribute("opacity",(fc.blushBase*p.blush).toFixed(3));
  var eyeDist=Math.abs(fc.eyeR[0]-fc.eyeL[0]);
  var browLen=clamp(eyeDist*.44,fc.er*1.5,fc.er*2.3);
  [["browL",fc.eyeL,1],["browR",fc.eyeR,-1]].forEach(function(cfg){
    var c=cfg[1],inner=cfg[2]; /* inner direction toward face center */
    var tilt=(fc.eyeR[1]-fc.eyeL[1])/Math.max(1,eyeDist); /* follow tilted face */
    var yBase=fc.browY+(c[1]-fc.eyeL[1])*.85+p.browY;
    var xIn=c[0]+inner*browLen/2,xOut=c[0]-inner*browLen/2;
    var yIn=yBase-p.brow*fc.er*.62,yOut=yBase+p.brow*fc.er*.38;
    var mx=c[0],my=yBase-fc.er*.34-p.brow*fc.er*.12;
    a.parts[cfg[0]].setAttribute("d","M"+xOut.toFixed(1)+" "+yOut.toFixed(1)
      +" Q"+mx.toFixed(1)+" "+my.toFixed(1)+" "+xIn.toFixed(1)+" "+yIn.toFixed(1));
  });
  [[a.parts.eyeL,fc.eyeL],[a.parts.eyeR,fc.eyeR]].forEach(function(cfg){
    var e=cfg[0],c=cfg[1];
    var rx=fc.er*(.94+.1*clamp(p.eyeOpen-1,0,.3));
    var ry=Math.max(.8,fc.er*eyeF*(1-droop*.34)*(1-p.arc*.82));
    var cy=c[1]+droop*fc.er*.22+a.gazeY*fc.er*.14;
    var cx=c[0]+a.gazeX*fc.er*.16;
    e.ball.setAttribute("cx",cx);e.ball.setAttribute("cy",cy);
    e.ball.setAttribute("rx",rx.toFixed(1));e.ball.setAttribute("ry",ry.toFixed(1));
    e.ball.setAttribute("opacity",(1-p.arc).toFixed(3));
    var hiOp=(.92*clamp(eyeF*1.6,0,1)*(1-p.arc)).toFixed(3);
    e.hi.setAttribute("cx",(cx-rx*.34+a.gazeX*rx*.34).toFixed(1));
    e.hi.setAttribute("cy",(cy-ry*.38).toFixed(1));
    e.hi.setAttribute("r",(fc.er*.27).toFixed(1));e.hi.setAttribute("opacity",hiOp);
    e.hi2.setAttribute("cx",(cx+rx*.3+a.gazeX*rx*.3).toFixed(1));
    e.hi2.setAttribute("cy",(cy+ry*.34).toFixed(1));
    e.hi2.setAttribute("r",(fc.er*.13).toFixed(1));e.hi2.setAttribute("opacity",hiOp);
    e.arc.setAttribute("d","M"+(c[0]-rx).toFixed(1)+" "+(c[1]+fc.er*.24).toFixed(1)
      +" Q"+c[0]+" "+(c[1]-fc.er*1.02).toFixed(1)+" "+(c[0]+rx).toFixed(1)+" "+(c[1]+fc.er*.24).toFixed(1));
    e.arc.setAttribute("stroke-width",(fc.er*.24).toFixed(1));
    e.arc.setAttribute("opacity",p.arc.toFixed(3));
    var lidY=c[1]-fc.er*.72+droop*fc.er*.78+(1-a.blinkFactor)*fc.er*.8;
    e.lid.setAttribute("d","M"+(c[0]-rx*1.02).toFixed(1)+" "+(lidY+fc.er*.3).toFixed(1)
      +" Q"+c[0]+" "+lidY.toFixed(1)+" "+(c[0]+rx*1.02).toFixed(1)+" "+(lidY+fc.er*.3).toFixed(1));
    e.lid.setAttribute("stroke-width",Math.max(2.4,fc.er*.15).toFixed(1));
    e.lid.setAttribute("opacity",(clamp(droop*1.15+(1-a.blinkFactor)*.9,0,.92)*(1-p.arc)).toFixed(3));
  });
  var tearX=fc.eyeL[0]-fc.er*.7,tearY=fc.eyeL[1]+fc.er*1.15;
  a.parts.tear.setAttribute("d","M"+tearX+" "+tearY+" q"+(fc.er*.5)+" "+(fc.er*.9)
    +" 0 "+(fc.er*1.5)+" q"+(-fc.er*.5)+" "+(-fc.er*.6)+" 0 "+(-fc.er*1.5));
  a.parts.tear.setAttribute("opacity",(p.tear*.85).toFixed(3));
  /* mouth: closed smile/frown line <-> open shape, continuous */
  var mcx=fc.mouth[0],mcy=fc.mouth[1];
  var mw=fc.mw*(.86+.24*clamp(p.curve,0,1))*(1-.52*p.round);
  var openH=Math.max(a.mouthCur*fc.mw*.6,p.round*fc.mw*.42*clamp(a.mouthCur*2.2,0,1));
  var x1=mcx-mw/2,x2=mcx+mw/2,cornerY=mcy-p.curve*fc.mw*.14;
  a.parts.mouthFill.setAttribute("d","M"+x1.toFixed(1)+" "+cornerY.toFixed(1)
    +" Q"+mcx+" "+(mcy-openH*.42-p.curve*3).toFixed(1)+" "+x2.toFixed(1)+" "+cornerY.toFixed(1)
    +" Q"+mcx+" "+(mcy+openH*1.06).toFixed(1)+" "+x1.toFixed(1)+" "+cornerY.toFixed(1)+" Z");
  a.parts.mouthFill.setAttribute("opacity",clamp(a.mouthCur*2.4,0,1).toFixed(3));
  a.parts.tongue.setAttribute("cx",mcx);
  a.parts.tongue.setAttribute("cy",(mcy+openH*.58).toFixed(1));
  a.parts.tongue.setAttribute("rx",(mw*.27).toFixed(1));
  a.parts.tongue.setAttribute("ry",Math.max(0,openH*.27).toFixed(1));
  a.parts.tongue.setAttribute("opacity",clamp((a.mouthCur-.38)*2.2,0,1).toFixed(3));
  a.parts.mouthLine.setAttribute("d","M"+x1.toFixed(1)+" "+cornerY.toFixed(1)
    +" Q"+mcx+" "+(mcy+p.curve*fc.mw*.42).toFixed(1)+" "+x2.toFixed(1)+" "+cornerY.toFixed(1));
  a.parts.mouthLine.setAttribute("stroke-width",Math.max(3,fc.mw*.075).toFixed(1));
  a.parts.mouthLine.setAttribute("opacity",clamp(1-a.mouthCur*2.1,0,1).toFixed(3));
}
function updateActor(a,now,dt){
  var c=a.char;
  if(a.paused)return;
  var t=now/1000*a.speed+a.phase;
  /* expression params ease toward target (smooth transition, no hard cut) */
  var k=1-Math.exp(-dt*5.2);
  PARAM_KEYS.forEach(function(key){a.cur[key]+=(a.tgt[key]-a.cur[key])*k});
  /* blink: random 2-5s, 240ms with half-closed intermediate frames */
  if(blinkEnabled&&a.blinkStart<0&&now>=a.blinkAt)a.blinkStart=now;
  if(a.blinkStart>=0){
    var bp=(now-a.blinkStart)/240;
    if(bp>=1){a.blinkStart=-1;a.blinkFactor=1;
      a.blinkAt=now+(2000+Math.random()*3000)/blinkRate;
      if(Math.random()<.14)a.blinkAt=now+330; /* occasional double blink */}
    else a.blinkFactor=1-Math.sin(bp*Math.PI)*.94;
  }else a.blinkFactor=1;
  /* gaze wander / saccades */
  if(now>=a.gazeAt){
    a.gazeAt=now+1200+Math.random()*2300;
    if(a.expr==="wait"){a.gazeTX=(Math.random()<.5?-1:1)*(.75+Math.random()*.25);a.gazeTY=(Math.random()-.5)*.4}
    else if(a.speech){a.gazeTX=(Math.random()-.5)*.5;a.gazeTY=(Math.random()-.5)*.3}
    else{a.gazeTX=(Math.random()-.5)*1.5;a.gazeTY=(Math.random()-.5)*.8}
  }
  var gk=1-Math.exp(-dt*7);
  a.gazeX+=(a.gazeTX-a.gazeX)*gk;a.gazeY+=(a.gazeTY-a.gazeY)*gk;
  /* speech: mouth shapes follow syllables, dialogue-band text in sync */
  if(a.speech){
    var s=a.speech;
    if(now>=s.next){
      if(s.i<s.text.length){
        var ch=s.text[s.i];s.i++;
        if(s.onChar)s.onChar(s.text.slice(0,s.i));
        if("，。、…！？；：".indexOf(ch)>=0){a.mouthTgt=0;s.next=now+270}
        else{var r=Math.random();
          a.mouthTgt=r<.22?0.06:r<.55?.42:r<.85?.72:1; /* 閉 / 小開 / 大開 */
          s.next=now+92+Math.random()*58}
      }else{a.mouthTgt=0;a.speech=null;if(s.done)s.done()}
    }
  }else if(a.babble){
    a.mouthTgt=Math.max(0,Math.sin(t*7.3)+.55*Math.sin(t*11.7))*.62;
  }else a.mouthTgt=a.cur.open;
  a.mouthCur+=(a.mouthTgt-a.mouthCur)*(1-Math.exp(-dt*22));
  /* continuous body life, per-character rhythm + signature */
  var amp=(reduceMotion?.35:1)*c.amp,fr=c.freq;
  var breath=Math.sin(t*2.05*fr);
  var sway=Math.sin(t*1.05*fr),rot=sway*1.15*amp,tx=sway*3.2*amp,ty=0;
  var sx=1-.009*breath,sy=1+.013*breath;
  var headTilt=Math.sin(t*.83*fr+1.3)*1.5*amp+a.gazeX*1.1;
  if(c.idle==="rub"){rot+=Math.sin(t*3.3*fr)*.9*amp;ty+=Math.abs(Math.sin(t*3.3*fr))*1.8}
  else if(c.idle==="hug"){rot+=Math.sin(t*2.5*fr)*1.3*amp}
  else if(c.idle==="look"){tx+=Math.sin(t*1.12*fr)*6*amp}
  else if(c.idle==="nod"){ty+=(Math.sin(t*1.45*fr)+1)*2.1*amp;headTilt+=Math.sin(t*1.45*fr)*1.2}
  else if(c.idle==="beat"){ty-=Math.abs(Math.sin(t*4.3*fr))*3.6*amp}
  else if(c.idle==="push"){var ph=(t*.42*fr)%1;if(ph<.15)headTilt-=Math.sin(ph/.15*Math.PI)*2.4}
  else if(c.idle==="sway"){rot+=Math.sin(t*1.9*fr)*2.6*amp;tx+=Math.sin(t*1.9*fr)*7*amp;
    ty+=Math.abs(Math.sin(t*3.8*fr))*2.2*amp}
  else if(c.idle==="hood"){rot+=Math.sin(t*1.15*fr)*1.1*amp;headTilt+=Math.sin(t*1.15*fr-0.9)*2.2*amp;
    ty+=(Math.sin(t*1.7*fr)+1)*1.4*amp}
  var st=a.bodyState;
  if(st==="happy"){var hp=(t*.82*fr)%1,hop=Math.sin(hp*Math.PI);
    ty-=hop*26*amp;rot+=Math.sin(t*4.6*fr)*1.8;
    sy*=1+(hp<.16?-.06*Math.sin(hp/.16*Math.PI):.028*hop);sx*=1-(sy-1)*.55}
  else if(st==="worry"){sy*=.962;sx*=1.012;rot+=2.1;ty+=4.5;tx+=Math.sin(t*12.5)*.55}
  else if(st==="sad"||st==="sorrow"){sy*=.968;rot+=1.5;ty+=5;headTilt+=2.6;
    if(st==="sorrow")tx+=Math.sin(t*9)*.4}
  else if(st==="talk"||a.speech){rot+=Math.sin(t*3.6*fr)*.95*amp;ty+=Math.abs(Math.sin(t*3.6*fr))*2.6;headTilt+=Math.sin(t*3.6*fr)*1.1}
  else if(st==="wait"){rot+=Math.sin(t*1.32*fr)*1.9*amp;tx+=Math.sin(t*1.32*fr)*6*amp}
  else if(st==="surprise"){ty-=Math.abs(Math.sin(t*3.4*fr))*5*amp}
  else if(st==="angry"){tx+=Math.sin(t*10.5)*.7;rot-=1.2}
  sy*=1-a.cur.slump*.012;ty+=a.cur.slump*2.2;
  var uniformScale=(sx+sy)/2; /* 鎖長寬比：呼吸只等比縮放，永不拉伸變形 */
  a.el.style.transform="translate("+tx.toFixed(1)+"px,"+ty.toFixed(1)+"px) rotate("
    +(rot+headTilt*.45).toFixed(2)+"deg) scale("+uniformScale.toFixed(3)+")";
  /* appendages: secondary motion, phase-lagged behind body sway */
  a.appEls.forEach(function(im,i){
    var ap=c.apps[i];
    var lag=Math.sin(t*1.05*fr-.85-i*.5)*ap[7]*.55
      +Math.sin(t*2.05*fr-1.2-i*.7)*ap[7]*.3
      +(st==="happy"?Math.sin(t*4.6*fr-1-i)*ap[7]*.8:0)
      +(a.speech?Math.sin(t*3.6*fr-.9-i)*ap[7]*.35:0);
    im.style.transform="rotate("+(lag*amp).toFixed(2)+"deg)";
  });
  /* face parallax with gaze + head tilt */
  var fc=c.fc,faceCx=(fc.eyeL[0]+fc.eyeR[0])/2,faceCy=fc.eyeL[1];
  a.gFace.setAttribute("transform","translate("+(a.gazeX*4.5).toFixed(1)+" "
    +(a.gazeY*3.2+breath*.8).toFixed(1)+") rotate("+(headTilt*.5).toFixed(2)
    +" "+faceCx+" "+faceCy+")");
  drawFace(a);
  a._dbg={rot:rot+headTilt*.45,sy:sy,eye:a.cur.eyeOpen*a.blinkFactor};
}
var lastFrameTs=null,readoutAt=0;
function actorLoop(ts){
  requestAnimationFrame(actorLoop);
  if(lastFrameTs===null)lastFrameTs=ts;
  var dt=Math.min(.05,(ts-lastFrameTs)/1000);lastFrameTs=ts;
  actors.forEach(function(a){
    if(a.el.offsetParent===null)return;
    updateActor(a,ts,dt);
  });
}
requestAnimationFrame(actorLoop);
/* ---------- 9 爺爺的修理筆記：櫃檯上那本舊書 ---------- */
(function(){
var pageEl=$("#mnPage"),book=$("#mnBook"),dotsEl=$("#mnDots");
var cur=0,stage=0,flipping=false;
var tryState={closed:false,broken:false};
var INK="#4a4638",TEAL="#1f7a6d",RED="#c94f38",AMBER="#e08a1e",GREY="#9aa3a8";
function box(x,y,w,h,fill){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+(fill||"#e8e2cc")+'" stroke="'+INK+'" stroke-width="3.5"/>'}
function bulb(cx,cy,r,lit,broken){
  return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+(lit?"#ffe98a":"#f4f1e4")+'" stroke="'+(lit?AMBER:INK)+'" stroke-width="3.5"/>'
   +'<path d="M'+(cx-r*.45)+' '+(cy+r*.55)+' L'+(cx-r*.2)+' '+(cy-r*.3)+' L'+cx+' '+(cy+r*.1)+' L'+(cx+r*.2)+' '+(cy-r*.3)+' L'+(cx+r*.45)+' '+(cy+r*.55)
   +'" fill="none" stroke="'+(broken?RED:(lit?AMBER:GREY))+'" stroke-width="3" stroke-linecap="round"/>'
   +(broken?'<path d="M'+(cx-7)+' '+(cy-7)+' l14 14 M'+(cx+7)+' '+(cy-7)+' l-14 14" stroke="'+RED+'" stroke-width="3.5" stroke-linecap="round"/>':"")
   +(lit?'<g stroke="'+AMBER+'" stroke-width="3.5" stroke-linecap="round">'
     +[0,45,90,135,180,225,270,315].map(function(a){var t=a*Math.PI/180;
       return '<line x1="'+(cx+Math.cos(t)*(r+7))+'" y1="'+(cy+Math.sin(t)*(r+7))+'" x2="'+(cx+Math.cos(t)*(r+16))+'" y2="'+(cy+Math.sin(t)*(r+16))+'"/>'}).join("")+"</g>":"");
}
function battery(x,y,w,h){ /* 直立電池：上方小凸點是正極 */
  return '<rect x="'+(x+w/2-9)+'" y="'+(y-9)+'" width="18" height="10" rx="3" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'
   +'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7" fill="#f2cd5e" stroke="'+INK+'" stroke-width="3"/>'
   +'<text x="'+(x+w/2)+'" y="'+(y+24)+'" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">＋</text>'
   +'<text x="'+(x+w/2)+'" y="'+(y+h-10)+'" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">－</text>';
}
/* 故事痕跡小零件：茶漬、摺角、頁邊批註、店章、夾著的照片/票根/乾花 */
var apprenticeText="";
function stain(right,bottom,size){
  return '<span class="mn-stain" style="right:'+right+'px;bottom:'+bottom+'px;width:'+size+'px;height:'+size+'px"></span>'
   +'<span class="mn-splat" style="right:'+(right+size+8)+'px;bottom:'+(bottom+14)+'px;width:7px;height:7px"></span>'
   +'<span class="mn-splat" style="right:'+(right+size-4)+'px;bottom:'+(bottom-12)+'px;width:5px;height:5px"></span>';
}
function dogear(){return '<span class="mn-dogear"></span>'}
function marginNote(t){return '<span class="mn-margin">'+t+'</span>'}
function stamp(right,bottom){
  return '<span class="mn-stamp" style="right:'+right+'px;bottom:'+bottom+'px">玩具<br>修復</span>';
}
function oldPhoto(){
  return '<figure class="mn-photo" style="margin:0"><span class="mn-tape" style="top:-10px;left:56px;transform:rotate(-4deg)"></span>'
   +'<svg viewBox="0 0 220 140" aria-hidden="true">'
   +'<rect width="220" height="140" fill="#e6d3ac"/>'
   +'<rect x="26" y="44" width="168" height="82" fill="#c9a86f"/>'
   +'<path d="M18 48 L110 20 L202 48 Z" fill="#8a6a42"/>'
   +'<rect x="40" y="52" width="140" height="16" fill="#f2e4c2"/>'
   +'<rect x="52" y="80" width="52" height="46" fill="#7d5f38"/>'
   +'<rect x="120" y="80" width="58" height="30" fill="#e8d9b4"/>'
   +'<line x1="149" y1="80" x2="149" y2="110" stroke="#a98a58" stroke-width="3"/>'
   +'<circle cx="78" cy="102" r="13" fill="#5d4630"/><path d="M68 94 l-5 -12 l11 6 M88 94 l5 -12 l-11 6" fill="#5d4630"/>'
   +'<circle cx="140" cy="104" r="10" fill="#8a6a42"/><path d="M132 97 l-4 -10 l9 5 M148 97 l4 -10 l-9 5" fill="#8a6a42"/>'
   +'<rect width="220" height="140" fill="rgba(150,105,45,.14)"/></svg>'
   +'<figcaption><span style="white-space:nowrap">開店第一天，</span><span style="white-space:nowrap">櫃檯還空空的</span></figcaption></figure>';
}
function ticketStub(){
  return '<div class="mn-ticket"><div class="tk-main"><b>老街戲院</b>'
   +'<span>晚場 · 兩人座 · 第七排</span><span>NO. 0417</span></div>'
   +'<div class="tk-stub">那天提早打烊，陪她去看戲</div></div>';
}
function pressedFlower(){
  return '<figure class="mn-flower" style="margin:0"><span class="mn-tape" style="top:34px;left:24px;transform:rotate(-8deg)"></span>'
   +'<svg viewBox="0 0 120 150" aria-hidden="true">'
   +'<path d="M60 138 C 56 100, 58 66, 60 40" fill="none" stroke="#8a9a6a" stroke-width="3.5" stroke-linecap="round"/>'
   +'<path d="M58 104 C 40 100, 32 88, 34 76 C 48 78, 57 88, 58 104" fill="rgba(138,154,106,.55)"/>'
   +'<path d="M59 84 C 76 80, 84 70, 83 58 C 70 60, 61 70, 59 84" fill="rgba(138,154,106,.45)"/>'
   +[0,60,120,180,240,300].map(function(a){var t=a*Math.PI/180;
      return '<ellipse cx="'+(60+Math.cos(t)*17)+'" cy="'+(34+Math.sin(t)*17)+'" rx="13" ry="9" fill="rgba(168,128,178,.55)" transform="rotate('+a+' '+(60+Math.cos(t)*17)+' '+(34+Math.sin(t)*17)+')"/>'}).join("")
   +'<circle cx="60" cy="34" r="8" fill="rgba(220,180,90,.8)"/></svg>'
   +'<figcaption>夾在這頁很多年了，別弄碎</figcaption></figure>';
}
function gearHeartDoodle(){
  return '<svg class="mn-doodle" viewBox="0 0 120 64" width="104" aria-hidden="true">'
   +'<g fill="none" stroke="#7a6a4a" stroke-width="2.6" stroke-linecap="round">'
   +'<circle cx="30" cy="32" r="13"/><circle cx="30" cy="32" r="5"/>'
   +'<path d="M30 12 v7 M30 45 v7 M10 32 h7 M43 32 h7 M16 18 l5 5 M39 41 l5 5 M44 18 l-5 5 M21 41 l-5 5"/>'
   +'<path d="M86 48 C 66 34, 68 16, 80 15 C 88 14, 90 21, 86 26 C 84 20, 94 13, 100 19 C 108 27, 100 40, 86 48 Z" stroke="#b3402e"/></g></svg>';
}
var stepSvg=[
 /* 1 拿起放大 */ '<svg viewBox="0 0 200 130">'+box(38,42,96,64)+'<line x1="38" y1="62" x2="134" y2="62" stroke="'+INK+'" stroke-width="3"/>'
   +'<circle cx="132" cy="52" r="30" fill="rgba(191,224,234,.45)" stroke="'+TEAL+'" stroke-width="5"/>'
   +'<line x1="154" y1="74" x2="180" y2="104" stroke="'+TEAL+'" stroke-width="10" stroke-linecap="round"/></svg>',
 /* 2 試功能 */ '<svg viewBox="0 0 200 130">'+box(30,58,140,52)
   +'<rect x="78" y="30" width="44" height="30" rx="9" fill="'+RED+'" stroke="#8f3524" stroke-width="3"/>'
   +'<path d="M100 8 v12 M76 14 l7 10 M124 14 l-7 10" stroke="'+AMBER+'" stroke-width="4" stroke-linecap="round"/>'
   +'<text x="152" y="52" font-size="24" font-weight="900" fill="'+INK+'">?</text></svg>',
 /* 3 開蓋 */ '<svg viewBox="0 0 200 130">'+box(34,66,132,48,"#f4f1e4")
   +'<g transform="rotate(-24 40 66)">'+box(34,38,132,30)+'</g>'
   +'<circle cx="86" cy="90" r="15" fill="#fff8d8" stroke="'+INK+'" stroke-width="3"/>'
   +'<rect x="116" y="76" width="34" height="28" rx="5" fill="#f2cd5e" stroke="'+INK+'" stroke-width="3"/></svg>',
 /* 4 找故障 */ '<svg viewBox="0 0 200 130">'+box(26,30,148,82,"#f4f1e4")
   +'<rect x="128" y="52" width="9" height="26" rx="4" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'
   +'<ellipse cx="132" cy="50" rx="12" ry="6" fill="#e8c85a" stroke="#7a5d14" stroke-width="3"/>'
   +'<path d="M52 44 C 60 84, 84 92, 96 84" fill="none" stroke="'+RED+'" stroke-width="6" stroke-linecap="round"/>'
   +'<circle cx="104" cy="82" r="11" fill="none" stroke="'+RED+'" stroke-width="6"/></svg>',
 /* 5 拖零件修理 */ '<svg viewBox="0 0 200 130">'
   +'<rect x="140" y="58" width="10" height="34" rx="4" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'
   +'<ellipse cx="145" cy="56" rx="14" ry="7" fill="#e8c85a" stroke="#7a5d14" stroke-width="3"/>'
   +'<path d="M28 96 C 56 96, 66 74, 84 66" fill="none" stroke="'+RED+'" stroke-width="6" stroke-linecap="round"/>'
   +'<circle cx="94" cy="64" r="12" fill="none" stroke="'+RED+'" stroke-width="6"/>'
   +'<path d="M112 60 C 122 56, 128 56, 134 58" fill="none" stroke="'+TEAL+'" stroke-width="3.5" stroke-dasharray="2 7" stroke-linecap="round"/>'
   +'<path d="M128 48 l10 10 l-13 3" fill="none" stroke="'+TEAL+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 /* 6 測試裝回 */ '<svg viewBox="0 0 200 130">'+box(34,44,132,66)
   +'<line x1="34" y1="66" x2="166" y2="66" stroke="'+INK+'" stroke-width="3"/>'
   +'<circle cx="100" cy="88" r="19" fill="'+TEAL+'"/>'
   +'<path d="M90 88 l7 8 l14 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
];
var STEPS=[
 ["拿起來看","點它拿起來轉一圈。裂痕、歪斜、接縫鬆沒鬆，先看一遍。"],
 ["試試它","按按看、搖搖看。沒反應，還是斷斷續續？先記在心裡。"],
 ["輕輕開蓋","拖開外殼或轉開接縫，看見裡面就好，別拆得滿桌都是。"],
 ["找不對勁","垂著的線、變色的零件、裝反的電池、卡住的開關，都會自己露出來。"],
 ["親手接回去","把線頭、零件送回該去的位置，靠近了它會咬住。接錯了拖開重來。"],
 ["試好再還人","先試，好了合上外殼還給客人。沒好，回到第 4 步再看一次。"]
];
function stepsPage(from,to,title,lead,note,margin,extra){
  var cards="";
  for(var i=from;i<to;i++)cards+='<div class="mn-step">'+stepSvg[i]
    +'<b><i>'+(i+1)+'</i>'+STEPS[i][0]+'</b><p>'+STEPS[i][1]+'</p></div>';
  return '<div class="mn-kicker">爺爺的順序</div><h3>'+title+'</h3><p class="mn-lead">'+lead+'</p>'
    +'<div class="mn-steps">'+cards+'</div><p class="mn-note">'+note+'</p>'
    +(extra||"")+marginNote(margin);
}
var faultSvg={
 loose:'<svg viewBox="0 0 320 160">'+box(20,24,280,116,"#f4f1e4")
  +'<rect x="228" y="58" width="11" height="36" rx="4" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'
  +'<ellipse cx="233" cy="56" rx="16" ry="8" fill="#e8c85a" stroke="#7a5d14" stroke-width="3"/>'
  +'<path d="M60 48 C 80 108, 130 122, 168 106" fill="none" stroke="'+RED+'" stroke-width="8" stroke-linecap="round"/>'
  +'<circle cx="182" cy="102" r="15" fill="none" stroke="'+RED+'" stroke-width="8"/>'
  +'<path d="M202 88 C 212 76, 220 68, 226 62" fill="none" stroke="'+AMBER+'" stroke-width="3.5" stroke-dasharray="2 8" stroke-linecap="round"/></svg>',
 batteryDir:'<svg viewBox="0 0 320 160">'
  +'<g><rect x="30" y="34" width="30" height="92" rx="6" fill="#f2cd5e" stroke="'+INK+'" stroke-width="3"/>'
  +'<rect x="37" y="24" width="16" height="11" rx="3" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'
  +'<text x="45" y="62" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">＋</text>'
  +'<text x="45" y="118" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">－</text>'
  +'<rect x="74" y="34" width="30" height="92" rx="6" fill="#f2cd5e" stroke="'+INK+'" stroke-width="3"/>'
  +'<rect x="81" y="125" width="16" height="11" rx="3" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'
  +'<text x="89" y="58" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">－</text>'
  +'<text x="89" y="114" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">＋</text>'
  +'<path d="M36 142 h62" stroke="'+AMBER+'" stroke-width="5" stroke-linecap="round"/></g>'
  +'<text x="122" y="102" font-size="40" font-weight="900" fill="'+TEAL+'">✓</text>'
  +'<g transform="translate(178 0)"><rect x="30" y="34" width="30" height="92" rx="6" fill="#e8e2cc" stroke="'+INK+'" stroke-width="3"/>'
  +'<rect x="37" y="24" width="16" height="11" rx="3" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'
  +'<text x="45" y="62" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">＋</text>'
  +'<text x="45" y="118" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">－</text>'
  +'<rect x="74" y="34" width="30" height="92" rx="6" fill="#e8e2cc" stroke="'+INK+'" stroke-width="3"/>'
  +'<rect x="81" y="24" width="16" height="11" rx="3" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'
  +'<text x="89" y="62" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">＋</text>'
  +'<text x="89" y="118" text-anchor="middle" font-size="17" font-weight="900" fill="#7a5d14">－</text>'
  +'<path d="M20 30 l100 112 M120 30 l-100 112" stroke="'+RED+'" stroke-width="5" stroke-linecap="round" opacity=".7"/></g></svg>',
 switchStuck:'<svg viewBox="0 0 320 160">'+box(56,96,208,44)
  +'<g transform="rotate(-9 160 96)"><rect x="126" y="52" width="68" height="46" rx="11" fill="'+RED+'" stroke="#8f3524" stroke-width="3.5"/></g>'
  +'<g fill="'+GREY+'"><circle cx="112" cy="90" r="4"/><circle cx="208" cy="86" r="5"/><circle cx="196" cy="98" r="3.5"/><circle cx="122" cy="100" r="3"/></g>'
  +'<path d="M160 14 v20 M132 20 l8 16 M188 20 l-8 16" stroke="'+AMBER+'" stroke-width="4" stroke-linecap="round"/></svg>',
 burnt:'<svg viewBox="0 0 320 160">'
  +'<path d="M40 116 C 90 116, 104 96, 124 96 M196 96 C 216 96, 230 116, 280 116" fill="none" stroke="'+INK+'" stroke-width="6" stroke-linecap="round"/>'
  +'<rect x="124" y="72" width="72" height="48" rx="10" fill="#3a352c" stroke="#211d16" stroke-width="3.5"/>'
  +'<ellipse cx="160" cy="92" rx="22" ry="12" fill="#171410"/>'
  +'<path d="M146 58 q-8 -14 2 -24 M170 58 q8 -14 -2 -26" fill="none" stroke="'+GREY+'" stroke-width="5" stroke-linecap="round"/></svg>',
 switchWire:'<svg viewBox="0 0 320 160">'+box(56,34,208,96,"#f4f1e4")
  +'<rect x="128" y="46" width="64" height="40" rx="9" fill="'+RED+'" stroke="#8f3524" stroke-width="3"/>'
  +'<rect x="146" y="54" width="28" height="24" rx="5" fill="#f3e2bc"/>'
  +'<circle cx="104" cy="108" r="17" fill="#e8c85a" stroke="#7a5d14" stroke-width="3"/>'
  +'<path d="M93 108 h22" stroke="#7a5d14" stroke-width="4.5" stroke-linecap="round"/>'
  +'<circle cx="216" cy="108" r="17" fill="#e8c85a" stroke="#7a5d14" stroke-width="3"/>'
  +'<path d="M205 108 h22" stroke="#7a5d14" stroke-width="4.5" stroke-linecap="round"/>'
  +'<path d="M64 124 C78 118 90 112 104 108" fill="none" stroke="'+RED+'" stroke-width="7" stroke-linecap="round"/>'
  +'<path d="M252 62 C244 84 232 96 216 108" fill="none" stroke="'+INK+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 0"/>'
  +'<circle cx="240" cy="82" r="12" fill="none" stroke="#c97b3f" stroke-width="6"/>'
  +'<path d="M228 92 C222 98 218 102 214 106" fill="none" stroke="'+AMBER+'" stroke-width="3.5" stroke-dasharray="2 8" stroke-linecap="round"/></svg>',
 short:'<svg viewBox="0 0 320 160">'
  +battery(36,52,44,84)
  +'<path d="M58 44 C 120 20, 190 34, 238 74 M58 136 C 130 150, 200 128, 238 88" fill="none" stroke="'+RED+'" stroke-width="7" stroke-linecap="round"/>'
  +'<path d="M238 52 l7 20 l20 -6 l-14 16 l18 10 l-22 2 l6 20 l-15 -15 l-13 17 l-1 -22 l-21 4 l13 -17 l-19 -9 l21 -4 l-7 -20 l15 14 Z" fill="#ffd34d" stroke="'+AMBER+'" stroke-width="3" stroke-linejoin="round"/>'
  +'<path d="M96 92 q6 -10 0 -20 M116 96 q6 -10 0 -20" fill="none" stroke="'+AMBER+'" stroke-width="4" stroke-linecap="round"/></svg>'
};
function faultCard(svg,title,body,sym){
  return '<div class="mn-fault">'+svg+'<h4>'+title+'</h4><p>'+body+'</p><span class="sym">它會這樣告訴你 → '+sym+'</span></div>';
}
function circuitSvg(){
  var c=tryState.closed;
  return '<svg viewBox="30 8 450 244">'
   +'<path d="M96 64 H236 M324 64 H452 V196 H116" fill="none" stroke="'+INK+'" stroke-width="6" stroke-linecap="round"/>'
   +'<path d="M76 196 H116 M76 196 V150" fill="none" stroke="'+INK+'" stroke-width="6" stroke-linecap="round"/>'
   +battery(52,66,48,84)
   +'<path d="M76 66 V64 H96" fill="none" stroke="'+INK+'" stroke-width="6"/>'
   +bulb(280,64,40,c,false)
   /* 開關：合上貼齊、打開翹起留缺口 */
   +'<circle cx="452" cy="196" r="8" fill="'+INK+'"/><circle cx="372" cy="196" r="8" fill="'+INK+'"/>'
   +(c?'<line x1="372" y1="196" x2="452" y2="196" stroke="'+TEAL+'" stroke-width="9" stroke-linecap="round"/>'
      :'<line x1="372" y1="196" x2="440" y2="152" stroke="'+TEAL+'" stroke-width="9" stroke-linecap="round"/>'
       +'<path d="M424 196 h20" stroke="'+RED+'" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round"/>')
   +'<text x="76" y="238" text-anchor="middle" font-size="23" font-weight="800" fill="'+INK+'">電池</text>'
   +'<text x="280" y="140" text-anchor="middle" font-size="23" font-weight="800" fill="'+INK+'">燈泡</text>'
   +'<text x="412" y="238" text-anchor="middle" font-size="15" font-weight="800" fill="'+INK+'">開關</text></svg>';
}
function seriesParallelSvg(){
  var b=tryState.broken;
  var s='<svg viewBox="0 0 560 300">'
   +'<text x="140" y="26" text-anchor="middle" font-size="25" font-weight="900" fill="'+INK+'">串聯：一條路排隊走</text>'
   +'<path d="M60 70 H96 M184 70 H216 M304 70 H240 V210 H84 V150" fill="none" stroke="'+INK+'" stroke-width="5.5" stroke-linecap="round"/>'
   +battery(60,150,48,60)+'<path d="M84 150 V132" stroke="'+INK+'" stroke-width="5.5"/>'
   +bulb(140,70,30,!b,false)+bulb(260,70,30,!b,b)
   +'<text x="140" y="132" text-anchor="middle" font-size="21" font-weight="700" fill="#5a5546">一顆壞，整條斷</text>'
   +'<line x1="300" y1="40" x2="300" y2="250" stroke="#d8c9a0" stroke-width="2.5" stroke-dasharray="4 7"/>'
   +'<text x="432" y="26" text-anchor="middle" font-size="25" font-weight="900" fill="'+INK+'">並聯：各走各的路</text>'
   +'<path d="M356 70 H392 M480 70 H516 V210 H380 V150 M356 150 H392 M480 150 H516" fill="none" stroke="'+INK+'" stroke-width="5.5" stroke-linecap="round"/>'
   +battery(356,150,48,60)
   +bulb(436,70,30,true,false)+bulb(436,150,30,!b,b)
   +'<text x="436" y="252" text-anchor="middle" font-size="21" font-weight="700" fill="#5a5546">一顆壞，另一顆照亮</text></svg>';
  return s;
}
/* 藍字註記：day 那天交件之後才寫上去（until：到那天交件後換成別的說法） */
function anno(day,text,until){
  var done=window.__storyDone?window.__storyDone():0;
  return done>=day&&!(until&&done>=until)?'<p class="mn-anno">'+text+'</p>':"";
}
var PAGES=[
 {toc:null,unlock:0,html:function(){
   return '<div class="mn-cover"><div class="mn-hand">爺爺的</div>'
    +'<div class="mn-title">修理筆記</div><div class="mn-sub">看 症 狀 · 找 原 因 · 慢 慢 修</div>'
    +'<svg viewBox="0 0 320 150" width="300" aria-hidden="true">'
    +box(96,52,128,72)+'<line x1="96" y1="76" x2="224" y2="76" stroke="'+INK+'" stroke-width="3"/>'
    +'<path d="M122 100 C 140 84, 158 108, 176 92 C 190 80, 200 92, 206 100" fill="none" stroke="'+RED+'" stroke-width="6" stroke-linecap="round"/>'
    +bulb(160,34,20,true,false)+'</svg>'
    +'<p class="mn-dedicate">給接手這間店的孩子：<br>不急。先看清楚，再動手。<br>——爺爺</p>'
    +'<p class="mn-when">寫於櫃檯邊 · 藍字是我後來添的</p></div>'
    +stain(36,26,86)+stamp(118,96)+dogear();
 }},
 {toc:null,unlock:0,html:function(){
   var items="";
   PAGES.forEach(function(p,i){if(!p.toc)return;
     var locked=stage<p.unlock;
     var parts=p.toc.split("：");
     var cat=parts.length>1?parts[0]:(i<=3?"動手的順序":"最後一頁");
     var main=parts.length>1?parts[1]:p.toc;
     items+='<li class="'+(locked?"locked":"")+'"><button data-mn-goto="'+i+'"'
      +' aria-label="翻到第 '+(i+1)+' 頁：'+p.toc+(locked?"（字看不懂）":"")+'">'
      +'<span class="tabBand"><span class="tabNo">'+p.tocNo+'</span>'
      +'<span class="tabCat">'+cat+'</span></span>'
      +'<span class="tabTitle" aria-hidden="true">'+main+'</span>'
      +'<span class="tabFoot">'
      +(locked?'<span class="locktag">看不懂</span>':'<span class="tabGo">翻到這頁 ›</span>')
      +'<span class="pg">p.'+(i+1)+'</span></span></button></li>';
   });
   return '<div class="mn-kicker">目錄</div><h3>爺爺寫的，和我添的</h3>'
    +'<ul class="mn-toc">'+items+'</ul>'+dogear();
 }},
 {toc:"動手之前，先看清楚",tocNo:"一",unlock:0,html:function(){
   return stepsPage(0,3,"先看清楚，再動手","不管客人抱來什麼，都是這個順序：先看、先聽、先試，才開蓋。",
     "搖起來有聲音、按下去沒反應，都是它在說話，先記著。",
     "修東西先聽聲音，它會先跟你說一半",dogear());
 }},
 {toc:"找到不對勁，親手接回去",tocNo:"二",unlock:0,html:function(){
   return stepsPage(3,6,"找到不對勁，親手接回去","毛病會自己露出來：垂著、變色、卡住、方向不對。把零件送回該去的地方。",
     "接錯不怕，拖開重來；怕的是沒看清楚就亂接。",
     "線垂著，就是它在求救。先接回去，再問為什麼",
     anno(1,"小滿的手電筒就是一條線垂著。送回去套好，燈就亮了。"));
 }},
 {toc:"毛病圖鑑：線垂著、電池裝反",tocNo:"三",unlock:1,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>線垂著 · 電池裝反</h3>'
    +'<p class="mn-lead">最常見的兩種「不通」，長相完全不一樣。看清楚是哪一種，省得白忙。</p><div class="mn-faults">'
    +faultCard(faultSvg.loose,"線垂著","線頭垂著、圈環空著，旁邊有根沒套上的金屬柱。把圈環送回柱子套好，路就通了。","完全沒反應，搖起來有喀喀聲")
    +faultCard(faultSvg.batteryDir,"電池裝反了","凸頭是正極（＋），平底是負極（－）。並排的電池盒裡，兩顆要正反安裝：一顆凸頭朝上、另一顆朝下，正極接負極；兩顆同方向就是裝反了。直筒手電筒不一樣：兩顆首尾相接、本來就同方向，照筒身標示裝。","完全沒反應，裡面卻沒鬆")
    +'</div><p class="mn-note">先找斷掉的地方，再懷疑電池。順序對了，少走冤枉路。</p>'
    +'<div class="mn-keep">'+ticketStub()
    +'<div>'+anno(1,"小滿第一次來，站在門口小聲問有沒有人在。先請客人進來，再看東西。")
     +anno(2,"陳奶奶摸索著裝電池，兩顆裝成同一個方向。轉一顆，就響了。")+'</div></div>'
    +marginNote("垂著的線不要拉，要送它回家")+stain(70,18,64);
 }},
 {toc:"毛病圖鑑：開關與燒焦",tocNo:"四",unlock:2,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>開關卡住 · 零件燒焦</h3>'
    +'<p class="mn-lead">有些毛病不在線，在零件本身。鼻子也用得上，聞一聞。</p><div class="mn-faults">'
    +faultCard(faultSvg.switchStuck,"開關卡住","按下去不回彈、歪一邊，或沙沙的。清灰塵；彈簧壞了就換開關。","按了沒反應，或要用力壓")
    +faultCard(faultSvg.burnt,"零件燒焦","變深、發黑、有焦味。燒壞的救不回來，換一顆新的，舊的拿掉。","有焦味，或功能變弱")
    +'</div><p class="mn-note">變色的零件不要硬撐，換掉它。客人等的是它好起來，不是你逞強。</p>'
    +anno(3,"阿哲的車一開殼就有焦味。鼻子真的用得上。")
    +marginNote("按不下去的，先別用力。問它卡在哪裡")+dogear();
 }},
 {toc:"毛病圖鑑：火花與症狀",tocNo:"五",unlock:3,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>短路火花 · 聽症狀猜毛病</h3>'
    +'<p class="mn-lead">線接錯位置，電就抄近路。先放手、斷開，再想哪條線該去哪。</p><div class="mn-faults">'
    +faultCard(faultSvg.short,"短路長什麼樣","電線的絕緣皮破了，裸露的銅線碰在一起，或線接錯柱子。被硬塞的零件壓住、磨久了，絕緣皮就會破。冒火花、發熱，就是電在抄近路。先拿掉壓著它的東西，分開裸線，再包絕緣膠帶。","火花、發熱、一下沒電")
    +'<div class="mn-fault"><h4 style="margin-top:2px">聽症狀，先懷疑什麼</h4><p>'
    +'完全沒反應 → 線鬆脫、電池裝反或沒電<br>'
    +'斷斷續續 → 線頭接觸不良、開關卡住<br>'
    +'變弱、變慢 → 電池快沒電、零件燒傷<br>'
    +'火花、發熱 → 短路，先斷開再檢查<br>'
    +'有聲音沒動作 → 裡面有東西鬆脫或卡住</p></div>'
    +'</div><p class="mn-note">症狀是客人說的，原因是你要找的。兩邊對上了，才動手。</p>'
    +marginNote("冒火花先放手。手比玩具重要，記住")+stain(46,30,72);
 }},
 {toc:"毛病圖鑑：開關接線",tocNo:"六",unlock:4,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>開關接線鬆了</h3>'
    +'<p class="mn-lead">燈泡是新的、電也沒斷，卻怎麼按都不亮——先看開關後面那兩顆端子。</p><div class="mn-faults">'
    +faultCard(faultSvg.switchWire,"線沒接上端子","開關有兩個端子，線要壓在螺絲底下才算接上。線頭垂著、接錯顆，或螺絲沒擰緊，開關合上電也過不去。把線頭送回空著的端子，再擰緊。","換了新燈泡還是不亮，按開關完全沒反應")
    +faultCard(faultSvg.switchStuck,"順便分清楚","開關本體卡住是按不下去、回彈不順；接線鬆脫是開關按起來正常，裡面卻沒接通。手感不一樣，別混為一談。","按起來正常，就是不亮")
    +'</div><p class="mn-note">有插頭的東西，先拔插頭再拆；小朋友修的時候，請大人陪同。自己拆過的東西，先懷疑自己接回去的那一步。</p>'
    +anno(4,"老吳的燈修好了。他嘴上不認，臨走說改天去巷口，要幫我補鞋底。")
    +marginNote("螺絲擰緊了，才算接好。碰到不算")+dogear();
 }},
 {toc:"電的事：走完一圈才亮",tocNo:"七",unlock:0,html:function(){
   var c=tryState.closed;
   return '<div class="mn-kicker">電的事</div><h3>通路：電要走完一圈</h3>'
    +'<p class="mn-lead">電池、燈泡、開關連成完整的圈，電才走得動。圈上任何地方斷開，全部停下來。</p>'
    +'<div class="mn-diagram">'+circuitSvg()
    +'<div class="mn-try"><button data-mn-act="switch" aria-pressed="'+c+'">'+(c?"把開關打開":"把開關合上")+'</button>'
    +'<span class="mn-verdict'+(c?" ok":"")+'">'+(c?"圈完整了，燈亮。這就叫通路。":"圈斷在開關那裡，燈不亮。看見缺口了嗎？")+'</span></div></div>'
    +'<div class="mn-keep">'+pressedFlower()
    +'<div><p class="mn-note" style="margin-top:2px">修東西，就是把斷掉的圈接回來。</p>'
    +'</div></div>'
    +marginNote("找不到毛病時，沿著圈慢慢走一遍");
 }},
 {toc:"電的事：串聯與並聯",tocNo:"八",unlock:2,html:function(){
   var b=tryState.broken;
   return '<div class="mn-kicker">電的事</div><h3>串聯與並聯</h3>'
    +'<p class="mn-lead">兩顆燈泡有兩種接法。差別在一顆壞掉的時候，那時你就知道接的是哪一種。</p>'
    +'<div class="mn-diagram">'+seriesParallelSvg()
    +'<div class="mn-try"><button data-mn-act="break" aria-pressed="'+b+'">'+(b?"把壞掉的那顆修好":"讓其中一顆壞掉看看")+'</button>'
    +'<span class="mn-verdict'+(b?"":" ok")+'">'+(b?"串聯整條斷；並聯另一顆照亮。記住這個畫面。":"兩邊都亮。弄壞一顆看看，別怕，這是紙上的。")+'</span></div></div>'
    +'<p class="mn-note">想讓它們同生共死，串聯；各活各的，並聯。</p>'
    +anno(18,"阿國以前借的燈架，兩盞燈接在同一條路，一盞壞了，整攤全黑。改成各走各的，就不怕了。")
    +marginNote("接之前先想：一顆壞了，我希望怎樣")+dogear();
 }},
 {toc:"毛病圖鑑：變暗了",tocNo:"九",unlock:5,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>變暗了，還沒壞</h3>'
    +'<p class="mn-lead">燈還亮、只是暗——多半不是燈泡，是電不夠力。</p><div class="mn-faults">'
    +faultCard(faultSvg.batteryDir,"新舊電池混用","兩顆電池串聯，首尾相接、電壓相加。一顆新、一顆舊，舊的沒力會拖累新的，燈就暗暗的；只換一顆也一樣暗。兩顆一起換新。","換了一顆新電池，還是暗")
    +faultCard(faultSvg.burnt,"順便分清楚","零件燒焦是變黑、有焦味，亮度掉很多；新舊混用是均勻地暗，搖起來沒有鬆動聲，打開看一顆灰灰的。","一顆亮黃、一顆灰灰的")
    +'</div><p class="mn-note">暗，不等於壞。先看電夠不夠，再懷疑燈。</p>'
    +anno(5,"小滿露營回來了。她說妹妹不怕黑了，她也不怕了。新舊電池不要混用，我記住了。")
    +marginNote("兩顆首尾相接，力氣相加")+dogear();
 }},
 {toc:"毛病圖鑑：兩盞同亮同滅",tocNo:"十",unlock:6,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>兩盞燈同亮同滅</h3>'
    +'<p class="mn-lead">一個開關管兩盞，關一盞兩盞都滅——那是接成串聯了。</p><div class="mn-faults">'
    +faultCard(faultSvg.loose,"串聯：一條路排隊","兩盞燈在同一條路上，一個開關全管；一盞壞，整條斷。想分開控制，就要改接法。","關一盞，兩盞都滅")
    +faultCard(faultSvg.switchWire,"並聯：各走各的路","每盞燈自己一條路、自己一個開關，互不影響。把第二盞的線接到電池兩端，再給它一個開關。","想各開各的")
    +'</div><p class="mn-note">接之前先想：我希望它們一起，還是分開？</p>'
    +anno(6,"老吳抱著孫子的玩具屋來。修好以後，他說這接法他沒想過。")
    +marginNote("分房分路，互不打擾")+stain(58,22,66);
 }},
 {toc:"毛病圖鑑：保險絲燒斷",tocNo:"十一",unlock:7,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>保險絲燒斷了</h3>'
    +'<p class="mn-lead">一開就跳電、線發熱——不是燈壞，是電流太大了。</p><div class="mn-faults">'
    +faultCard(faultSvg.burnt,"電流太大","同一條線掛太多燈，電流相加，線就發熱。保險絲先熔斷自己，保護整條線不燒起來。","一開就跳，線熱熱的")
    +faultCard(faultSvg.short,"先分路，再換保險絲","把多加的燈分到第二條路：兩路各有自己的線和保險絲，每路只扛一半電流；再換上燒斷的那顆。只換保險絲不分路，電流還是全擠一路，開了還會再燒斷。燒斷的保險絲讓電進不來，按開關完全沒反應——那是它在保護線。","加了燈之後才開始跳，之後完全沒反應")
    +'</div><p class="mn-note">保險絲是替線擋災的。它斷了，先問為什麼，不要只換新的。</p>'
    +anno(7,"夜市的阿國來了，招牌比人還大。他說生意好才加燈，我說生意好更要分路。")
    +marginNote("加燈先分路，線才不發熱")+dogear();
 }},
 {toc:"毛病圖鑑：接觸不良",tocNo:"十二",unlock:8,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>外皮在，裡面斷了</h3>'
    +'<p class="mn-lead">聲音斷斷續續、拍一下又好——多半是線在裡面斷了，外皮還連著。</p><div class="mn-faults">'
    +faultCard(faultSvg.loose,"接觸不良","銅線在外皮裡面斷開，碰到才通、震開就斷。拖著線輕輕晃，聲音跟著斷續，就是它。","拍一下就好，晃一晃就斷")
    +faultCard(faultSvg.switchStuck,"修法：剪掉重接","把斷的那一小段剪掉，兩頭剝出銅線扭緊，再包上絕緣膠帶。扭緊就導電、聲音就穩；膠帶是保護接點不被碰、不氧化，不是靠它導電。只包膠帶不剪，裡面還是斷的。剪斷後完全沒聲音，拍也不會回來。","外皮看起來完全正常")
    +'</div><p class="mn-note">看起來沒壞，不等於沒壞。手晃一晃，它就招了。</p>'
    +anno(8,"陳奶奶的收音機又壞了，換了一個地方壞。爺爺修過的也會再壞，再修一次就好。")
    +marginNote("斷續的聲音，先晃線，再懷疑零件")+dogear();
 }},
 {toc:"毛病圖鑑：燈泡燒了",tocNo:"十三",unlock:9,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>燈泡燒了</h3>'
    +'<p class="mn-lead">馬達會跑、電有到，燈卻不亮——先看燈泡裡面黑了沒。</p><div class="mn-faults">'
    +faultCard(faultSvg.burnt,"燈絲斷了","燈泡裡的燈絲很細，撞一下或用久了會斷，玻璃裡面變黑。燒壞的救不回來，換一顆同規格的。","其他功能正常，只有燈不亮")
    +faultCard(faultSvg.batteryDir,"先查電，再換燈","換燈之前先確認電有到：其他部分會動，電就是有的。電沒到就換燈，只是白換。","換了新燈還是不亮")
    +'</div><p class="mn-note">一顆燈泡的事，不要拆整台。先看最容易壞的那個。</p>'
    +anno(9,"阿哲把哥哥的車抱來修。他說比賽要公平，輸了才算輸。")
    +marginNote("燈黑了就是它在說話")+stain(52,26,68);
 }},
 {toc:"毛病圖鑑：複合故障",tocNo:"十四",unlock:10,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>不只一處壞</h3>'
    +'<p class="mn-lead">放了很多年的東西，常常不只一個毛病。修好一處還沒反應，先別急。</p><div class="mn-faults">'
    +faultCard(faultSvg.batteryDir,"電池沒電","放久了電池自己沒電，還可能漏液。先換新電池，方向照正反裝。","完全沒反應，電池放了很多年")
    +faultCard(faultSvg.switchWire,"接線也鬆了","同一台東西，接線可能也鬆了。沿著圈慢慢走一遍，每一處都看過，才算查完。","修好一處，還是沒反應")
    +'</div><p class="mn-note">複合故障不難，難的是修好一處就停手。圈要走完。</p>'
    +anno(10,"音樂盒響了。那位客人沒留名字，只在風鈴底下站了好久。",13)
    +anno(13,"原來他就是鈴伯，和爺爺一起開店的人。音樂盒是他們一起做的。")
    +marginNote("兩處都修好，才會響")+dogear();
 }},
 {toc:"電的事：雙控開關",tocNo:"十五",unlock:11,html:function(){
   return '<div class="mn-kicker">電的事</div><h3>兩個開關管一盞燈</h3>'
    +'<p class="mn-lead">門口開、床邊關。兩個開關之間，要有兩條往返線。</p><div class="mn-faults">'
    +faultCard(faultSvg.switchWire,"往返線接法","第一個開關把電送進兩條往返線的其中一條，第二個開關決定接哪一條。兩邊都接同一條，燈亮；接不同條，燈滅。","任一邊按，燈都跟著變")
    +faultCard(faultSvg.loose,"線垂著就是沒接完","雙控沒接好，兩邊按了都沒反應。先看往返線有沒有垂著，送回端子套好。","兩個開關都沒反應")
    +'</div><p class="mn-note">給怕黑的孩子做燈，開關要放在她伸手得到的地方。</p>'
    +anno(11,"小滿抱著星星燈來，說要送妹妹。以前是我幫她，這次換她幫妹妹。")
    +marginNote("兩條往返線，兩邊都能管")+dogear();
 }},
 {toc:"電的事：先設計再接線",tocNo:"十六",unlock:12,html:function(){
   return '<div class="mn-kicker">電的事</div><h3>先設計，再接線</h3>'
    +'<p class="mn-lead">修是找毛病，設計是先想好：幾串燈、分幾路、保險絲裝哪。</p><div class="mn-faults">'
    +faultCard(faultSvg.burnt,"先算電流","燈串越多電流越大。全擠一路，線發熱、保險絲燒斷。先分路，讓每條線只扛一半。","加燈之前先想分路")
    +faultCard(faultSvg.short,"保險絲守入口","保險絲裝在電進來的地方，整台都受保護。設計時就留好它的位子，不要事後硬塞。","座是空的，就是還沒設計完")
    +'</div><p class="mn-note">接之前畫在紙上，想清楚了再動手，省得拆了又接。</p>'
    +anno(12,"阿國要開新攤，彈珠台的燈自己設計。他記得要分路，我們把六串燈分成兩路。")
    +marginNote("設計先行，分路加保險絲")+stain(54,24,66);
 }},
 {toc:"毛病圖鑑：全不亮查三處",tocNo:"十七",unlock:13,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>全不亮，查三處</h3>'
    +'<p class="mn-lead">放了很多年的東西完全沒反應，沿著圈慢慢走：保險絲、接線、燈泡。</p><div class="mn-faults">'
    +faultCard(faultSvg.burnt,"一處一處查","保險絲黑了換新、燈泡黑了換新、線垂著接回去。修好一處還沒反應，不要停，圈要走完。","三處都可能壞")
    +faultCard(faultSvg.switchWire,"最後試燈再交件","三處都修好，按開關試亮，合上外殼才算完成。招牌亮起來，店就有了名字。","亮了，才算修好")
    +'</div><p class="mn-note">這頁寫給接手這間店的孩子：慢慢修，不要急，圈總會走完。</p>'
    +anno(13,"鈴伯把招牌還回來了。他和爺爺吵過架，來不及說對不起。我替他們掛回去了。")
    +marginNote("圈走完，招牌就亮了")+dogear();
 }},
 {toc:"毛病圖鑑：沒壞，用電太兇",tocNo:"十八",unlock:14,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>沒壞，是用電太兇</h3>'
    +'<p class="mn-lead">跑得快、電池一下就沒電——先數一數，同一顆電池推了幾樣東西。</p><div class="mn-faults">'
    +faultCard(faultSvg.batteryDir,"電流，大概這樣想","電流就是電流動的量。馬達多一顆，電就多分一份出去，電池一下就被用完。東西接越多，電用越快。","換新電池，跑兩圈就沒電")
    +faultCard(faultSvg.switchWire,"兩種改法都對","少接一顆馬達，跑慢一點、跑得久；或換大一點的電池，快和久都要。先問客人想要哪一種。","跑很快，可是跑不完")
    +'</div><p class="mn-note">沒壞的東西不要亂拆。先判斷是壞了，還是設計的代價。</p>'
    +anno(14,"阿哲自己改了雙馬達，跑超快。車沒壞，是要先想好：想跑快，還是跑完。")
    +marginNote("接越多，用越快")+dogear();
 }},
 {toc:"毛病圖鑑：聲音變小",tocNo:"十九",unlock:15,html:function(){
   return '<div class="mn-kicker">毛病圖鑑</div><h3>聲音變小，先看接點</h3>'
    +'<p class="mn-lead">轉到最大還是小小聲、電池又是新的——多半是接點髒了，電過不順。</p><div class="mn-faults">'
    +faultCard(faultSvg.loose,"接點氧化","廚房水氣大，接點慢慢氧化變綠，螺絲也鬆。電被擋住一部分，這叫電阻變大，聲音就變小。拍一下會大聲一下，就是它。","小小聲，拍一下大聲一下")
    +faultCard(faultSvg.switchStuck,"清乾淨，再扭緊","先用抹布把氧化擦掉，再用螺絲起子扭緊。只扭緊不清理，氧化還擋著；只清理不扭緊，接觸不穩。兩樣都做，聲音才回來。","清了大聲一點，扭緊才穩")
    +'</div><p class="mn-note">聲音變小不一定是沒電。先看接點乾不乾淨、緊不緊。</p>'
    +anno(15,"陳奶奶的收音機放廚房，水氣把接點弄綠了。她說以後離鍋子遠一點。")
    +marginNote("接點髒了，電過不順")+stain(56,24,64);
 }},
 {toc:"電的事：串在一起會分",tocNo:"二十",unlock:16,html:function(){
   return '<div class="mn-kicker">電的事</div><h3>串在一起，亮度會分</h3>'
    +'<p class="mn-lead">每串燈裡面，燈泡是並聯的（一顆壞其他照亮）；但兩串之間接成一條，就是串聯——亮度被分掉，顆數不一樣分得更不均，一邊亮一邊暗。</p><div class="mn-faults">'
    +faultCard(faultSvg.loose,"分壓，大概這樣想","串聯是一條路排隊走，電壓沿路被分掉。顆數多的那串分到的不一樣，亮度就不一樣。","一邊亮，一邊暗")
    +faultCard(faultSvg.switchWire,"改成各走各的路","並聯是每串自己一條路，每串都拿到完整的電，亮度就一樣。想同亮，就分開接。","改並聯，兩邊同亮")
    +'</div><p class="mn-note">省一條線的代價，是亮度互相分。接之前先想清楚。</p>'
    +anno(16,"老吳做給孫子的旋轉木馬，兩串燈串成一條。他說這次記住了，串在一起會分。")
    +marginNote("串在一起會互相分")+dogear();
 }},
 {toc:"留給你的空白頁",tocNo:"二十一",unlock:0,html:function(){
   var safe=apprenticeText.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
   return '<div class="mn-kicker">最後一頁</div><h3>後面，換你寫</h3>'
    +'<p class="mn-lead">前面是我寫的，後面留給你。修好一件，寫一件。寫錯了劃掉就好。</p>'
    +'<textarea class="mn-write" id="mnWrite" aria-label="學徒的修理紀錄" placeholder="今天修好了……">'+safe+'</textarea>'
    +'<p class="mn-note">字不用漂亮，看得懂就好。——爺爺</p>'
    +stamp(66,54)+marginNote("寫下來，下一個人才接得住");
 }}
];
function lockedHtml(p){
  return '<div class="mn-lockedpage"><div class="mn-faint" aria-hidden="true">'
   +'<div class="mn-kicker">爺爺的字跡</div><h3>'+p.toc.replace(/^.*?：/,"")+'</h3>'
   +'<p class="mn-lead">字跡糊成一團，看不懂寫什麼，圖也只有模糊的輪廓。</p>'
   +'<div class="mn-diagram">'+faultSvg.loose+'</div></div>'
   +'<div class="mn-lockmsg"><b>這頁的字看不懂</b><p>字跡糊成一團，圖也只有模糊的輪廓。<br>先翻別頁，之後再回來看。</p></div></div>'
   +stain(52,34,70)+dogear();
}
function fitManual(){
  var fit=pageEl.querySelector(".mn-fit");
  if(fit)window.fitOnePage(pageEl,fit);
}
window.__manualRefit=fitManual;
function render(){
  var p=PAGES[cur];
  pageEl.innerHTML='<div class="mn-fit">'+(stage<p.unlock?lockedHtml(p):p.html())+'</div>'
    +'<span class="mn-pageno">p.'+(cur+1)+' / '+PAGES.length+'</span>';
  fitManual();
  $("#mnPrev").disabled=cur===0;
  $("#mnNext").disabled=cur===PAGES.length-1;
  dotsEl.innerHTML=PAGES.map(function(pg,i){
    return '<button data-mn-goto="'+i+'" class="'+(i===cur?"on":"")+(stage<pg.unlock?" locked":"")
      +'" aria-label="第 '+(i+1)+' 頁'+(pg.toc?"："+pg.toc:"")+(stage<pg.unlock?"（字看不懂）":"")+'"><i></i></button>';
  }).join("");
}
function goto(n){
  n=Math.max(0,Math.min(PAGES.length-1,n));
  if(n===cur||flipping)return;
  var dir=n>cur?1:-1;
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced){cur=n;render();return}
  flipping=true;
  pageEl.className="mn-page "+(dir>0?"flip-out-next":"flip-out-prev");
  setTimeout(function(){
    cur=n;render();
    pageEl.className="mn-page "+(dir>0?"flip-in-next":"flip-in-prev");
    setTimeout(function(){pageEl.className="mn-page";flipping=false},360);
  },290);
}
$("#mnPrev").addEventListener("click",function(){goto(cur-1)});
$("#mnNext").addEventListener("click",function(){goto(cur+1)});
document.addEventListener("click",function(e){
  var g=e.target.closest?e.target.closest("[data-mn-goto]"):null;
  if(g){goto(parseInt(g.getAttribute("data-mn-goto"),10));return}
  var a=e.target.closest?e.target.closest("[data-mn-act]"):null;
  if(a){
    if(a.getAttribute("data-mn-act")==="switch")tryState.closed=!tryState.closed;
    else tryState.broken=!tryState.broken;
    render();
  }
});
$$(".mn-stage").forEach(function(b){b.addEventListener("click",function(){
  stage=parseInt(b.dataset.stage,10);
  $$(".mn-stage").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
  render();
})});
/* 最後一頁學徒自己寫，翻走再翻回來還在 */
document.addEventListener("input",function(e){
  if(e.target&&e.target.id==="mnWrite")apprenticeText=e.target.value;
});
/* 滑動翻頁：整頁固定一畫面，水平拖超過門檻就翻；在書寫區拖動不翻頁 */
var swipe=null,swipeFlippedAt=0;
book.addEventListener("pointerdown",function(e){
  swipe=(e.target.closest&&e.target.closest("textarea"))?null:{x:e.clientX,y:e.clientY};
});
book.addEventListener("pointerup",function(e){
  if(!swipe)return;
  var dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
  if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.4){
    swipeFlippedAt=Date.now();goto(cur+(dx<0?1:-1));
  }
});
book.addEventListener("pointercancel",function(){swipe=null});
/* 滑動翻頁後緊跟的那次 click 不算點按（避免誤觸目錄／試玩按鈕） */
book.addEventListener("click",function(e){
  if(Date.now()-swipeFlippedAt<350){e.stopPropagation();e.preventDefault()}
},true);
/* 視窗尺寸改變（旋轉／縮放）時，整頁重新等比縮放，維持一頁一畫面 */
var mnResizeT=null;
window.addEventListener("resize",function(){
  clearTimeout(mnResizeT);mnResizeT=setTimeout(fitManual,80);
});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitManual);
document.addEventListener("keydown",function(e){
  if(!document.getElementById("manualOverlay").classList.contains("show"))return;
  if(e.key==="ArrowRight")goto(cur+1);
  else if(e.key==="ArrowLeft")goto(cur-1);
});
window.__setManualStage=function(s){stage=s;render()};
window.__manualRender=render;
window.__apprenticeText=function(v){if(v!==undefined)apprenticeText=v;return apprenticeText};
window.__getManualStage=function(){return stage};
render();
})();

/* ================= 第一天：小滿的手電筒 ================= */
(function(){
var frame=$("#frame");
/* 計時器註冊表：跳關重置時清掉舊流程的待觸發計時器，避免跳完又被舊回呼改狀態；
   延遲 >=4000ms 的（字體載入保險、環境風鈴）保留，不影響正常流程。 */
var __jumpTimers={};
var __origSetTimeout=window.setTimeout.bind(window);
var __origClearTimeout=window.clearTimeout.bind(window);
window.setTimeout=function(fn,delay){
 var args=Array.prototype.slice.call(arguments,2);
 var id=__origSetTimeout(function(){delete __jumpTimers[id];
  if(typeof fn==="function")fn.apply(null,args)},delay);
 __jumpTimers[id]=delay||0;return id;
};
window.clearTimeout=function(id){delete __jumpTimers[id];__origClearTimeout(id)};
function cancelFlowTimers(){
 Object.keys(__jumpTimers).forEach(function(id){
  if(__jumpTimers[id]<4000)window.clearTimeout(+id);
 });
}
var fontLoads=document.fonts?[
 "400 16px \"Noto Sans TC\"","500 16px \"Noto Sans TC\"","700 16px \"Noto Sans TC\"","900 16px \"Noto Sans TC\"",
 "600 16px \"Noto Serif TC\"","700 16px \"Noto Serif TC\"","900 16px \"Noto Serif TC\"",
 "400 16px \"LXGW WenKai TC\"","700 16px \"LXGW WenKai TC\""
 ].map(function(f){return document.fonts.load(f,"玩具修復師爺爺的修理筆記這頁的字看不懂")})
 :[Promise.resolve()];
Promise.race([Promise.all(fontLoads),
 new Promise(function(r){setTimeout(r,4000)})]).then(function(){
  frame.classList.add("fonts-ready");
  if(window.__manualRefit)window.__manualRefit();
 });
[__I[25],__I[24],
 __I[13],__I[12],
 __I[9],__I[7],
 __I[20],__I[18],
 __I[42],__I[57],
 __I[49],__I[39],__I[40],__I[50],
 __I[41],__I[54],__I[55],__I[56],
 __I[37],__I[47],__I[48],__I[28],
 __I[3],__I[2],__I[1],
 __I[43],__I[44],__I[77],__I[59],
 __I[16],__I[15],__I[14],
 __I[45]]
 .forEach(function(s){var i=new Image();i.src=assetUrl(s)});

/* ---- 角色 ---- */
function mount(id,charId){var a=makeActor(charById(charId),"100%");$(id).appendChild(a.el);return a}
/* 客人只在對話模式的櫃檯前登場；工作檯上不放任何角色 */
var A={
 xiaoman:mount("#xiaomanMount","xiaoman"),
 granny:mount("#grannyMount","granny"),
 azhe:mount("#azheMount","azhe"),
 laowu:mount("#laowuMount","laowu"),
 aguo:mount("#aguoMount","aguo"),
 guest:mount("#guestMount","guest")
};
function mood(a,expr){a.setExpr(expr);
 a.bodyState=(expr==="happy")?"happy":(expr==="worry"||expr==="sad")?"worry":"idle"}
mood(A.xiaoman,"worry");
mood(A.granny,"worry");
mood(A.azhe,"worry");
mood(A.laowu,"worry");
mood(A.aguo,"worry");
mood(A.guest,"worry");

/* ---- 聲音 ---- */
var actx=null,soundOn=true;
function ac(){if(!actx){try{actx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}
 if(actx&&actx.state==="suspended")actx.resume();return actx}
function tone(f0,f1,dur,type,gain,delay){
 var c=ac();if(!c||!soundOn)return;var t=c.currentTime+(delay||0);
 var o=c.createOscillator(),g=c.createGain();
 o.type=type||"sine";o.frequency.setValueAtTime(f0,t);
 o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
 g.gain.setValueAtTime(gain||.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.02);
}
function noise(dur,gain,fc,delay){
 var c=ac();if(!c||!soundOn)return;var t=c.currentTime+(delay||0);
 var len=Math.floor(c.sampleRate*dur),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
 for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
 var s=c.createBufferSource();s.buffer=buf;
 var f=c.createBiquadFilter();f.type="bandpass";f.frequency.value=fc||2600;f.Q.value=1.1;
 var g=c.createGain();g.gain.setValueAtTime(gain,t);
 g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);
}
var snd={
 chime:function(){[2093,2637,3136,2637].forEach(function(f,i){tone(f,f,.7,"sine",.05,i*.13)})},
 bell:function(){tone(1568,1568,.55,"sine",.11);tone(2093,2093,.65,"sine",.07,.09)},
 pop:function(){tone(660,880,.12,"triangle",.09)},
 dead:function(){tone(210,150,.09,"square",.045);noise(.04,.06,1200)},
 rattle:function(){noise(.05,.18,3200);noise(.04,.13,2400,.06);noise(.045,.1,2900,.13)},
 unscrew:function(){noise(.22,.07,900);tone(180,120,.22,"triangle",.045)},
 snap:function(){tone(900,1400,.07,"sine",.11);noise(.045,.15,3600);tone(1500,1900,.09,"sine",.07,.06)},
 on:function(){tone(660,990,.14,"sine",.09);tone(990,1320,.24,"sine",.08,.09);noise(.05,.07,2000)},
 close:function(){noise(.09,.13,1400);tone(240,170,.12,"triangle",.06)},
 bad:function(){tone(196,160,.26,"sawtooth",.045)},
 good:function(){[784,988,1319].forEach(function(f,i){tone(f,f,.34,"triangle",.11,i*.12)})},
 spark:function(){noise(.08,.16,4200);tone(2400,900,.12,"sawtooth",.035)},
 tape:function(){noise(.28,.13,2600);noise(.12,.09,3400,.2)},
 motor:function(){
  tone(180,520,.55,"sawtooth",.035);tone(360,780,.55,"triangle",.045,.04);
  noise(.7,.035,1800,.08);tone(660,660,.5,"triangle",.055,.62);
 },
 radio:function(){ /* 晨間節目：先沙沙聲，再一小段輕快旋律 */
  noise(.35,.05,1800);
  [523,587,659,784,659,587,523,587].forEach(function(f,i){
   tone(f,f,.42,"triangle",.085,.38+i*.34);
   tone(f/2,f/2,.42,"sine",.04,.38+i*.34);
  });
  tone(784,784,.9,"triangle",.09,.38+8*.34);
 },
 radioSoft:function(){ /* 接點氧化：同樣的節目，聲音小小的 */
  [523,587,659,784,659,587].forEach(function(f,i){
   tone(f,f,.42,"triangle",.028,.1+i*.34);
  });
 },
 crackle:function(){ /* 接觸不良：聲音斷斷續續，沙沙聲夾著短音 */
  [0,.16,.3,.52,.68,.95].forEach(function(d,i){
   noise(.09,.09,2100,d);
   if(i%2===0)tone(587,587,.14,"triangle",.05,d+.03);
  });
 },
 snip:function(){noise(.05,.16,4200);tone(1500,700,.08,"square",.05,.02)},
 musicbox:function(){ /* 音樂盒：高音金屬撥弦，一小段搖籃曲 */
  [1047,1319,1568,1319,1760,1568,1319,1047,1175,1319,1047].forEach(function(f,i){
   tone(f,f,1.1,"sine",.075,i*.42);
   tone(f*2,f*2,.5,"sine",.02,i*.42);
  });
 }
};
/* ---- 配樂：五首原創曲，在記事本「配樂」頁換曲 ----
   第一次點畫面後才開始播（瀏覽器規定）；切到別的分頁就暫停；
   客人的收音機、音樂盒在響時，配樂自動讓位；慶典結局固定播〈慶典那晚〉。
   每首前後多留 0.12 秒重疊，循環點落在中間，接起來沒有空隙。 */
var TRACKS=[
 {id:"shop",name:"慢慢修",loop:60.640094,desc:"平常的店裡，長笛和單簧管"},
 {id:"market",name:"夜市的燈",loop:51.626031,cost:70,desc:"阿國的夜市，像掌上遊戲機的旋律"},
 {id:"detective",name:"找毛病偵探",loop:61.618156,cost:80,desc:"一處一處查，輕手輕腳的節奏"},
 {id:"chime",name:"鈴伯的音樂盒",loop:47.754062,cost:90,desc:"音樂盒和手風琴，像老朋友回來"},
 {id:"festival",name:"慶典那晚",loop:57.883719,day:20,desc:"辦完小鎮慶典就能播"}];
var MUS={on:true,track:"shop",preview:"",started:false,now:"",tok:0,src:null,gain:null,buf:null,bufId:"",vol:.34,duckT:0,prevT:0};
function trackOf(id){return TRACKS.filter(function(t){return t.id===id})[0]}
function trackOwned(t){return t.day?SHOP.doneMax>=t.day:!t.cost||!!SHOP.owned["m_"+t.id]}
function musicWant(){
 if(!MUS.started||!MUS.on||!soundOn)return "";
 if(MUS.preview)return MUS.preview;
 if(frame.classList.contains("ending"))return "festival";
 var t=trackOf(MUS.track);
 return t&&trackOwned(t)?t.id:"shop";
}
function musicBytes(id){
 var s=(window.__MUS||{})[id];
 if(!s)return Promise.reject(new Error("no music"));
 if(s.slice(0,5)!=="data:")return fetch(s).then(function(r){if(!r.ok)throw new Error("music");return r.arrayBuffer()});
 var b=atob(s.slice(s.indexOf(",")+1)),a=new Uint8Array(b.length);
 for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
 return Promise.resolve(a.buffer);
}
function musicStop(){
 if(!MUS.src)return;
 var s=MUS.src,g=MUS.gain,t=actx.currentTime;MUS.src=MUS.gain=null;
 g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(.0001,t,.18);
 try{s.stop(t+.9)}catch(e){}
}
function musicSync(){
 var id=musicWant();
 if(id===MUS.now)return;
 MUS.now=id;var tok=++MUS.tok;
 musicStop();
 if(!id)return;
 var c=ac();if(!c)return;
 (MUS.bufId===id?Promise.resolve(MUS.buf):musicBytes(id).then(function(ab){
  return new Promise(function(res,rej){var p=c.decodeAudioData(ab,res,rej);if(p&&p.catch)p.catch(rej)});
 })).then(function(buf){
  if(tok!==MUS.tok)return;
  MUS.buf=buf;MUS.bufId=id;
  var s=c.createBufferSource(),g=c.createGain(),t=c.currentTime;
  s.buffer=buf;s.loop=true;s.loopStart=.12;s.loopEnd=Math.min(buf.duration,.12+trackOf(id).loop);
  g.gain.setValueAtTime(.0001,t);g.gain.setTargetAtTime(MUS.vol,t+.1,.5);
  s.connect(g);g.connect(c.destination);s.start(t+.05,.12);
  MUS.src=s;MUS.gain=g;
 }).catch(function(){if(tok===MUS.tok)MUS.now=""});
}
/* 店裡的東西自己在出聲時，配樂讓位 */
function musicDuck(sec){
 clearTimeout(MUS.duckT);
 if(MUS.gain)MUS.gain.gain.setTargetAtTime(MUS.vol*.08,actx.currentTime,.12);
 MUS.duckT=setTimeout(function(){if(MUS.gain)MUS.gain.gain.setTargetAtTime(MUS.vol,actx.currentTime,.6)},sec*1000);
}
[["radio",4.6],["radioSoft",2.8],["crackle",1.6],["musicbox",5.6],["motor",1.4]].forEach(function(p){
 var f=snd[p[0]];snd[p[0]]=function(){musicDuck(p[1]);return f.apply(this,arguments)};
});
function musicWake(){
 if(!MUS.started){MUS.started=true;musicSync()}
 if(actx&&actx.state!=="running"&&!document.hidden)actx.resume();
}
["pointerup","click","keydown"].forEach(function(ev){document.addEventListener(ev,musicWake,true)});
document.addEventListener("visibilitychange",function(){
 if(!actx)return;
 if(document.hidden){if(actx.state==="running")actx.suspend()}else if(MUS.started)actx.resume();
});
function refreshSoundBtn(){
 var b=$("#soundBtn");b.textContent=soundOn?"♪":"✕";b.style.opacity=soundOn?1:.55;
 b.setAttribute("aria-label",soundOn?"聲音開著，按一下全部靜音":"靜音中，按一下打開聲音");
}
$("#soundBtn").addEventListener("click",function(){
 soundOn=!soundOn;refreshSoundBtn();
 if(soundOn)snd.pop();
 musicSync();
});
function audioState(){return{sound:soundOn,music:MUS.on,track:MUS.track}}
function applyAudio(a){
 if(!a)return;
 soundOn=a.sound!==false;MUS.on=a.music!==false;
 if(trackOf(a.track))MUS.track=a.track;
 refreshSoundBtn();musicSync();
}
window.__musicState=function(){return{want:musicWant(),now:MUS.now,playing:!!MUS.src,ctx:actx&&actx.state,
 gain:MUS.gain?MUS.gain.gain.value:0,dur:MUS.buf&&MUS.buf.duration,track:MUS.track,on:MUS.on}};

/* ---- 狀態與對話 ---- */
var S={day:1,phase:"chime",asked:{},asked2:{},asked3:{},asked4:{},asked5:{},asked6:{},asked7:{},asked8:{},asked9:{},asked10:{},asked11:{},asked12:{},asked13:{},asked14:{},asked15:{},asked16:{},asked17:{},asked18:{},asked19:{},asked20:{},clues:[],log:[],done:false,settled:false,discoverySeen:false,done2:false,settled2:false,discoverySeen2:false,done3:false,settled3:false,discoverySeen3:false,done4:false,settled4:false,discoverySeen4:false,done5:false,settled5:false,discoverySeen5:false,done6:false,settled6:false,discoverySeen6:false,done7:false,settled7:false,discoverySeen7:false,done8:false,settled8:false,discoverySeen8:false,done9:false,settled9:false,discoverySeen9:false,done10:false,settled10:false,discoverySeen10:false,done11:false,settled11:false,discoverySeen11:false,done12:false,settled12:false,discoverySeen12:false,done13:false,settled13:false,discoverySeen13:false,done14:false,settled14:false,discoverySeen14:false,done15:false,settled15:false,discoverySeen15:false,done16:false,settled16:false,discoverySeen16:false,done17:false,settled17:false,discoverySeen17:false,done18:false,settled18:false,discoverySeen18:false,done19:false,settled19:false,discoverySeen19:false,done20:false,settled20:false,discoverySeen20:false,transitioning:false};
var R={triedSwitch:false,rattles:0,headT:0,headOpen:false,diagOk:false,holdZoom:false,
 wired:false,lit:false,closed:false,handle:{x:330,y:168}};
var R2={triedKnob:false,shook:false,coverT:0,coverOpen:false,diagOk:false,flipped:false,
 battState:"inRev",battPos:{x:575,y:617},battRot:0,fixed:false,playing:false,closed:false};
var R3={triedSwitch:false,shellT:0,shellOpen:false,diagOk:false,
 redPos:{x:180,y:138},blackPos:{x:292,y:258},redSep:false,blackSep:false,
 redTaped:false,blackTaped:false,fixed:false,tested:false,running:false,closed:false,
 battOut:false,battPos:{x:338,y:200},
 tapePos:{x:235,y:486},tapeParked:true}
var R4={triedSwitch:false,shellT:0,shellOpen:false,diagOk:false,
 wirePos:{x:248,y:548},wirePlaced:false,screwPos:{x:240,y:640},screwParked:true,
 screwAngle:24,fixed:false,lit:false,closed:false};
var R5={triedSwitch:false,shook:false,capOpen:false,diagOk:false,
 battState:"oldIn",battFlipped:false,battPos:{x:24.3,y:51.8},lit:"off",closed:false};
var R6={triedA:false,coverOpen:false,diagOk:false,plugMoved:false,switchBIn:false,
 fixed:false,onA:false,onB:false,testA:false,testB:false,closed:false,
 plugPos:{x:45.5,y:52.7},switchBPos:{x:50,y:84}};
var R7={triedSwitch:false,coverOpen:false,diagOk:false,plugCMoved:false,plugDMoved:false,
 fuseIn:false,fixed:false,tested:false,lit:false,closed:false,
 plugCPos:{x:52.7,y:42.3},plugDPos:{x:60,y:42.3},fusePos:{x:50,y:84}};
var R8={triedKnob:false,tapped:false,coverOpen:false,diagOk:false,revealed:false,
 cut:false,joined:false,fixed:false,tested:false,playing:false,closed:false,wiggle:0,
 wirePos:{x:50,y:42.3},scissorsPos:{x:34,y:84},tapePos:{x:66,y:84}};
var R9={triedSwitch:false,coverOpen:false,diagOk:false,bulbOut:false,bulbIn:false,
 fixed:false,tested:false,lit:false,closed:false,
 burntPos:{x:60.2,y:48.5},sparePos:{x:66,y:84}};
var R10={triedSwitch:false,coverOpen:false,diagOk:false,battOut:false,battIn:false,
 wireOn:false,tight:false,fixed:false,tested:false,playing:false,closed:false,
 oldBattPos:{x:30.8,y:49.9},newBattPos:{x:50,y:84},ringPos:{x:63.6,y:57},
 screwPos:{x:74,y:84}};
var R11={triedA:false,triedB:false,coverOpen:false,diagOk:false,lugA:false,lugB:false,
 fixed:false,onA:false,onB:false,testA:false,testB:false,closed:false,
 lugAPos:{x:42,y:84},lugBPos:{x:58,y:84}};
var R12={triedSwitch:false,coverOpen:false,diagOk:false,fuseIn:false,fuseBurnt:false,
 fixed:false,tested:false,lit:false,closed:false,fusePos:{x:50,y:84},
 plugs:[40.1,47.3,54.6,61.8,69.1,76.3].map(function(x,i){
  return{circuit:"A",slot:i,pos:{x:x,y:42.9}}})};
var R13={triedSwitch:false,coverOpen:false,diagOk:false,fuseIn:false,
 bulbOut:false,bulbIn:false,wireOn:false,fixed:false,tested:false,lit:false,closed:false,
 burntPos:{x:50,y:48.5},sparePos:{x:50,y:84},ringPos:{x:72.1,y:63.3},fusePos:{x:74,y:84}};
var R14={triedSwitch:false,coverOpen:false,diagOk:false,motorOut:false,battState:"small",
 fixed:false,tested:false,running:false,closed:false,
 motorPos:{x:77.7,y:47.8},smallPos:{x:18.4,y:51.3},bigPos:{x:72,y:84}};
var R15={triedKnob:false,tapped:false,coverOpen:false,diagOk:false,cleaned:false,tight:false,
 fixed:false,tested:false,playing:false,closed:false,
 clothPos:{x:34,y:84},screwPos:{x:66,y:84}};
var R16={triedSwitch:false,coverOpen:false,diagOk:false,fixed:false,tested:false,
 lit:false,closed:false,
 plugs:[{mode:"series",pos:{x:39.5,y:42.9}},{mode:"series",pos:{x:62.5,y:42.9}}]};

/* 設計階段共用設定：零件固定虛線位（board，拖放自動歸位，排線通道
   預先留好不壓零件／標籤）、端點、托盤槽位；狀態存在 R17–R19
   （parts 是否在托盤、wires 自己接的電線清單）。 */
var DES_CFG={
 17:{scene:"#benchNight17",title:"妹妹的夜燈",coverKind:"star",rated:1.5,panel:"light",
  refresh:function(){refreshDesign(17)},fixedCheck:function(){designFixedCheck(17)},
  pullBack:function(){pullBackToDeliver17()},
  parts:{
   battA:{kind:"battery",label:"電池",volt:1.5,board:{x:20,y:27}},
   battB:{kind:"battery",label:"電池",volt:1.5,board:{x:20,y:57}},
   lamp:{kind:"lamp",label:"夜燈",board:{x:54,y:25}},
   sw:{kind:"switch",label:"床邊開關",slotLabel:"開關",board:{x:79,y:57}}}},
 18:{scene:"#benchStall18",title:"阿國攤位雙燈",coverKind:"sign",coverText:"阿國攤位",rated:3,panel:"dark",
  refresh:function(){refreshDesign(18)},fixedCheck:function(){designFixedCheck(18)},
  pullBack:function(){pullBackToDeliver18()},
  parts:{
   batt:{kind:"battery",label:"電池",volt:3,board:{x:18,y:45}},
   lampA:{kind:"lamp",label:"左燈",board:{x:43,y:24}},
   lampB:{kind:"lamp",label:"右燈",board:{x:72,y:24}},
   swA:{kind:"switch",label:"左開關",board:{x:43,y:64}},
   swB:{kind:"switch",label:"右開關",board:{x:72,y:64}}}},
 19:{scene:"#benchShop19",title:"老吳招牌＋工作燈",coverKind:"sign",coverText:"老吳鞋店",rated:3,panel:"dark",
  refresh:function(){refreshDesign(19)},fixedCheck:function(){designFixedCheck(19)},
  pullBack:function(){pullBackToDeliver19()},
  parts:{
   batt:{kind:"battery",label:"大電池",volt:3,big:true,board:{x:17,y:46}},
   fuse:{kind:"fuse",label:"保險絲",board:{x:37,y:24}},
   lampA:{kind:"lamp",icon:44,text:"老吳鞋店",label:"招牌燈",board:{x:60,y:24}},
   lampB:{kind:"lamp",icon:42,label:"工作燈",board:{x:82,y:24}},
   sw:{kind:"switch",label:"櫃檯開關",short:"開關",board:{x:37,y:64}}}},
 20:{scene:"#benchTown20",title:"小鎮慶典燈",coverKind:"sign",coverText:"小鎮慶典",rated:3,panel:"dark",
  refresh:function(){refreshDesign(20)},fixedCheck:function(){designFixedCheck(20)},
  pullBack:function(){pullBackToDeliver20()},
  parts:{
   batt:{kind:"battery",label:"大電池",short:"電池",volt:3,big:true,board:{x:16,y:45}},
   fuse:{kind:"fuse",label:"保險絲",board:{x:36,y:24}},
   lampA:{kind:"lamp",label:"左燈",board:{x:58,y:24}},
   lampB:{kind:"lamp",label:"右燈",board:{x:82,y:24}},
   swA:{kind:"switch",label:"左開關",board:{x:44,y:64}},
   swB:{kind:"switch",label:"右開關",board:{x:72,y:64}}}}
};
function desTrayPos(day,key){
 var keys=Object.keys(DES_CFG[day].parts),i=keys.indexOf(key),n=keys.length;
 var step=n>=6?12.8:n>4?15.2:15.6;
 return{x:50+(i-(n-1)/2)*step,y:86.8};
}
function freshDesignParts(day){
 var o={};
 Object.keys(DES_CFG[day].parts).forEach(function(k){
  var t=desTrayPos(day,k);
  o[k]={pos:{x:t.x,y:t.y},trayPos:t,inTray:true,on:false};
 });
 return o;
}
function freshDesign(day){
 DES_CFG[day]._selTerm=null;DES_CFG[day]._selWire=null;DES_CFG[day]._trayOpen=false;
 return{diagOk:false,coverOpen:true,fixed:false,tested:false,closed:false,
  on:false,onA:false,onB:false,testA:false,testB:false,smoking:false,
  coverPos:{x:12.5,y:9},parts:freshDesignParts(day),wires:[]};
}
function designState(day){return day===17?R17:day===18?R18:day===20?R20:R19}
var R17=freshDesign(17),R18=freshDesign(18),R19=freshDesign(19),R20=freshDesign(20);
var NAMES={hero:"你",xiaoman:"小滿",granny:"陳奶奶",azhe:"阿哲",laowu:"老吳",aguo:"阿國",guest:"客人",letter:"爺爺的信"};
var ORDER={hero:0,xiaoman:1,granny:2,azhe:3,laowu:4,aguo:5,guest:6};
var bench=$("#bench");
var heroTypeTimer=null,thoughtTimer=null,currentSay=null;
function inBench(){return bench.classList.contains("show")&&!bench.classList.contains("leaving")}
/* 修理模式的唯一文字：底部一行內心小字，拖曳時變淡，說完自動消失 */
function think(text,opts){
 opts=opts||{};
 var t=$("#thoughtLine");t.textContent=text;
 t.classList.add("show");t.classList.remove("ghost");
 clearTimeout(thoughtTimer);
 if(!opts.stay)thoughtTimer=setTimeout(function(){t.classList.remove("show")},opts.ms||4200);
}
function hideThought(){clearTimeout(thoughtTimer);$("#thoughtLine").classList.remove("show","ghost")}
document.addEventListener("pointerdown",function(e){
 if(e.target.closest&&e.target.closest(".hit,#wireHandle"))$("#thoughtLine").classList.add("ghost");
},true);
["pointerup","pointercancel"].forEach(function(ev){
 document.addEventListener(ev,function(){$("#thoughtLine").classList.remove("ghost")},true);
});
function finishSay(){
 if(!currentSay)return;
 clearTimeout(heroTypeTimer);
 Object.keys(A).forEach(function(k){A[k].stopSpeak()});
 $("#dialogueText").textContent=currentSay.text;
 currentSay=null;
}
/* 對話只發生在櫃檯前，寫進底部文字帶；工作檯上誤呼叫也只會變成內心小字 */
function say(who,text){
 if(inBench()){think(text,{stay:true});return}
 lastSayText=text;fitDialogueText();
 var chip=$("#dialogueWho");
 chip.textContent=NAMES[who];chip.setAttribute("data-who",who);
 var actor=(who==="hero")?null:A[who];
 Object.keys(A).forEach(function(k){if(A[k]!==actor)A[k].stopSpeak()});
 $("#dialogueText").textContent="";
 clearTimeout(heroTypeTimer);
 currentSay={who:who,text:text};
 var mine=currentSay;
 if(who==="hero"){
  var i=0;
  (function typeNext(){
   if(currentSay!==mine)return;
   if(i>=text.length){currentSay=null;return}
   var ch=text[i];i++;
   $("#dialogueText").textContent=text.slice(0,i);
   heroTypeTimer=setTimeout(typeNext,"，。、…！？；：".indexOf(ch)>=0?240:72);
  })();
 }else if(actor){
  actor.speak(text,function(partial){$("#dialogueText").textContent=partial},
   function(){if(currentSay===mine)currentSay=null});
 }else{$("#dialogueText").textContent=text;currentSay=null}
 Object.keys(ORDER).forEach(function(k){
  if(k===who||k==="hero")return;var a=A[k];if(!a)return;
  if(who==="hero"){a.gazeTX=0;a.gazeTY=0.12} /* 看向櫃檯後的玩家 */
  else{a.gazeTX=(ORDER[who]<ORDER[k]?-0.85:0.85);a.gazeTY=-0.1}
  a.gazeAt=performance.now()+2600;
 });
 S.log.push({who:NAMES[who],me:who==="hero",text:text});
}
/* 文字帶固定高度由程式依視窗算：先定帶高預算，再把字級、行高、
   選項高縮進預算裡（最壞情況＝兩行台詞＋兩列選項），一屏看完不捲動。
   舞台只佔帶子以上，櫃檯與客人永遠不被蓋住。 */
var bandEl=$("#dialogueBand"),lastSayText="";
function syncBand(){frame.style.setProperty("--bandPx",bandEl.offsetHeight+"px")}
function checkBandFit(){
 if(frame.classList.contains("side"))return;
 requestAnimationFrame(function(){
  var dockEl=$("#dock"),br=bandEl.getBoundingClientRect(),bad=[];
  if(bandEl.scrollHeight>bandEl.clientHeight+1)bad.push("band-scroll");
  $$(".choice",dockEl).forEach(function(b){
   var r=b.getBoundingClientRect();
   if(r.bottom>br.bottom+1||r.top<br.top-1)bad.push("choice-cut");
   if(br.bottom-r.bottom<16)bad.push("choice-too-low"); /* 選項不貼底邊 */
   if(b.scrollHeight>b.clientHeight+1)bad.push("choice-text");
  });
  var t=$("#dialogueText"),lh=parseFloat(getComputedStyle(t).lineHeight)||25;
  if(t.scrollHeight>lh*2+2)bad.push("text-lines");
  if(bandEl.classList.contains("closing")){
   if(t.scrollWidth>t.clientWidth+1)bad.push("closing-text-overflow");
   $$(".choice",dockEl).forEach(function(b){
    if(b.scrollWidth>b.clientWidth+1)bad.push("closing-choice-overflow");
   });
  }
  bandEl.setAttribute("data-band-check",bad.length?("fail:"+bad.join(",")):"ok");
  if(bad.length&&window.console)console.error("文字帶一屏檢查失敗:",bad);
 });
}
/* 關店/結算單行自適應：canvas 量測實際文字寬（字體/粗細跟元素走），
   超出容器就等比縮字級，台詞與每個按鈕各自依自己容器寬算。 */
var __measureCtx=null;
function textWidthAt(text,el,fs){
 if(!__measureCtx)__measureCtx=document.createElement("canvas").getContext("2d");
 var cs=getComputedStyle(el);
 /* canvas 的 font 解析不吃 system-ui 等通用字體名（手機瀏覽器會整串
    拒絕、退回預設 10px，量出來的寬度偏小、字就不縮了）：先換成
    sans-serif，量完再檢查字級有沒有真的套上，沒套上就用全形字寬估。 */
 var fam=(cs.fontFamily||"sans-serif")
  .replace(/system-ui|ui-sans-serif|ui-serif|ui-monospace|ui-rounded/g,"sans-serif");
 __measureCtx.font=(cs.fontWeight||"400")+" "+fs+"px "+fam;
 var ls=parseFloat(cs.letterSpacing)||0;
 if(__measureCtx.font.indexOf(fs+"px")<0)
  return text.length*fs+ls*Math.max(0,text.length-1);
 return __measureCtx.measureText(text).width+ls*Math.max(0,text.length-1);
}
function fitOneLine(el,text,baseFs,availW){
 if(!el||!text||availW<40)return;
 var w=textWidthAt(text,el,baseFs),fs=baseFs;
 if(w>availW)fs=Math.max(10,baseFs*availW/w);
 el.style.fontSize=(Math.floor(fs*10)/10)+"px";
 /* DOM 實測兜底：canvas 量測在不同裝置/字體下可能低估，套上字級後
    直接看元素實際溢出多少，再等比縮到真的塞得下為止。 */
 for(var i=0;i<24&&fs>10;i++){
  var cw=el.clientWidth,sw=el.scrollWidth;
  if(!cw||sw<=cw+1)break;
  fs=Math.max(10,fs*cw/sw*0.99);
  el.style.fontSize=(Math.floor(fs*10)/10)+"px";
 }
}
function fitClosingText(){
 if(!bandEl.classList.contains("closing"))return;
 if(frame.classList.contains("side")){fitDialogueText();return}
 var el=$("#dialogueText");
 /* 打字機進行中畫面上只有半句，量測時先放完整句、量完還原，
    DOM 實測才量得到真正的寬度（同步執行，不會閃出整句）。 */
 var shown=el.textContent;
 if(lastSayText&&shown!==lastSayText)el.textContent=lastSayText;
 fitOneLine(el,lastSayText,
  parseFloat(frame.style.getPropertyValue("--dlgFs"))||17,
  (el.clientWidth||Math.max(240,frame.clientWidth-28))-2);
 if(el.textContent!==shown)el.textContent=shown;
 var choiceBase=parseFloat(frame.style.getPropertyValue("--choiceFs"))||15;
 $$(".choice",$("#dock")).forEach(function(b){
  var cs=getComputedStyle(b);
  var pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0)
   +(parseFloat(cs.borderLeftWidth)||0)+(parseFloat(cs.borderRightWidth)||0);
  fitOneLine(b,b.textContent,choiceBase,b.clientWidth-pad-4);
 });
 checkBandFit();
}
function setClosing(on){
 bandEl.classList.toggle("closing",!!on);
 if(!on)$$(".choice",$("#dock")).forEach(function(b){b.style.fontSize=""});
}
function fitDialogueText(){
 var el=$("#dialogueText");if(!el||!lastSayText)return;
 if(bandEl.classList.contains("closing")&&!frame.classList.contains("side")){fitClosingText();return}
 var base=parseFloat(frame.style.getPropertyValue("--dlgFs"))||17,fs=base;
 var w=el.clientWidth||Math.max(240,frame.clientWidth-28);
 while(fs>14&&Math.ceil(lastSayText.length/Math.max(8,Math.floor(w/fs)))>(frame.classList.contains("side")?4:2))fs-=.5;
 el.style.fontSize=fs+"px";
}
function fitBand(){
 var W=frame.clientWidth,H=frame.clientHeight;if(!W||!H)return;
 if(frame.classList.contains("side")){ /* 右側直欄：最多四個選項疊成一排，其餘給台詞 */
  var ph=frame.classList.contains("phone");
  frame.style.setProperty("--dlgLh",ph?"24px":"34px");frame.style.setProperty("--dlgFs",ph?"16.5px":"21px");
  frame.style.setProperty("--choiceH",(ph?clamp((H-160)/4-7,40,50):clamp(H*.084,52,62)).toFixed(1)+"px");
  frame.style.setProperty("--choiceFs",ph?"14.5px":"17.5px");
  fitDialogueText();syncBand();checkBandFit();return;
 }
 var wide=W>=760,rows=wide?1:2;
 /* 舞台：文字帶比例重算——帶子加高上移，台詞起點進畫面中下舒適區，
    選項離底邊至少 20px＋安全區，舞台自動縮小、櫃檯與客人不被蓋 */
 var bandH=wide?clamp(H*.27,184,220):H<720?clamp(H*.43,262,290):clamp(H*.38,252,296);
 bandH=Math.min(bandH,Math.max(176,H*.48)); /* 矮視窗帶子不吃掉大半畫面 */
 /* 安全區算進帶子總高：舞台＋文字帶＝視窗高，安全區大時舞台不被雙重壓縮 */
 var safePx=clamp((parseFloat(getComputedStyle(bandEl).paddingBottom)||20)-20,0,120);
 bandH=Math.max(150,bandH-safePx);
 frame.style.setProperty("--bandH",bandH.toFixed(1)+"px");
 /* 預算：上內距 12＋下內距 20＋說話者 22＋台詞兩行＋間距 7＋選項列 */
 var avail=bandH-32-22-7-(rows-1)*7;
 var dlgLh=clamp(avail*.14,22,28);
 var choiceH=clamp((avail-2*dlgLh)/rows,48,58);
 dlgLh=clamp((avail-rows*choiceH)/2,21,28);
 frame.style.setProperty("--dlgLh",dlgLh.toFixed(1)+"px");
 frame.style.setProperty("--dlgFs",clamp(dlgLh*.7,15,19).toFixed(1)+"px");
 frame.style.setProperty("--choiceH",choiceH.toFixed(1)+"px");
 frame.style.setProperty("--choiceFs",clamp(choiceH*.32,14,16).toFixed(1)+"px");
 fitDialogueText();syncBand();checkBandFit();
}
if(window.ResizeObserver)new ResizeObserver(syncBand).observe(bandEl);
window.addEventListener("resize",fitBand);
window.addEventListener("orientationchange",function(){setTimeout(fitBand,60)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitBand);
fitBand();

/* ===== 場景取景程式計算：櫃檯線對齊、客人站店外、比例自動檢查 =====
   場景圖 1792x1344；巷子開口 x500-1285/y55-985，櫃檯面 y1025。
   不論視窗形狀，都把櫃檯面取景到舞台 72% 高（版面上抬，給下方
   文字帶與選項留一屏空間）：縮放取 cover 與「櫃檯下緣剛好貼齊
   舞台底」兩者較大者，三層場景圖用同一組 --sceneX/Y/W/H 對齊，
   客人高度依櫃檯線推導，腳底在櫃檯後方，下半身由店內層遮擋。 */
var stageEl=$("#stage");
var GUEST_ROUTE={},guestT={xiaoman:0,granny:0,azhe:0,laowu:0,aguo:0,guest:0},guestAnim={};
/* 路線參數 t：0=側邊入口 0.5=進門停頓點 1=櫃檯前中央停點；只有 x 變，大小固定 */
function guestDx(who,t){
 var r=GUEST_ROUTE[who];if(!r)return 0;
 if(t<.5)return r.entryDx+(r.pauseDx-r.entryDx)*(t*2);
 return r.pauseDx+(r.stopDx-r.pauseDx)*((t-.5)*2);
}
function applyGuestTransforms(){
 if(window.__endingActive){if(window.__endingGathered)layoutEnding(true);return}
 ["xiaoman","granny","azhe","laowu","aguo","guest"].forEach(function(who){
  var wrap=$("#"+who+"Wrap");if(!wrap||!GUEST_ROUTE[who])return;
  var t=guestT[who];
  wrap.style.transform="translateX(calc(-50% + "+guestDx(who,t).toFixed(1)+"px))";
  wrap.style.opacity=t<=0?"0":"1";
 });
}
function animateGuest(who,to,dur,cb){
 cancelAnimationFrame(guestAnim[who]);
 var from=guestT[who],t0=performance.now();
 if(reduceMotion)dur=60;
 (function frame(now){
  var k=clamp((now-t0)/dur,0,1);
  var e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; /* easeInOut，起步停步都緩 */
  guestT[who]=from+(to-from)*e;
  applyGuestTransforms();
  if(k<1)guestAnim[who]=requestAnimationFrame(frame);
  else{guestT[who]=to;applyGuestTransforms();if(cb)cb()}
 })(t0);
}
/* 交件前斷言：客人必須在櫃檯前中央停點、在場可見（修收音機交件客人消失） */
function assertGuestAtCounter(who){
 cancelAnimationFrame(guestAnim[who]);
 guestT[who]=1;applyGuestTransforms();
 var wrap=$("#"+who+"Wrap"),mount=$("#"+who+"Mount"),sprite=$("#"+who+"Sprite");
 mount.style.opacity="1";sprite.style.opacity="0";
 sprite.classList.remove("play","once");
 wrap.setAttribute("data-at-counter","yes");
}
/* 店景原圖左右被壓扁，橫向要放大 1.28 倍，圓的東西才會圓。
   s＝高度縮放、sx＝橫向縮放；直放手機放不下整個窗框時，橫向少放大一點。 */
function sceneFit(W,H,low){
 var s=Math.max(W/(1792*1.28),H/1344,H*low/(1344-1025));
 return {s:s,sx:s*clamp(W/s*.95/785,1,1.28)};
}
function layoutStage(){
 var W=stageEl.clientWidth,H=stageEl.clientHeight;
 if(!W||!H)return;
 var side=frame.classList.contains("side");
 stageEl.style.setProperty("--fw",(W/100)+"px"); /* 櫃檯物件的寬度跟著舞台走 */
 var counterF=W/H>1.2?.78:.72;
 var fit=sceneFit(W,H,1-counterF),scale=fit.s,sx=fit.sx;
 var dw=1792*sx,dh=1344*scale;
 var ox=(W-dw)/2,oy=clamp(H*counterF-1025*scale,H-dh,0);
 var apL=ox+500*sx,apR=ox+1285*sx,apT=oy+55*scale,apB=oy+985*scale;
 var counterTop=oy+1025*scale,windowCx=ox+892*sx;
 /* 吊點至少離舞台頂 16px，完整鈴體（含繩頭）不被畫面邊緣裁切 */
 var chimeScale=frame.classList.contains("phone")?.54:clamp(H/560,.66,.94),chimeTop=Math.max(16,apT);
 var st=stageEl.style;
 st.setProperty("--sceneX",ox.toFixed(1)+"px");
 st.setProperty("--sceneY",oy.toFixed(1)+"px");
 st.setProperty("--sceneW",dw.toFixed(1)+"px");
 st.setProperty("--sceneH",dh.toFixed(1)+"px");
 st.setProperty("--extX",(windowCx-892*1.28*scale).toFixed(1)+"px");
 st.setProperty("--extW",(1792*1.28*scale).toFixed(1)+"px");
 st.setProperty("--windowCx",windowCx+"px");
 st.setProperty("--apL",apL.toFixed(1)+"px");st.setProperty("--apR",apR.toFixed(1)+"px");
 st.setProperty("--apT",Math.max(0,apT).toFixed(1)+"px");st.setProperty("--su",scale.toFixed(4)+"px");
 st.setProperty("--counterTop",counterTop+"px");
 st.setProperty("--chimeTop",chimeTop+"px");
 st.setProperty("--chimeScale",chimeScale.toFixed(3));
 st.setProperty("--apClip","polygon("+apL+"px "+apT+"px,"+apR+"px "+apT+"px,"+apR+"px "+apB+"px,"+apL+"px "+apB+"px)");
 st.setProperty("--interiorClip","polygon(evenodd,0 0,"+W+"px 0,"+W+"px "+H+"px,0 "+H+"px,"
  +apL+"px "+apT+"px,"+apL+"px "+apB+"px,"+apR+"px "+apB+"px,"+apR+"px "+apT+"px)");
 /* 客人橫移路線（固定大小、不縮放）：從畫面側邊走進，停櫃檯前中央。
    小滿從左、陳奶奶從右；櫃檯遮腰以下（遮擋身高 32%），全程同高。
    身高放大：取「開口高比例、畫面寬比例、舞台高比例、絕對上限、
    頭頂不撞風鈴牌」五者最小，手機上臉與上半身佔比拉高，
    大螢幕也不會大到失真。 */
 var apW=apR-apL;
 var headCap=Math.max(150,(counterTop-(chimeTop+158*chimeScale)-6)/.68);
 GUEST_ROUTE={};
 [["xiaoman","xm",.86,.60,.70,440,-1,892/900],
  ["granny","gr",.94,.56,.76,480,1,685/900],
  ["azhe","az",1.25,.52,.98,640,-1,435/900],
  ["laowu","lw",1.0,.62,.84,540,1,657/900],
  ["aguo","ag",.98,.60,.82,520,-1,648/900],
  ["guest","gu",1.02,.58,.86,540,1,643/900]].forEach(function(cfg){
  /* 阿哲重比例後頭頂有留白，頭高上限放寬，臉與上半身與其他客人同量級，
     耳朵仍在營業牌下方，不只露一顆頭 */
  var cap=cfg[0]==="azhe"?headCap*1.28:headCap;
  var h=Math.min((apB-apT)*cfg[2],W*cfg[3]/cfg[7],H*cfg[4],cfg[5],cap);
  var feet=counterTop+h*.32; /* 腳在櫃檯後方，chibi 腰以下被店內層遮住 */
  st.setProperty("--"+cfg[1]+"H",h+"px");
  st.setProperty("--"+cfg[1]+"Bottom",(H-feet)+"px");
  GUEST_ROUTE[cfg[0]]={side:cfg[6],h:h,feet:feet,counterTop:counterTop,
   entryDx:cfg[6]*(apW/2+h*cfg[7]*.62),pauseDx:cfg[6]*apW*.16,stopDx:0};
 });
 stageEl.setAttribute("data-counter-top",Math.round(counterTop));
 stageEl.setAttribute("data-route-check",
  (Math.abs(GUEST_ROUTE.xiaoman.stopDx)<1&&Math.abs(GUEST_ROUTE.granny.stopDx)<1
   &&Math.abs(GUEST_ROUTE.azhe.stopDx)<1&&Math.abs(GUEST_ROUTE.laowu.stopDx)<1
   &&Math.abs(GUEST_ROUTE.aguo.stopDx)<1
   &&Math.abs(GUEST_ROUTE.guest.stopDx)<1)?"ok":"fail");
 applyGuestTransforms();
}
function checkAspectRatios(){
 if(window.__endingActive)return;
 if(frame.classList.contains("to-bench")||frame.classList.contains("to-dialogue")
  ||frame.classList.contains("mode-bench")||S.transitioning)return;
 /* 自動檢查：sprite 方形幀與角色底圖顯示比例誤差 >1% 就標記報錯 */
 var bad=[];
 $$(".sprite").forEach(function(sp){
  if(sp.offsetHeight&&Math.abs(sp.offsetWidth/sp.offsetHeight-1)>.01)bad.push(sp.id);
 });
 $$(".charWrap .actor").forEach(function(ac){
  var parts=(ac.style.aspectRatio||"").split("/"),want=parseFloat(parts[0])/parseFloat(parts[1]);
  if(ac.offsetHeight&&want&&Math.abs((ac.offsetWidth/ac.offsetHeight)/want-1)>.01)bad.push(ac.getAttribute("aria-label"));
 });
 ["xiaoman","granny","azhe","laowu","aguo","guest"].forEach(function(who){
  if(guestT[who]!==1||!GUEST_ROUTE[who])return;
  var r=$("#"+who+"Wrap").getBoundingClientRect(),sr=stageEl.getBoundingClientRect();
  var cx=(r.left+r.width/2-sr.left)/(window.__k||1);
  var want=parseFloat(stageEl.style.getPropertyValue("--windowCx"));
  if(Math.abs(cx-want)>3)bad.push(who+"-stop-center");
  var occ=(r.bottom-sr.top-GUEST_ROUTE[who].counterTop*(window.__k||1))/r.height;
  if(occ<.27||occ>.37)bad.push(who+"-occlusion");
 });
 var bellR=$("#bellBtn").getBoundingClientRect(),bookR=$("#bookBtn").getBoundingClientRect();
 var bellBad=[];
 if(bellR.width<67||bellR.height<67)bellBad.push("touch");
 if(rectsOverlap(bellR,bookR))bellBad.push("book-overlap");
 if(bellR.top<bookR.bottom+4)bellBad.push("not-below-book");
 if(Math.abs((bellR.left+bellR.width/2)-(bookR.left+bookR.width/2))>26*(window.__k||1))bellBad.push("not-under-book");
 stageEl.setAttribute("data-bell-check",bellBad.length?("fail:"+bellBad.join(",")):"ok");
 if(bellBad.length)bad.push("bell-"+bellBad.join("-"));
 stageEl.setAttribute("data-aspect-check",bad.length?("fail:"+bad.join(",")):"ok");
 if(bad.length&&window.console)console.error("角色比例誤差 >1%:",bad);
}
var __layoutT=null;
function scheduleLayout(){layoutStage();
 clearTimeout(__layoutT);__layoutT=setTimeout(checkAspectRatios,700)}
if(window.ResizeObserver)new ResizeObserver(scheduleLayout).observe(stageEl);
window.addEventListener("resize",scheduleLayout);
scheduleLayout();
/* 點文字帶補完打字，不必等 */
$("#dialogueBand").addEventListener("click",function(e){
 if(!(e.target.closest&&e.target.closest("button")))finishSay();
});
/* 模式切換就是鏡頭移動：櫃檯對話推近工作檯，交件再拉回櫃檯 */
function transitionToBench(cb){
 if(S.transitioning)return;S.transitioning=true;
 finishSay();hideThought();clearChoices();
 frame.classList.add("to-bench");
 bench.classList.remove("leaving");bench.classList.add("show");
 setTimeout(function(){
  frame.classList.remove("to-bench");frame.classList.add("mode-bench");
  S.transitioning=false;if(cb)cb();
 },reduceMotion?80:880);
}
function transitionToDialogue(cb){
 if(S.transitioning)return;S.transitioning=true;
 hideThought();
 frame.classList.remove("mode-bench");frame.classList.add("to-dialogue");
 bench.classList.add("leaving");
 requestAnimationFrame(function(){requestAnimationFrame(function(){
  frame.classList.remove("to-dialogue");
 })});
 setTimeout(function(){
  bench.classList.remove("show","leaving","circuit-zoom","cam-anim");
  S.transitioning=false;if(cb)cb();
 },reduceMotion?80:760);
}
function setStep(t){$("#stepTag").textContent=t;if(REC)recTick();refreshTown();sceneByDay(t)}
/* 依天數換店景：招牌掛上、第 19 天多帶招牌、第 20 天慶典布置 */
function sceneByDay(step){
 var d=S.day;
 frame.classList.toggle("sign-up",d>13||(d===13&&/收工|打烊|睡/.test(step||"")&&!!S.done13));
 frame.classList.toggle("festday",d===20);
 $("#lampBtn").classList.toggle("prop19",d===19);
 $("#signBtn").classList.toggle("prop18",d===18);
 $("#shopSignBtn .shopSignText").textContent=d===20?"小鎮慶典":"修復小店";
}
/* 櫃檯上的燈飾共用一個位置：第 12 天彈珠台、第 16 天旋轉木馬，其他天是阿國的招牌 */
function setCounterProp(day){
 var p=day===12?[71,"彈珠台"]:day===16?[72,"旋轉木馬"]:[44,"夜市招牌"],b=$("#signBtn"),im=b.querySelector("img");
 im.removeAttribute("data-i");im.src=__I[p[0]];b.classList.toggle("prop12",day===12);b.classList.toggle("prop16",day===16);b.setAttribute("aria-label","拿起櫃檯上的"+p[1]+"放大檢查");
}
var dock=$("#dock");
function updateDockCount(){
 var n=dock.children.length;
 dock.setAttribute("data-count",n);bandEl.setAttribute("data-count",n);
 if(bandEl.classList.contains("closing"))requestAnimationFrame(fitClosingText);
 checkBandFit();
}
function clearChoices(){dock.innerHTML="";updateDockCount()}
function addChoice(label,fn,opts){opts=opts||{};
 if(inBench())return null; /* 工作檯上不放選項 */
 var b=document.createElement("button");b.type="button";
 b.className="choice"+(opts.primary?" primary":"")+(opts.done?" done":"");
 b.textContent=label;b.disabled=!!opts.disabled;
 b.addEventListener("click",function(){snd.pop();fn()});
 dock.appendChild(b);updateDockCount();return b;
}
function addClue(c){if(S.clues.indexOf(c)<0)S.clues.push(c)}


/* ---- 店面布置：星星幣換升級＋成就解鎖布置/貼皮/背景 ----
   星星幣來自每天結算的 +30（結算頁寫的那一筆）：已賺 = 完成天數×30。
   doneMax 只往上補、不降低（跟爺爺筆記解鎖同一條規矩）：跳關到第 N 天
   代表前面的日子已經過完，布置與錢包照那個進度算；正常玩則由完成
   旗標推。買過的升級與套上的布置留在 SHOP，跳關不重置，玩家自己
   在記事本「店面布置」頁選放上/收起。 */
/* 跳關只是預覽：不寫正式進度，也不算進星星幣與老師概念表 */
var PREVIEW=false;
var SHOP={doneMax:0,owned:{},applied:{},paid:{},stars20:0,msg:"",msgAt:""};
var DECOR_UPGRADES=[
 {id:"lights",name:"窗邊串燈",cost:80,old:60,desc:"沿著窗框上緣掛，晚上整間店暖起來"},
 {id:"runner",name:"織紋墊巾",cost:120,old:90,desc:"鋪在窗邊左側的小吊架上，流蘇垂下來"},
 {id:"plant",name:"窗邊吊盆",cost:160,old:150,desc:"掛在窗邊右側的掛鉤上，綠綠的垂下來"}];
var DECOR_ACHIEVEMENTS=[
 {id:"vase",name:"窗邊小花瓶",day:1,ach:"第一盞燈",desc:"成就「第一盞燈」· 擺在窗邊小吊架上"},
 {id:"skin",name:"深青金邊貼皮",day:13,ach:"招牌回家了",desc:"成就「招牌回家了」· 換上掛牌與標籤"},
 {id:"bg",name:"慶典星空巷",day:20,ach:"小鎮慶典",desc:"成就「小鎮慶典」· 換上窗外的巷子"}];
function shopDoneCount(){
 var n=0;
 for(var d=1;d<=20;d++)if(S["done"+(d===1?"":d)])n++;
 return n;
}
function syncShopProgress(){
 if(PREVIEW)return SHOP.doneMax;
 var n=shopDoneCount();
 if(S["done"+(S.day===1?"":S.day)])n=Math.max(n,S.day);
 if(n>SHOP.doneMax)SHOP.doneMax=n;
 return SHOP.doneMax;
}
function raiseShopProgress(days){
 if(PREVIEW)return;
 if(days>SHOP.doneMax)SHOP.doneMax=Math.min(20,days);
}
function shopEarned(){return syncShopProgress()*30}
function shopSpent(){
 /* 換到的當下付多少就記多少；調價以前換的，仍照舊價算 */
 return DECOR_UPGRADES.concat(TRACKS.filter(function(t){return t.cost}).map(function(t){return{id:"m_"+t.id,cost:t.cost}}))
  .reduce(function(sum,it){
   return sum+(SHOP.owned[it.id]?(SHOP.paid[it.id]||it.old||it.cost):0)},0);
}
function shopBalance(){return shopEarned()-shopSpent()}
function applyDecor(){
 syncShopProgress();
 refreshTown();
 ["lights","runner","plant","vase","skin","bg","awning","wframe","counter","flags"].forEach(function(id){
  frame.classList.toggle("decor-"+id,!!SHOP.applied[id]);
 });
 frame.setAttribute("data-decor-check",
  "done"+SHOP.doneMax+"-bal"+shopBalance()
  +"-own"+DECOR_UPGRADES.filter(function(it){return SHOP.owned[it.id]})
    .map(function(it){return it.id}).join(",")
  +"-on"+Object.keys(SHOP.applied).filter(function(id){return SHOP.applied[id]}).join(","));
}
function decorRow(it,btnLabel,btnOn,disabled){
 return '<div class="decorRow">'+(it.img?'<img class="decorSwatch sw-'+it.id+'" src="'+__I[it.img]+'" alt="">'
  :'<span class="decorSwatch '+it.id+'" aria-hidden="true"></span>')
  +'<div class="decorTxt"><b>'+it.name+'</b><span>'+it.desc+'</span></div>'
  +'<button type="button" class="decorBtn'+(btnOn?" on":"")+'" data-decor="'+it.id+'"'
  +(disabled?" disabled":"")+' aria-pressed="'+(btnOn?"true":"false")+'">'
  +btnLabel+"</button></div>";
}
function renderDecor(){
 applyDecor();
 var bal=shopBalance(),earned=shopEarned(),spent=shopSpent();
 var html='<div class="decorWallet"><b>星星幣 ★ '+bal+'</b>'
  +"<span>已賺 ★"+earned+" · 已花 ★"+spent+"（每天結算 +30）</span></div>"
  +'<p class="decorIntro">換好、放好，關上記事本就看得到店裡變了。</p>'
  +'<div class="decorHead">星星換升級</div>';
 DECOR_UPGRADES.forEach(function(it){
  if(SHOP.owned[it.id])
   html+=decorRow(it,SHOP.applied[it.id]?"使用中 · 收起":"放上店裡",
    !!SHOP.applied[it.id],false);
  else if(bal>=it.cost)
   html+=decorRow(it,"換 ★"+it.cost,false,false);
  else
   html+=decorRow(it,"還差 ★"+(it.cost-bal),false,true);
 });
 html+='<div class="decorHead">成就解鎖</div>';
 DECOR_ACHIEVEMENTS.forEach(function(it){
  var unlocked=SHOP.doneMax>=it.day;
  if(!unlocked)
   html+=decorRow(it,"完成第"+it.day+"天",false,true);
  else
   html+=decorRow(it,SHOP.applied[it.id]?"使用中 · 收起":"換上",
    !!SHOP.applied[it.id],false);
 });
 var ownedSkins=[["tape","櫻花膠帶"],["screw","星空螺絲起子"],["gold","金邊工具組"]]
  .filter(function(p){return HIDDEN.skins[p[0]]})
  .map(function(p){return p[1]+" ✓"});
 if(ownedSkins.length)
  html+='<p class="toolSkinLine">工具貼皮：'+ownedSkins.join(" · ")
   +"——修理時工具就換上這個樣子。</p>";
 html+='<p class="decorMsg" aria-live="polite">'+(SHOP.msgAt==="decor"?SHOP.msg:"")+"</p>";
 $("#decorBox").innerHTML=html;
}
function decorClick(e){
 var b=e.target.closest?e.target.closest("[data-decor]"):null;
 if(!b||b.disabled)return;
 var id=b.getAttribute("data-decor");
 var up=DECOR_UPGRADES.filter(function(it){return it.id===id})[0];
 if(up&&!SHOP.owned[id]){
  if(shopBalance()<up.cost){snd.bad();return}
  SHOP.owned[id]=true;SHOP.applied[id]=true;SHOP.paid[id]=up.cost;
  SHOP.msg="換好了：「"+up.name+"」已經放上店裡。";
  snd.good();
 }else{
  SHOP.applied[id]=!SHOP.applied[id];
  var it=up||DECOR_ACHIEVEMENTS.concat(TOWN_REWARDS).filter(function(x){return x.id===id})[0];
  SHOP.msg=SHOP.applied[id]
   ?"「"+it.name+"」放好了，關上記事本看看。"
   :"「"+it.name+"」收起來了，隨時可以再放上。";
  snd.pop();
 }
 SHOP.msgAt=TOWN_REWARDS.some(function(r){return r.id===id})?"town":"decor";
 renderDecor();renderTownPage();refitNotebook();
}
$("#decorBox").addEventListener("click",decorClick);
/* ---- 小鎮滿意度（0～100）----
   修好東西、多幫一點忙，小鎮就多信任這間店一點：每完成一天 +4（共 80）、
   打烊前小修理一次 +5（共 15）、慶典燈一顆星 +1（共 5）。到了門檻送店面新裝潢。 */
var TOWN_REWARDS=[
 {id:"awning",name:"條紋遮陽簾",at:25,img:73,desc:"滿意度 25 · 阿國送的，掛在窗子上緣"},
 {id:"wframe",name:"深青窗框",at:50,img:76,desc:"滿意度 50 · 老吳幫忙重新上漆"},
 {id:"counter",name:"胡桃木櫃檯",at:75,img:75,desc:"滿意度 75 · 鈴伯找來的老木料"},
 {id:"flags",name:"小鎮旗串",at:90,img:74,desc:"滿意度 90 · 大家一起掛在巷子裡"}];
var TOWN_SHOWN=-1,townTimer=0;
function hiddenCount(){return Math.min(3,Object.keys(HIDDEN.done).length)}
/* 預覽或試看版：照「正常玩到這一天」該有的分數顯示，不寫進正式進度 */
function townSim(){return PREVIEW||window.__TOWN_BY_DAY}
function townNow(){
 if(townSim()){
  var d=S.day,done=!!S["done"+(d===1?"":d)];
  return Math.min(100,(d-1+(done?1:0))*4+[3,7,14].filter(function(x){return x<d||(x===d&&HIDDEN.round[x])}).length*5
   +(d===20&&done?townScore20().stars:0));
 }
 return Math.min(100,syncShopProgress()*4+hiddenCount()*5+Math.min(5,SHOP.stars20||0));
}
function townMood(v){
 return v>=90?"整個小鎮都把這間店當自己的。":v>=75?"晚上的巷子，又有人慢慢走了。":
  v>=50?"街坊會互相介紹：壞了先別丟，拿去修。":v>=25?"有人開始繞路來看看了。":"巷子裡的人，還在門口張望。";
}
function townNew(){var v=townNow();return TOWN_REWARDS.some(function(r){return v>=r.at&&r.at>(SHOP.seen||0)&&SHOP.applied[r.id]===undefined})}
function townGot(r,v){return v>=r.at||SHOP.applied[r.id]!==undefined}
function refreshTown(){
 if(!SHOP||!HIDDEN)return;
 var b=$("#townTag"),v=townNow(),up=TOWN_SHOWN>=0&&v>TOWN_SHOWN?v-TOWN_SHOWN:0;
 b.querySelector("b").textContent=v;
 b.querySelector("i").textContent=up?"+"+up:townNew()?"新裝潢":"";
 b.setAttribute("aria-label","小鎮滿意度 "+v+" 分"+(townNew()?"，有新裝潢可以換":"")+"，打開記事本看");
 if(up){
  b.classList.add("up");clearTimeout(townTimer);
  townTimer=setTimeout(function(){b.classList.remove("up");b.querySelector("i").textContent=townNew()?"新裝潢":""},3200);
 }
 /* 跳關時分數會一次差很多，那不是賺到的，不跳提示 */
 if(up&&up<=9&&TOWN_DAY===S.day)townToast(up,v);
 TOWN_SHOWN=v;TOWN_DAY=S.day;
}
var TOWN_DAY=0;
/* 加分時在畫面上方跳出來，不用翻記事本也知道 */
function townToast(up,v){
 var t=$("#townToast"),r=TOWN_REWARDS.filter(function(x){return v>=x.at&&v-up<x.at})[0];
 t.innerHTML="<b>小鎮滿意度 +"+up+"</b><span>"+(v-up)+" → "+v+"</span>"+(r?"<em>送來新裝潢：「"+r.name+"」</em>":"");
 t.classList.remove("show");void t.offsetWidth;t.classList.add("show");
 clearTimeout(t._h);t._h=setTimeout(townToastOff,r?2800:1800);
}
function townToastOff(){var t=$("#townToast");clearTimeout(t._h);t.classList.remove("show")}
document.addEventListener("pointerdown",townToastOff,true);
document.addEventListener("keydown",function(e){if(e.key==="Escape")townToastOff()});
/* 看過「小鎮滿意度」那一頁，左上角的「新裝潢」就收起來 */
function townSeen(){var v=townNow(),m=SHOP.seen||0;TOWN_REWARDS.forEach(function(r){if(v>=r.at)m=Math.max(m,r.at)});if(m===(SHOP.seen||0))return;SHOP.seen=m;refreshTown()}
function renderTownPage(){
 var v=townNow();
 var html='<div class="decorWallet"><b>小鎮滿意度 '+v+'</b><span>'+townMood(v)+"</span></div>"
  +'<div class="townBar" role="img" aria-label="滿分 100，現在 '+v+'"><span style="width:'+v+'%"></span>'
  +TOWN_REWARDS.map(function(r){return '<i class="'+(v>=r.at?"on":"")+'" style="left:'+r.at+'%">'+r.at+"</i>"}).join("")+"</div>"
  +'<ul class="settleList satList"><li><span>每完成一天 +4</span><b>'+(townSim()?S.day-1+(S["done"+(S.day===1?"":S.day)]?1:0):SHOP.doneMax)+" / 20 天</b></li>"
  +"<li><span>打烊前的小修理 +5</span><b>"+hiddenCount()+" / 3 次</b></li>"
  +"<li><span>慶典燈每顆星 +1</span><b>"+(SHOP.stars20||0)+" / 5 星</b></li></ul>"
  +'<div class="decorHead">小鎮送的新裝潢</div>';
 TOWN_REWARDS.forEach(function(r){
  html+=townGot(r,v)?decorRow(r,SHOP.applied[r.id]?"使用中 · 收起":"換上",!!SHOP.applied[r.id],false)
   :decorRow(r,"還差 "+(r.at-v),false,true);
 });
 $("#townBox").innerHTML=html+'<p class="decorMsg" aria-live="polite">'+(SHOP.msgAt==="town"?SHOP.msg:"")+"</p>";
}
function renderMusicPage(){
 var bal=shopBalance();
 var html='<div class="decorWallet"><b>星星幣 ★ '+bal+'</b><span>配樂和店面布置共用同一個錢包</span></div>'
  +'<div class="musicSwitch"><span>配樂</span><button type="button" class="decorBtn'+(MUS.on?" on":"")
  +'" data-music="toggle" aria-pressed="'+MUS.on+'">'+(MUS.on?"開著":"關掉了")+"</button></div>"
  +(soundOn?"":'<p class="decorIntro">現在是全部靜音，按右上角的 ✕ 打開聲音。</p>');
 TRACKS.forEach(function(t){
  var own=trackOwned(t),cur=own&&MUS.track===t.id,lab,dis=false;
  if(cur){lab="播放中";dis=true}
  else if(own)lab="換這首";
  else if(t.day){lab="完成第"+t.day+"天";dis=true}
  else if(bal>=t.cost)lab="換 ★"+t.cost;
  else{lab="還差 ★"+(t.cost-bal);dis=true}
  html+='<div class="decorRow"><button type="button" class="decorSwatch tryBtn'+(MUS.preview===t.id?" on":"")
   +'" data-try="'+t.id+'" aria-label="試聽'+t.name+'">'+(MUS.preview===t.id?"■":"▶")+"</button>"
   +'<div class="decorTxt"><b>'+t.name+"</b><span>"+t.desc+"</span></div>"
   +'<button type="button" class="decorBtn'+(cur?" on":"")+'" data-track="'+t.id+'"'+(dis?" disabled":"")+">"+lab+"</button></div>";
 });
 $("#musicBox").innerHTML=html+'<p class="decorMsg" aria-live="polite">'+(SHOP.msgAt==="music"?SHOP.msg:"")+"</p>";
}
function shopMsg(at,t){SHOP.msgAt=at;SHOP.msg=t}
function refitNotebook(){
 if($("#notebookOverlay").classList.contains("show"))window.fitOnePage($("#nbCard"),$("#nbPage"));
}
function endPreviewTrack(){
 clearTimeout(MUS.prevT);if(!MUS.preview)return;
 MUS.preview="";musicSync();renderMusicPage();refitNotebook();
}
$("#musicBox").addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b||b.disabled)return;
 var id=b.dataset.try||b.dataset.track,t=trackOf(id);
 if(b.dataset.music){MUS.on=!MUS.on;MUS.preview="";shopMsg("music",MUS.on?"配樂打開了。":"配樂關掉了，音效還在。")}
 else if(b.dataset.try){
  clearTimeout(MUS.prevT);
  if(MUS.preview===id)MUS.preview="";
  else{
   if(!MUS.on)MUS.on=true;
   MUS.preview=id;shopMsg("music",soundOn?"試聽「"+t.name+"」二十秒。":"先打開右上角的聲音，才聽得到。");
   MUS.prevT=setTimeout(endPreviewTrack,20000);
  }
 }else{
  if(!trackOwned(t)){
   if(shopBalance()<t.cost){snd.bad();return}
   SHOP.owned["m_"+id]=true;SHOP.paid["m_"+id]=t.cost;snd.good();
  }else snd.pop();
  clearTimeout(MUS.prevT);MUS.preview="";MUS.track=id;MUS.on=true;
  shopMsg("music","店裡換成「"+t.name+"」了。");
 }
 musicSync();applyDecor();renderMusicPage();refitNotebook();
});
$("#townBox").addEventListener("click",function(e){decorClick(e)});
$("#townTag").addEventListener("click",function(){openNotebook("小鎮滿意度")});
window.__decorState=function(){
 syncShopProgress();
 return{doneMax:SHOP.doneMax,earned:shopEarned(),spent:shopSpent(),
  balance:shopBalance(),owned:Object.assign({},SHOP.owned),
  applied:Object.assign({},SHOP.applied)};
};
applyDecor();

/* ---- 打烊前的小修理：隱藏客人（不預告）＋特殊工具貼皮 ----
   主客人離開、正要打烊結算時，風鈴偶爾又響：熟悉的客人抱著小東西
   趕來，都是學過的原理、低難度、親手拖兩步。修好送精緻工具貼皮，
   只改外觀（櫻花膠帶／星空螺絲起子／金邊工具組），功能不變，
   之後修理時工具就換上新樣子。跳關不重置貼皮；跳過那天就不觸發。 */
/* done：老師紀錄用，重玩也保留；round：這一輪來過沒，重玩時歸零 */
var HIDDEN={done:{},round:{},active:null,skins:{tape:false,screw:false,gold:false}};
/* 臨時任務的工作檯：用和其他關卡同一套寫實素材，不再畫黑板簡圖 */
function hImg(n,x,y,w,h,extra){return '<image href="'+__I[n]+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(extra||"")+"/>"}
function hDefs(){
 return cDefs("hid")+'<defs><radialGradient id="hGlow"><stop offset="0" stop-color="#fff6cf" stop-opacity=".98"/>'
  +'<stop offset=".45" stop-color="#ffdc84" stop-opacity=".6"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>'
  +'<linearGradient id="hMat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9c48c"/><stop offset="1" stop-color="#c8965a"/></linearGradient>'
  +'<filter id="hSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="9" flood-color="#190c02" flood-opacity=".5"/></filter></defs>';
}
/* 木托盤：放拿下來的零件，和其他關的木墊同色 */
function hMat(cx,cy,w,label){
 return '<g transform="translate('+cx+" "+cy+')"><rect x="'+(-w/2)+'" y="-46" width="'+w+'" height="92" rx="22" fill="url(#hMat)" stroke="#8a5a2c" stroke-width="3" filter="url(#hSh)"/>'
  +'<rect x="'+(-w/2+9)+'" y="-37" width="'+(w-18)+'" height="74" rx="15" fill="rgba(96,56,20,.28)"/>'
  +'<text y="72" text-anchor="middle" font-size="21" font-weight="900" fill="#fff3d6" stroke="#43301f" stroke-width="5" paint-order="stroke">'+label+"</text></g>";
}
function hiddenNight(step,fixed){
 return hDefs()+'<g filter="url(#hSh)">'+hImg(79,2,31,520,450)+"</g>"
  +(fixed?'<ellipse cx="262" cy="150" rx="330" ry="270" fill="url(#hGlow)" style="mix-blend-mode:screen"/><path d="M73 253A189 208 0 0 1 451 253Z" fill="#ffe08a" opacity=".55" style="mix-blend-mode:multiply"/>':"")
  +hMat(644,384,214,"木墊");
}
function hiddenLamp(step,fixed,pos){
 var lug=step===0&&pos?{x:pos.x*7.6,y:pos.y*6.2}:{x:545,y:340};
 var in0=step>=1||fixed;
 return hDefs()+'<g filter="url(#hSh)">'+hImg(80,10,14,395,571)+"</g>"
  +(fixed?'<ellipse cx="112" cy="196" rx="215" ry="190" fill="url(#hGlow)" style="mix-blend-mode:screen"/>':"")
  /* 放大鏡：把底座的接線柱放大看 */
  +'<path d="M286 505L426 385M250 552L470 446" stroke="#f4d98a" stroke-width="4" stroke-dasharray="9 8"/>'
  +'<ellipse cx="248" cy="527" rx="62" ry="42" fill="none" stroke="#f4d98a" stroke-width="5"/>'
  +'<clipPath id="hLens"><circle cx="545" cy="300" r="164"/></clipPath>'
  +'<circle cx="545" cy="300" r="172" fill="#6b4526" filter="url(#hSh)"/><g clip-path="url(#hLens)">'+hImg(80,-95,-1088,1066,1542)
  +(in0?'<ellipse cx="545" cy="'+(fixed?338:344)+'" rx="50" ry="17" fill="none" stroke="#a85a28" stroke-width="17"/><ellipse cx="545" cy="'+(fixed?334:340)+'" rx="50" ry="17" fill="none" stroke="#e0935a" stroke-width="13"/>'
    +'<clipPath id="hPost"><rect x="516" y="200" width="58" height="'+(fixed?136:140)+'"/></clipPath><g clip-path="url(#hPost)">'+hImg(80,-95,-1088,1066,1542)+"</g>":"")
  +"</g>"
  +cWire(in0?"M592 "+(fixed?340:346)+"C640 366 652 430 620 490C580 556 470 560 366 540":"M"+(lug.x-48).toFixed(0)+" "+(lug.y+6).toFixed(0)+"C"+(lug.x-120).toFixed(0)+" "+(lug.y+40).toFixed(0)+" 470 600 366 540","red",13)
  +'<circle cx="545" cy="300" r="168" fill="none" stroke="#a97c2c" stroke-width="12"/><circle cx="545" cy="300" r="168" fill="none" stroke="#f4d98a" stroke-width="4"/>'
  +'<path d="M428 206A150 150 0 0 1 520 152" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>';
}
function hiddenString(step,fixed){
 return hDefs()+'<g filter="url(#hSh)">'+hImg(81,30,40,700,310)+"</g>"
  +[[103,229],[233,286],[380,309],[657,232]].concat(fixed?[[520,292]]:[]).map(function(p){
   return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="72" fill="url(#hGlow)" style="mix-blend-mode:screen"/>'}).join("")
  +hMat(198,496,250,"換下來的")+hMat(562,496,250,"備用燈泡")
  +(step===0?hImg(84,529,438,65.4,115):"")
  +(step>=1?'<g transform="translate(198 492) rotate(72)" style="filter:brightness(.34) sepia(.5)">'+hImg(84,-32,-55,64,110)+"</g>":"");
}
var HIDDEN_CFG={
 3:{who:"granny",walkDur:"1.8s",skin:"tape",rewardName:"櫻花膠帶",
  enterLine:"正要翻打烊牌，風鈴又響了——打烊前，還有人趕來。",
  askLine:"還沒打烊吧？我家走廊的小夜燈不亮了，孫女來住，晚上起來怕黑……",
  askQ:"它什麼時候開始不亮的？",
  answer:"孫女下午幫我換了新電池，換完就不亮了。電池是新的，應該沒問題吧？",
  clue:"打烊前的小修理：孫女換完新電池就不亮——先看方向，＋要朝接點。",
  benchLabel:"工作檯：檢查走廊小夜燈",
  fixedLine:"亮了。電池裝反了，翻過來就好。",
  deliverChoice:"把小夜燈推回去給陳奶奶",
  thanksLine:"亮了亮了！原來是孫女裝反了，我回去教她。這卷膠帶是我年輕時做手工留下的，粉粉的，包線正好，送你。",
  acceptLine:"櫻花膠帶收下了。下次包電線，就用它。",
  farewell:"那我先回家，今晚走廊有燈了。謝謝你還沒打烊！",
  doorLine:"風鈴輕輕響——陳奶奶抱著亮亮的小夜燈，走出店門。",
  concept:"電池方向",
  steps:[
   {part:"batt",home:{x:35.8,y:57.7,rot:-90},target:{x:84.7,y:61.6},
    hint:"電池躺在槽裡。拖出來，放到木墊上看看。",
    tapThink:"電池是新的，可是＋朝著彈簧那邊。",
    doneThink:"翻過來了，＋朝著接點。再拖回電池槽。",nextRot:90,
    aria:"電池，拖到木墊上翻面"},
   {part:"batt",home:{x:84.7,y:61.6,rot:90},target:{x:35.8,y:57.7},
    hint:"把電池拖回電池槽，＋朝接點。",
    tapThink:"方向對了，就差放回去。",
    doneThink:"亮了。",aria:"電池，拖回電池槽"}],
  scene:hiddenNight},
 7:{who:"laowu",walkDur:"1.7s",skin:"screw",rewardName:"星空螺絲起子",
  enterLine:"正要翻打烊牌，風鈴又響了——打烊前，還有人趕來。",
  askLine:"還沒打烊吧？我那盞工作燈又閃了，線頭好像鬆了，明天一早要用。",
  askQ:"閃的時候，碰它會好嗎？",
  answer:"碰一下亮一下。你上次修的那邊好好的，是另一頭的端子鬆了。",
  clue:"打烊前的小修理：碰一下亮一下——接點鬆了，套好再扭緊。",
  benchLabel:"工作檯：檢查老吳的工作燈",
  fixedLine:"不閃了。線耳套好、螺絲扭緊，接點就穩了。",
  deliverChoice:"把工作燈推回去給老吳",
  thanksLine:"穩了。這支螺絲起子跟了我三十年，星空柄的，我用不上了，送你——好好扭每一顆螺絲。",
  acceptLine:"星空螺絲起子收下了。之後扭螺絲，都用它。",
  farewell:"那我先回去，明天一早開工。謝謝你還沒打烊。",
  doorLine:"風鈴輕輕響——老吳抱著工作燈，走出店門。",
  concept:"接觸與端子",
  steps:[
   {part:"lug",home:{x:88,y:86,rot:0},target:{x:71.7,y:54.8},
    hint:"紅線的線耳垂在旁邊。拖它，套上金屬柱。",
    tapThink:"線耳沒套在柱子上，電過不去。",
    doneThink:"套上了。再拿螺絲起子，把螺絲扭緊。",
    aria:"電線線耳，拖到金屬柱上"},
   {part:"screw",home:{x:84,y:86,rot:0},target:{x:84.2,y:52.6},
    hint:"拖螺絲起子到螺絲上，扭緊它。",
    tapThink:"螺絲還鬆著，接點會閃。",
    doneThink:"扭緊了，燈穩了。",aria:"螺絲起子，拖到端子螺絲上扭緊"}],
  scene:hiddenLamp},
 14:{who:"aguo",walkDur:"1.55s",skin:"gold",rewardName:"金邊工具組",
  enterLine:"正要翻打烊牌，風鈴又響了——打烊前，還有人趕來。",
  askLine:"還沒打烊吧？我攤位的小燈串有一顆不亮，今晚還要擺攤，拜託拜託！",
  askQ:"其他顆還亮嗎？",
  answer:"其他都亮，就那一顆黑掉。備用燈泡我帶來了。",
  clue:"打烊前的小修理：一顆黑掉、其他還亮——並聯的燈，換掉燒掉的那顆就好。",
  benchLabel:"工作檯：檢查阿國的攤位小燈串",
  fixedLine:"全亮了。燒掉的那顆換掉，其他顆本來就沒事。",
  deliverChoice:"把小燈串推回去給阿國",
  thanksLine:"全亮了，今晚攤位又閃亮亮！這組金邊工具貼是夜市老師傅做的，貼上去整組亮晶晶，送你。",
  acceptLine:"金邊工具組收下了。膠帶和螺絲起子，都鑲上金邊了。",
  farewell:"那我趕回去擺攤啦，謝謝你還沒打烊！",
  doorLine:"風鈴輕輕響——阿國抱著亮亮的小燈串，走出店門。",
  concept:"並聯",
  steps:[
   {part:"burnt",home:{x:68.4,y:41.7,rot:0},target:{x:26,y:80},
    hint:"黑掉的那顆在燈串上。拖它下來，放到木墊上。",
    tapThink:"其他顆都亮著，只有它黑掉。",
    doneThink:"拿下來了。再把備用燈泡裝上空位。",
    aria:"燒掉的燈泡，拖到木墊上"},
   {part:"spare",home:{x:74,y:80,rot:0},target:{x:68.4,y:41.7},
    hint:"把備用燈泡拖到空著的燈座上。",
    tapThink:"燈座空著，等新燈泡。",
    doneThink:"全亮了。",aria:"備用燈泡，拖到空著的燈座上"}],
  scene:hiddenString}
};
function applyToolSkins(){
 [["#tapeRoll,#tape8",HIDDEN.skins.tape?83:56],["#screwTool,#screw10,#screw15",HIDDEN.skins.screw?82:57]].forEach(function(p){
  $$(p[0]).forEach(function(el){var im=el.tagName==="IMG"?el:el.querySelector("img");if(im){im.removeAttribute("data-i");im.src=__I[p[1]]}});
 });
 frame.classList.toggle("tool-skin-tape",!!HIDDEN.skins.tape);
 frame.classList.toggle("tool-skin-screw",!!HIDDEN.skins.screw);
 frame.classList.toggle("tool-skin-gold",!!HIDDEN.skins.gold);
 frame.setAttribute("data-tool-skins",
  Object.keys(HIDDEN.skins).filter(function(k){return HIDDEN.skins[k]}).join(",")||"none");
}
function hiddenPartHtml(part){
 if(part==="batt")return '<img src="'+__I[53]+'" alt="">';
 if(part==="screw")return '<img src="'+__I[HIDDEN.skins.screw?82:57]+'" alt="">';
 if(part==="burnt"||part==="spare")return '<img class="'+part+'" src="'+__I[84]+'" alt="">';
 return '<svg viewBox="-60 -60 120 120" aria-hidden="true"><defs><radialGradient id="hCop" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#f0b27a"/><stop offset=".45" stop-color="#d98a4a"/><stop offset=".8" stop-color="#a85a28"/><stop offset="1" stop-color="#7c3f18"/></radialGradient></defs>'
  +'<path fill="url(#hCop)" stroke="rgba(80,40,10,.7)" stroke-width="2" fill-rule="evenodd" d="M0-44a44 44 0 1 1 0 88a44 44 0 0 1 0-88M0-20a20 20 0 1 0 0 40a20 20 0 0 0 0-40"/><path d="M-30-20A36 36 0 0 1 4-36" fill="none" stroke="rgba(255,235,205,.8)" stroke-width="5" stroke-linecap="round"/></svg>';
}
function renderHiddenBench(withHint){
 var a=HIDDEN.active;if(!a)return;
 var cfg=a.cfg,st=cfg.steps[Math.min(a.step,cfg.steps.length-1)];
 var svg=cfg.scene(a.step,a.fixed,a.pos);
 if(svg!==a.svg){a.svg=svg;$("#hiddenSvg").innerHTML=svg} /* 拖電池、燈泡時背景不用重畫 */
 var part=$("#hiddenPart"),hit=$("#hiddenHit");
 part.className="part-"+(st.part==="burnt"||st.part==="spare"?"bulb":st.part);
 part.innerHTML=hiddenPartHtml(st.part);
 var bulb=st.part==="burnt"||st.part==="spare";
 if(bulb&&Math.abs(a.pos.x-68.4)<.2&&Math.abs(a.pos.y-41.7)<.2)part.classList.add("in");
 if(a.fixed)part.classList.add("on");
 
 part.style.left=a.pos.x+"%";part.style.top=a.pos.y+"%";
 part.style.transform="translate(-50%,-50%) rotate("+(a.rot||0)+"deg)";
 hit.style.left=a.pos.x+"%";hit.style.top=a.pos.y+"%";
 hit.setAttribute("aria-label",st.aria);
 hit.style.display=a.fixed?"none":"block";
 if(withHint)think(a.fixed?"亮了。":st.hint,{stay:true});
}
function enterHiddenBench(){
 var a=HIDDEN.active;if(!a||S.transitioning||inBench())return;
 hideNewBenches();
 $("#benchTorch").style.display="none";
 $("#benchRadio").classList.remove("show");
 $("#benchCar").classList.remove("show");
 $("#benchLamp").classList.remove("show");
 $("#flipTag").classList.remove("show");
 $("#benchHidden").classList.add("show");
 S.phase="hiddenBench";setStep("小修理");
 bench.setAttribute("aria-label",a.cfg.benchLabel);
 renderHiddenBench(false);
 transitionToBench(function(){renderHiddenBench(true)});
}
function renderHiddenChoices(){
 var a=HIDDEN.active;if(!a)return;
 clearChoices();
 if(!a.asked)addChoice(a.cfg.askQ,function(){
  a.asked=true;addClue(a.cfg.clue);say(a.cfg.who,a.cfg.answer);
  renderHiddenChoices();
 });
 addChoice("拿上工作檯看看",enterHiddenBench,{primary:true});
}
function startHiddenGuest(day,force){
 var cfg=HIDDEN_CFG[day];
 if(!cfg||HIDDEN.active||(HIDDEN.round[day]&&!force))return false;
 HIDDEN.active={day:day,cfg:cfg,step:0,asked:false,fixed:false,
  pos:{x:cfg.steps[0].home.x,y:cfg.steps[0].home.y},rot:cfg.steps[0].home.rot||0};
 S.phase="hidden"+day;setStep("打烊前");
 frame.classList.remove("night"); /* 還沒打烊，天色停在傍晚 */
 var sign=$("#shopSign");sign.textContent="營業中";
 sign.classList.add("open");sign.classList.remove("closed");
 snd.chime();ringChime();
 say("hero",cfg.enterLine);clearChoices();
 var who=cfg.who;
 guestT[who]=0;applyGuestTransforms();
 var img=$("#"+who+"SpriteImg");img.src=assetUrl("assets/"+who+"-walk-16f-v1.webp");
 spriteScale(who,"walk");
 var sprite=$("#"+who+"Sprite"),mount=$("#"+who+"Mount");
 sprite.style.setProperty("--dur",cfg.walkDur);
 mood(A[who],"worry");
 setTimeout(function(){
  if(!HIDDEN.active||HIDDEN.active.day!==day)return;
  spriteIn(sprite,mount);
  animateGuest(who,1,2400,function(){
   spriteOut(sprite,mount);mood(A[who],"worry");
   say(who,cfg.askLine);renderHiddenChoices();
  });
 },900);
 return true;
}
function hiddenStepDone(){
 var a=HIDDEN.active;if(!a||a.fixed)return;
 var cfg=a.cfg,st=cfg.steps[a.step];
 a.pos={x:st.target.x,y:st.target.y};
 if(st.nextRot!==undefined)a.rot=st.nextRot;
 renderHiddenBench(false);snd.pop();
 think(st.doneThink,{stay:true});
 if(a.step<cfg.steps.length-1){
  setTimeout(function(){
   if(!HIDDEN.active||HIDDEN.active!==a)return;
   a.step++;var nx=cfg.steps[a.step];
   a.pos={x:nx.home.x,y:nx.home.y};a.rot=nx.home.rot||0;
   renderHiddenBench(true);
  },650);
 }else{
  a.fixed=true;snd.good();renderHiddenBench(false);
  think(st.doneThink,{stay:true});
  setTimeout(function(){if(HIDDEN.active===a)pullBackHidden()},1150);
 }
}
function pullBackHidden(){
 var a=HIDDEN.active;if(!a)return;
 S.phase="hidden"+a.day;setStep("交件");
 transitionToDialogue(function(){
  assertGuestAtCounter(a.cfg.who);
  say("hero",a.cfg.fixedLine);clearChoices();
  addChoice(a.cfg.deliverChoice,deliverHidden,{primary:true});
 });
}
function deliverHidden(){
 var a=HIDDEN.active;if(!a||!a.fixed)return;
 var who=a.cfg.who;
 mood(A[who],"happy");
 var sprite=$("#"+who+"Sprite"),img=$("#"+who+"SpriteImg");
 img.src=assetUrl("assets/"+who+"-jump-16f-v1.webp");spriteScale(who,"jump");
 sprite.style.setProperty("--dur","1.28s");sprite.classList.add("once");
 spriteIn(sprite,$("#"+who+"Mount"));snd.good();
 say(who,a.cfg.thanksLine);clearChoices();
 addChoice("收下"+a.cfg.rewardName,acceptHiddenReward,{primary:true});
}
function acceptHiddenReward(){
 var a=HIDDEN.active;if(!a)return;
 var day=a.day,cfg=a.cfg;
 HIDDEN.skins[cfg.skin]=true;HIDDEN.done[day]=true;HIDDEN.round[day]=true;applyToolSkins();
 addClue("打烊前的小修理完成，拿到「"+cfg.rewardName+"」——之後修理，工具就換上新樣子。");
 say("hero",cfg.acceptLine);clearChoices();
 setTimeout(function(){
  if(!HIDDEN.active||HIDDEN.active.day!==day)return;
  HIDDEN.active=null;
  var who=cfg.who,sprite=$("#"+who+"Sprite"),img=$("#"+who+"SpriteImg");
  guestLeaves({who:who,wrap:$("#"+who+"Wrap"),sprite:sprite,img:img,
   mount:$("#"+who+"Mount"),item:null,
   walkSrc:assetUrl("assets/"+who+"-walk-16f-v1.webp"),walkDur:cfg.walkDur,
   jumpMs:500,pauseMs:900,doorMs:2200,outMs:2000,
   farewell:cfg.farewell,doorLine:cfg.doorLine,
   onGone:function(){closeShopEvening(day)}});
 },1100);
}
/* 隱藏工作檯拖曳：親手拖到位置才算，輕點只給觀察（鍵盤 Enter 等同拖到位） */
(function(){
 var hit=$("#hiddenHit"),dragH=null;
 function scenePos(e){
  var r=$("#benchHidden").getBoundingClientRect();
  return{x:clamp((e.clientX-r.left)/r.width*100,6,94),
         y:clamp((e.clientY-r.top)/r.height*100,8,92)};
 }
 hit.addEventListener("pointerdown",function(e){
  var a=HIDDEN.active;
  if(!a||a.fixed||S.transitioning||S.phase!=="hiddenBench")return;
  ac();e.preventDefault();
  dragH={sx:e.clientX,sy:e.clientY,moved:0};
  $("#hiddenPart").classList.add("dragging");
  try{hit.setPointerCapture(e.pointerId)}catch(err){}
 });
 hit.addEventListener("pointermove",function(e){
  var a=HIDDEN.active;
  if(!dragH||!a)return;
  dragH.moved=Math.max(dragH.moved,
   Math.abs(e.clientX-dragH.sx)+Math.abs(e.clientY-dragH.sy));
  a.pos=scenePos(e);renderHiddenBench(false);
 });
 function endH(e){
  var a=HIDDEN.active;
  if(!dragH||!a)return;
  var moved=dragH.moved;dragH=null;
  $("#hiddenPart").classList.remove("dragging");
  var st=a.cfg.steps[a.step];
  if(moved<8){a.pos={x:st.home.x,y:st.home.y};a.rot=st.home.rot||0;
   renderHiddenBench(false);think(st.tapThink,{stay:true});return}
  if(Math.abs(a.pos.x-st.target.x)<17&&Math.abs(a.pos.y-st.target.y)<19){
   hiddenStepDone();
  }else{
   a.pos={x:st.home.x,y:st.home.y};a.rot=st.home.rot||0;
   renderHiddenBench(false);snd.pop();
   think(st.hint,{stay:true});
  }
 }
 hit.addEventListener("pointerup",endH);
 hit.addEventListener("pointercancel",endH);
 hit.addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  var a=HIDDEN.active;
  if(!a||a.fixed||S.phase!=="hiddenBench")return;
  e.preventDefault();hiddenStepDone();
 });
})();
applyToolSkins();
window.__hiddenState=function(){
 return{done:Object.assign({},HIDDEN.done),skins:Object.assign({},HIDDEN.skins),
  active:HIDDEN.active?{day:HIDDEN.active.day,step:HIDDEN.active.step,
   fixed:HIDDEN.active.fixed,phase:S.phase}:null,
  triggerDays:Object.keys(HIDDEN_CFG).map(Number)};
};
window.__startHidden=function(day){return startHiddenGuest(day,true)};

/* ---- 老師概念表：依概念記錄，不只看關卡 ----
   狀態由完成天數推（跳關進度同店面布置規矩，只往上補）：全部完成
   「已練習」、完成一部分「練習中」、還沒到「還沒遇到」。不打零分，
   沒做完就是還沒遇到，之後補做狀態自己往前。老師可複製或下載紀錄。 */
var CONCEPTS=[
 {name:"通路",days:[1,11]},
 {name:"斷路",days:[1,8]},
 {name:"短路",days:[3]},
 {name:"電池方向",days:[2,5],hidden:3},
 {name:"串聯",days:[5,16,17]},
 {name:"並聯",days:[6,12,16,18],hidden:14},
 {name:"保險絲",days:[7,12,13,19]},
 {name:"開關控制",days:[11,18]},
 {name:"接觸與端子",days:[4,10,15],hidden:7},
 {name:"電流",days:[14]},
 {name:"電阻",days:[15]},
 {name:"分壓",days:[16]},
 {name:"自己設計",days:[17,18,19,20]}];
var TEACHER_ID={cls:"",msg:""}; /* 只記班級座號，不收姓名 */
function conceptStatus(c){
 syncShopProgress();
 var done=c.days.filter(function(d){
  return(!PREVIEW&&S["done"+(d===1?"":d)])||d<=SHOP.doneMax}).length;
 if(done>=c.days.length)return{label:"已練習",cls:"done",done:done};
 if(done>0)return{label:"練習中",cls:"mid",done:done};
 return{label:"還沒遇到",cls:"",done:0};
}
function renderTeacher(){
 var html='<p class="teacherIntro">老師看這頁：每個概念練到哪裡，一眼看完。'
  +'狀態會自己往前，不打零分。</p>'
  +'<div class="teacherId">'
  +'<label>班級座號<input id="teacherCls" type="text" maxlength="16" '
  +'placeholder="例：三年二班 12 號" value="'+TEACHER_ID.cls.replace(/"/g,"&quot;")+'"></label>'
  +'</div>'
  +'<div class="conceptGrid">';
 CONCEPTS.forEach(function(c){
  var st=conceptStatus(c);
  html+='<div class="conceptRow"><div class="conceptTxt"><b>'+c.name+'</b>'
   +"<small>第"+c.days.join("、")+"天"
   +(c.hidden&&HIDDEN.done[c.hidden]?" · ★打烊前小修理":"")+"</small></div>"
   +'<span class="conceptPill '+st.cls+'">'+st.label+"</span></div>";
 });
 html+='</div><div class="teacherBtns">'
  +'<button type="button" class="choice primary" id="teacherCopy">複製學習紀錄</button>'
  +'<button type="button" class="choice" id="teacherDownload">下載文字檔</button></div>'
  +'<p class="teacherMsg" aria-live="polite">'+TEACHER_ID.msg+"</p>";
 $("#teacherBox").innerHTML=html;
}
function teacherText(){
 syncShopProgress();
 var lines=["【玩具修復師・學習紀錄】",
  "班級座號："+(TEACHER_ID.cls||"（未填）"),
  "完成進度：第 "+SHOP.doneMax+" / 20 天"];
 if(Object.keys(HIDDEN.done).length)
  lines.push("打烊前小修理："+Object.keys(HIDDEN.done).length+" 次"
   +"（工具貼皮："+["tape","screw","gold"].filter(function(k){
      return HIDDEN.skins[k]}).map(function(k){
      return{tape:"櫻花膠帶",screw:"星空螺絲起子",gold:"金邊工具組"}[k]}).join("、")+"）");
 var sm=recSummary(),sc=recScore(sm.days);
 lines.push("小鎮滿意度："+townNow()+" / 100");
 if(sm.days.length)lines.push("評分："+sc.total+"（完成修理 "+sc.s1+"、判斷原因 "+sc.s2+"、蒐集線索 "+sc.s3+"）");
 lines.push("概念紀錄：");
 CONCEPTS.forEach(function(c){
  var st=conceptStatus(c);
  lines.push("・"+c.name+"："+st.label+"（第"+c.days.join("、")+"天"
   +(c.hidden&&HIDDEN.done[c.hidden]?"，★打烊前小修理":"")+"）");
 });
 return lines.join("\n");
}
$("#teacherBox").addEventListener("input",function(e){
 if(e.target.id==="teacherCls")TEACHER_ID.cls=e.target.value;
});
$("#teacherBox").addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("button"):null;
 if(!b)return;
 if(b.id==="teacherCopy"){
  var text=teacherText(),done=function(){
   TEACHER_ID.msg="複製好了，貼給老師就可以。";snd.good();renderTeacher();
   if($("#notebookOverlay").classList.contains("show"))
    window.fitOnePage($("#nbCard"),$("#nbPage"));
  };
  if(navigator.clipboard&&navigator.clipboard.writeText)
   navigator.clipboard.writeText(text).then(done,function(){
    TEACHER_ID.msg="複製被擋住了，改用下載文字檔。";renderTeacher()});
  else{
   var ta=document.createElement("textarea");ta.value=text;
   ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);
   ta.select();
   try{document.execCommand("copy");done()}
   catch(err){TEACHER_ID.msg="複製被擋住了，改用下載文字檔。";renderTeacher()}
   ta.remove();
  }
 }
 if(b.id==="teacherDownload"){
  var blob=new Blob([teacherText()],{type:"text/plain;charset=utf-8"});
  var url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="玩具修復師-學習紀錄.txt";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(url)},4000);
  TEACHER_ID.msg="下載好了，把文字檔交給老師。";snd.good();renderTeacher();
  if($("#notebookOverlay").classList.contains("show"))
   window.fitOnePage($("#nbCard"),$("#nbPage"));
 }
});
window.__teacherState=function(){
 return{concepts:CONCEPTS.map(function(c){
  return{name:c.name,status:conceptStatus(c).label}}),
  text:teacherText()};
};

/* ---- 記事本：一頁一畫面，內容拆頁翻看，不上下滑 ---- */
var nbPages=[],nbCur=0,nbFlipping=false;
function buildNotebookPages(){
 $("#clueList").innerHTML=S.clues.map(function(c){return "<li>"+c+"</li>"}).join("");
 $("#clueEmpty").style.display=S.clues.length?"none":"block";
 nbPages=[];
 renderDiag();
 if(S.day===1&&R.headOpen&&!R.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===2&&R2.coverOpen&&!R2.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===3&&R3.shellOpen&&!R3.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===4&&R4.shellOpen&&!R4.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===5&&R5.capOpen&&!R5.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===6&&R6.coverOpen&&!R6.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===7&&R7.coverOpen&&!R7.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===8&&R8.coverOpen&&!R8.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===9&&R9.coverOpen&&!R9.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===10&&R10.coverOpen&&!R10.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===11&&R11.coverOpen&&!R11.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===12&&R12.coverOpen&&!R12.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===13&&R13.coverOpen&&!R13.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===14&&R14.coverOpen&&!R14.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===15&&R15.coverOpen&&!R15.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===16&&R16.coverOpen&&!R16.diagOk)nbPages.push({sub:"診斷 · 蓋章",node:$("#diagBox")});
 else if(S.day===17&&!R17.diagOk)nbPages.push({sub:"需求 · 蓋章",node:$("#diagBox")});
 else if(S.day===18&&!R18.diagOk)nbPages.push({sub:"需求 · 蓋章",node:$("#diagBox")});
 else if(S.day===19&&!R19.diagOk)nbPages.push({sub:"需求 · 蓋章",node:$("#diagBox")});
 else if(S.day===20&&!R20.diagOk)nbPages.push({sub:"需求 · 蓋章",node:$("#diagBox")});
 else if(S.day===20&&S.done20){renderTown20();nbPages.push({sub:"第二十天結算 · 慶典燈評分",node:$("#settleBox20")})}
 else if(S.day===19&&S.done19)nbPages.push({sub:"第十九天結算",node:$("#settleBox19")});
 else if(S.day===18&&S.done18)nbPages.push({sub:"第十八天結算",node:$("#settleBox18")});
 else if(S.day===17&&S.done17)nbPages.push({sub:"第十七天結算",node:$("#settleBox17")});
 else if(S.day===16&&S.done16)nbPages.push({sub:"第十六天結算",node:$("#settleBox16")});
 else if(S.day===15&&S.done15)nbPages.push({sub:"第十五天結算",node:$("#settleBox15")});
 else if(S.day===14&&S.done14)nbPages.push({sub:"第十四天結算",node:$("#settleBox14")});
 else if(S.day===13&&S.done13)nbPages.push({sub:"第十三天結算",node:$("#settleBox13")});
 else if(S.day===12&&S.done12)nbPages.push({sub:"第十二天結算",node:$("#settleBox12")});
 else if(S.day===11&&S.done11)nbPages.push({sub:"第十一天結算",node:$("#settleBox11")});
 else if(S.day===10&&S.done10)nbPages.push({sub:"第十天結算",node:$("#settleBox10")});
 else if(S.day===9&&S.done9)nbPages.push({sub:"第九天結算",node:$("#settleBox9")});
 else if(S.day===8&&S.done8)nbPages.push({sub:"第八天結算",node:$("#settleBox8")});
 else if(S.day===7&&S.done7)nbPages.push({sub:"第七天結算",node:$("#settleBox7")});
 else if(S.day===6&&S.done6)nbPages.push({sub:"第六天結算",node:$("#settleBox6")});
 else if(S.day===5&&S.done5)nbPages.push({sub:"第五天結算",node:$("#settleBox5")});
 else if(S.day===4&&S.done4)nbPages.push({sub:"第四天結算",node:$("#settleBox4")});
 else if(S.day===3&&S.done3)nbPages.push({sub:"第三天結算",node:$("#settleBox3")});
 else if(S.day===2&&S.done2)nbPages.push({sub:"第二天結算",node:$("#settleBox2")});
 else if(S.day===1&&S.done)nbPages.push({sub:"第一天結算",node:$("#settleBox")});
 if(S.day===20&&S.done20&&S.endingSeen){
  nbPages.push({sub:"大家的感謝",node:$("#thanksBox1")});
  nbPages.push({sub:"慶典合照",node:$("#photoBox")});
 }
 SHOP.msg="";
 renderTownPage();nbPages.push({sub:"小鎮滿意度",node:$("#townBox")});
 renderDecor();nbPages.push({sub:"店面布置",node:$("#decorBox")});
 renderMusicPage();nbPages.push({sub:"配樂",node:$("#musicBox")});
 renderTeacher();
 nbPages.push({sub:"老師概念表",node:$("#teacherBox")});
 renderRubric();nbPages.push({sub:"評分標準",node:$("#rubricBox")});
 nbPages.push({sub:"線索",node:$("#clueBox")});
 /* 對話紀錄依「實測高度」拆頁：先量每條實際多高，再貪婪打包，
    一頁剛好放得下幾條就放幾條，不猜、不溢出、不留大片空白 */
 var card=$("#nbCard"),chunks=[];
 card.style.setProperty("--density","1");card.style.setProperty("--fs","1");
 if(S.log.length&&card.clientHeight>240){
  var probe=document.createElement("ul");
  probe.className="logList";
  probe.style.cssText="position:absolute;visibility:hidden;left:0;top:0;pointer-events:none;width:"
   +Math.max(200,card.clientWidth-72)+"px";
  card.appendChild(probe);
  var heights=S.log.map(function(e){
   probe.innerHTML='<li><span class="whoTag'+(e.me?" me":"")+'">'+e.who+"</span>"+e.text+"</li>";
   return probe.firstChild.offsetHeight;
  });
  card.removeChild(probe);
  /* 可用高 = 卡高 - 上下內距 - 頁首（kicker/標題/小標） */
  var avail=card.clientHeight-88-118;
  var cur=[],used=0;
  S.log.forEach(function(e,i){
   if(cur.length&&used+heights[i]>avail){chunks.push(cur);cur=[];used=0}
   cur.push(e);used+=heights[i];
  });
  if(cur.length)chunks.push(cur);
 }else{
  var per=4;
  for(var i=0;i<S.log.length;i+=per)chunks.push(S.log.slice(i,i+per));
 }
 if(!chunks.length)chunks=[[]];
 chunks.forEach(function(chunk,ci){
  nbPages.push({
   sub:"對話紀錄"+(chunks.length>1?" "+(ci+1)+" / "+chunks.length:""),
   html:'<ul class="logList">'+(chunk.map(function(e){
    return '<li><span class="whoTag'+(e.me?" me":"")+'">'+e.who+"</span>"+e.text+"</li>";
   }).join("")||'<li class="emptyNote">還沒有對話。</li>')+"</ul>"
  });
 });
 if(nbCur>=nbPages.length)nbCur=nbPages.length-1;
}
function renderNotebook(){
 var p=nbPages[nbCur],page=$("#nbPage"),stash=$("#nbStash");
 if(p&&p.sub==="小鎮滿意度")townSeen();
 $$(".nb-node",page).forEach(function(n){n.classList.remove("nb-node");stash.appendChild(n)});
 page.innerHTML='<div class="nb-head"><div class="nb-kicker">今日紀錄</div>'
  +'<h2>記事本</h2><span class="nb-sub">'+p.sub+'</span></div><div class="nb-body"></div>';
 var body=page.querySelector(".nb-body");
 if(p.node){p.node.classList.add("nb-node");body.appendChild(p.node)}
 else body.innerHTML=p.html;
 $("#nbPageno").textContent="p."+(nbCur+1)+" / "+nbPages.length;
 $("#nbPrev").disabled=nbCur===0;
 $("#nbNext").disabled=nbCur===nbPages.length-1;
 $("#nbDots").innerHTML=nbPages.map(function(pg,i){
  return '<button data-nb-goto="'+i+'" class="'+(i===nbCur?"on":"")
   +'" aria-label="記事本第 '+(i+1)+' 頁：'+pg.sub+'"><i></i></button>';
 }).join("");
 window.fitOnePage($("#nbCard"),page);
}
function gotoNotebook(n){
 n=Math.max(0,Math.min(nbPages.length-1,n));
 if(n===nbCur||nbFlipping)return;
 var dir=n>nbCur?1:-1,card=$("#nbCard");
 if(reduceMotion){nbCur=n;renderNotebook();return}
 nbFlipping=true;
 card.className="card nb-card "+(dir>0?"flip-out-next":"flip-out-prev");
 setTimeout(function(){
  nbCur=n;renderNotebook();
  card.className="card nb-card "+(dir>0?"flip-in-next":"flip-in-prev");
  setTimeout(function(){card.className="card nb-card";nbFlipping=false},360);
 },290);
}
$("#nbPrev").addEventListener("click",function(){gotoNotebook(nbCur-1)});
$("#nbNext").addEventListener("click",function(){gotoNotebook(nbCur+1)});
$("#nbDots").addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("[data-nb-goto]"):null;
 if(b)gotoNotebook(parseInt(b.getAttribute("data-nb-goto"),10));
});
/* 記事本也支援滑動翻頁；滑動後緊跟的 click 不算點按（避免誤蓋章） */
var nbSwipe=null,nbSwipeFlippedAt=0;
$("#nbCard").addEventListener("pointerdown",function(e){
 nbSwipe={x:e.clientX,y:e.clientY};
});
$("#nbCard").addEventListener("pointerup",function(e){
 if(!nbSwipe)return;
 var dx=e.clientX-nbSwipe.x,dy=e.clientY-nbSwipe.y;nbSwipe=null;
 if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.4){
  nbSwipeFlippedAt=Date.now();gotoNotebook(nbCur+(dx<0?1:-1));
 }
});
$("#nbCard").addEventListener("pointercancel",function(){nbSwipe=null});
$("#nbCard").addEventListener("click",function(e){
 if(Date.now()-nbSwipeFlippedAt<350){e.stopPropagation();e.preventDefault()}
},true);
document.addEventListener("keydown",function(e){
 if(!$("#notebookOverlay").classList.contains("show"))return;
 if(e.target&&(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA"))return;
 if(e.key==="ArrowRight")gotoNotebook(nbCur+1);
 else if(e.key==="ArrowLeft")gotoNotebook(nbCur-1);
});
/* 旋轉／縮放視窗時重新拆頁＋縮放，維持一頁一畫面 */
var nbResizeT=null;
window.addEventListener("resize",function(){
 if(!$("#notebookOverlay").classList.contains("show"))return;
 clearTimeout(nbResizeT);
 nbResizeT=setTimeout(function(){buildNotebookPages();renderNotebook()},90);
});
var DIAG={
 1:{seen:"看到的：紅線垂著，沒有接上金屬柱。症狀也都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["battery","電池<br>沒電"],["wire","電線<br>鬆脫"],["bulb","燈泡<br>燒壞"]],
    right:"wire",
    wrong:{battery:"電池是全新的，摔之前也正常——再想想線索。",
           bulb:"燈泡還沒驗證過，但喀喀聲和垂著的線更可疑。"}},
 2:{seen:"嗯……好像哪裡怪怪的。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["reversed","電池<br>裝反"],["battery","電池<br>沒電"],["wire","電線<br>鬆脫"]],
    right:"reversed",
    wrong:{battery:"電池是剛買的新的——再想想。",
           wire:"搖起來沒有鬆動聲——再想想。"}},
 3:{seen:"嗯……有股焦味。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["short","短路"],["battery","電池<br>沒電"],["motor","馬達<br>壞了"]],
    right:"short",
    wrong:{battery:"電池還熱熱的——再想想。",
           motor:"冒煙前輪子還衝了一下——再想想。"}},
 4:{seen:"嗯……線垂著。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["switch","開關<br>接線"],["bulb","燈泡<br>燒了"],["power","沒電"]],
    right:"switch",
    wrong:{bulb:"燈泡是剛換的新品——再想想。",
           power:"插頭那邊老吳量過，有電——再想想。"}},
 5:{seen:"嗯……一顆亮黃、一顆灰灰的。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["series","新舊電池<br>混用"],["battery","電池<br>全沒電"],["bulb","燈泡<br>燒壞"]],
    right:"series",
    wrong:{battery:"一顆是剛換的新的，燈還暗暗亮——再想想。",
           bulb:"燈還亮著，只是暗——再想想。"}},
 6:{seen:"嗯……兩房連在同一條路上。症狀都問過了——你判斷要怎麼改？蓋下去。",
    opts:[["parallel","改成<br>並聯"],["bulb","燈泡<br>壞了"],["battery","電池<br>沒電"]],
    right:"parallel",
    wrong:{bulb:"兩盞都亮得起來——再想想。",
           battery:"電池還有力，兩盞都亮——再想想。"}},
 7:{seen:"嗯……保險絲黑了。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["current","電流<br>太大"],["bulb","燈泡<br>全壞"],["power","沒電"]],
    right:"current",
    wrong:{bulb:"加燈之前都好好的——再想想。",
           power:"跳電之前燈亮過，線還發熱——再想想。"}},
 8:{seen:"嗯……線看起來好好的，外皮沒破。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["contact","接觸<br>不良"],["battery","電池<br>沒電"],["speaker","喇叭<br>壞了"]],
    right:"contact",
    wrong:{battery:"電池剛換、方向也照教的裝——再想想。",
           speaker:"拍一下聲音就回來——再想想。"}},
 9:{seen:"嗯……燈泡裡面黑黑的。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["bulb","燈泡<br>燒了"],["battery","電池<br>沒電"],["wire","電線<br>鬆脫"]],
    right:"bulb",
    wrong:{battery:"馬達還會跑，電是有的——再想想。",
           wire:"線都接著，燈泡裡面黑了——再想想。"}},
 10:{seen:"嗯……不只一處怪怪的。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["composite","兩處<br>都壞"],["battery","電池<br>沒電"],["switch","開關<br>壞了"]],
    right:"composite",
    wrong:{battery:"電池是沒電了，可是開關那邊也垂著——再想想。",
           switch:"開關線是鬆了，可是電池也沒力了——再想想。"}},
 11:{seen:"嗯……兩條線垂著，沒接上床邊開關。症狀都問過了——你判斷要怎麼接？蓋下去。",
    opts:[["double","雙控<br>接法"],["parallel","並聯<br>分房"],["battery","電池<br>沒電"]],
    right:"double",
    wrong:{parallel:"並聯是兩盞燈各走各的路；這是一盞燈兩個開關——再想想。",
           battery:"電池有力，線垂著才是問題——再想想。"}},
 12:{seen:"嗯……六串全擠在一排，保險絲座空著。症狀都問過了——你判斷要怎麼設計？蓋下去。",
    opts:[["design","分兩路<br>加保險絲"],["fuseonly","只裝<br>保險絲"],["bulb","燈泡<br>全壞"]],
    right:"design",
    wrong:{fuseonly:"只裝保險絲不分路，電流還是太大，會再燒斷——再想想。",
           bulb:"燈串是新的，線發熱是電流問題——再想想。"}},
 13:{seen:"嗯……保險絲黑了、燈泡黑了、線也垂著。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["triple","三處<br>都壞"],["fuse","保險絲<br>燒斷"],["bulb","燈泡<br>燒了"]],
    right:"triple",
    wrong:{fuse:"保險絲是燒了，可是燈泡也黑、線也垂著——再想想。",
           bulb:"燈泡是燒了，可是保險絲也黑、線也垂著——再想想。"}},
 14:{seen:"嗯……兩個馬達並排接著，電池小小一顆。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["current","沒壞<br>用電太兇"],["battery","電池<br>沒電"],["motor","馬達<br>壞了"]],
    right:"current",
    wrong:{battery:"換了全新電池，跑兩圈就沒電——再想想。",
           motor:"跑得超快，馬達沒壞——再想想。"}},
 15:{seen:"嗯……喇叭接點綠綠的，螺絲也鬆鬆的。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["oxide","接點<br>氧化鬆動"],["battery","電池<br>沒電"],["speaker","喇叭<br>壞了"]],
    right:"oxide",
    wrong:{battery:"電池換了新的，方向也對——再想想。",
           speaker:"拍一下會大聲一下，喇叭沒壞——再想想。"}},
 16:{seen:"嗯……兩串接成一串，左邊三顆、右邊五顆。症狀都問過了——你判斷是哪裡壞了？蓋下去。",
    opts:[["share","串聯<br>分壓"],["bulb","燈泡<br>壞了"],["power","電<br>不夠"]],
    right:"share",
    wrong:{bulb:"兩邊都亮，只是亮度不一樣——再想想。",
           power:"左邊夠亮，電是有的——再想想。"}},
 17:{seen:"需求記下來：妹妹房間的夜燈，開關在床邊，夠亮但不能刺眼。你記的是哪一個？蓋下去。",
    opts:[["need","夠亮<br>不刺眼"],["bright","越亮<br>越好"],["nosw","不用<br>開關"]],
    right:"need",
    wrong:{bright:"小滿說不能刺眼，妹妹要睡覺——再想想。",
           nosw:"她說開關要在床邊，妹妹伸手就按得到——再想想。"}},
 18:{seen:"需求記下來：攤位兩盞燈，一盞壞了另一盞不能跟著滅，各自能開關。你記的是哪一個？蓋下去。",
    opts:[["need","各開各的<br>互不影響"],["together","兩盞<br>一起開關"],["one","只裝<br>一盞"]],
    right:"need",
    wrong:{together:"阿國說各自能開關，一盞壞了另一盞要留著——再想想。",
           one:"他要兩盞，攤子兩邊都要照到——再想想。"}},
 19:{seen:"需求記下來：招牌燈加工作燈，共用一顆大電池，開關在櫃檯，要保護線路。你記的是哪一個？蓋下去。",
    opts:[["need","共用大電池<br>保護線路"],["separate","各用<br>一顆電池"],["noprotect","不用<br>保護"]],
    right:"need",
    wrong:{separate:"老吳說共用一顆大電池，櫃檯一個開關管兩盞——再想想。",
           noprotect:"他的線冒過煙，他說這次要保護好——再想想。"}},
 20:{seen:"需求記下來：小鎮慶典的燈，怎麼做由你決定——亮、安全、好開關。你記的是哪一個？蓋下去。",
    opts:[["need","自己設計<br>亮又安全"],["copy","照抄<br>別人的"],["bright","越亮<br>越好"]],
    right:"need",
    wrong:{copy:"鈴伯說不用照以前的樣子，慶典的燈要你自己想——再想想。",
           bright:"太刺眼、線發燙都不行，亮還要安全好開關——再想想。"}}
};
function diagOkOf(day){
 var m={1:R,2:R2,3:R3,4:R4,5:R5,6:R6,7:R7,8:R8,9:R9,10:R10,11:R11,12:R12,
  13:R13,14:R14,15:R15,16:R16,17:R17,18:R18,19:R19,20:R20};
 return m[day]?m[day].diagOk:false;
}
var DIAG_DONE_TEXT={1:"蓋好了：電線鬆脫，電過不去。",2:"蓋好了：電池裝反，電過不去。",
 3:"蓋好了：絕緣皮破了，裸線相碰短路。",4:"蓋好了：開關接線鬆脫，電過不去。",
 5:"蓋好了：新舊電池混用，舊的拖累新的。",6:"蓋好了：串聯同亮同滅，改並聯分房。",
 7:"蓋好了：電流太大，保險絲替線擋災。",8:"蓋好了：線裡面斷了，接觸不良。",
 9:"蓋好了：燈泡燒了，換一顆就好。",10:"蓋好了：電池沒電、接線又鬆，兩處都修。",
 11:"蓋好了：兩條往返線，雙控接法。",12:"蓋好了：分兩路，再裝保險絲。",
 13:"蓋好了：保險絲、接線、燈泡，三處都修。",
 14:"蓋好了：沒壞，是用電太兇。",15:"蓋好了：接點氧化又鬆，電過不順。",
 16:"蓋好了：串在一起，亮度被分掉。",
 17:"蓋好了：夠亮不刺眼，開關在床邊。",
 18:"蓋好了：兩盞各開各的，互不影響。",
 19:"蓋好了：共用大電池，保護線路，開關在櫃檯。",
 20:"蓋好了：自己設計，亮、安全、好開關。"};

function renderDiag(){
 var d=DIAG[S.day],done=diagOkOf(S.day);
 /* 診斷時就解鎖對應筆記頁：卡住時翻得到，不必修好才看得懂 */
 if(window.__setManualStage&&window.__getManualStage&&window.__getManualStage()<Math.min(S.day,16))window.__setManualStage(Math.min(S.day,16));
 $("#diagBox").innerHTML='<p style="margin:2px 0">'+d.seen+'</p><div class="stampRow">'
  +d.opts.map(function(o){
    return '<button type="button" class="stampBtn'+(done&&o[0]===d.right?" stamped":"")
     +'" data-diag="'+o[0]+'"'+(done?" disabled":"")+">"+o[1]+"</button>";
   }).join("")
  +'</div><p id="diagFeedback" aria-live="polite"'+(done?' class="ok"':"")+">"
  +(done?DIAG_DONE_TEXT[S.day]:"")+"</p>";
}
function openNotebook(pageSub){
 snd.pop();
 if(S.day===1&&S.done)S.settled=true; /* 看過結算頁，關上後引導睡覺 */
 if(S.day===2&&S.done2)S.settled2=true;
 if(S.day===3&&S.done3)S.settled3=true;
 if(S.day===4&&S.done4)S.settled4=true;
 if(S.day===5&&S.done5)S.settled5=true;
 if(S.day===6&&S.done6)S.settled6=true;
 if(S.day===7&&S.done7)S.settled7=true;
 if(S.day===8&&S.done8)S.settled8=true;
 if(S.day===9&&S.done9)S.settled9=true;
 if(S.day===10&&S.done10)S.settled10=true;
 if(S.day===11&&S.done11)S.settled11=true;
 if(S.day===12&&S.done12)S.settled12=true;
 if(S.day===13&&S.done13)S.settled13=true;
 if(S.day===14&&S.done14)S.settled14=true;
 if(S.day===15&&S.done15)S.settled15=true;
 if(S.day===16&&S.done16)S.settled16=true;
 if(S.day===17&&S.done17)S.settled17=true;
 if(S.day===18&&S.done18)S.settled18=true;
 if(S.day===19&&S.done19)S.settled19=true;
 if(S.day===20&&S.done20)S.settled20=true;
 nbCur=0;
 $("#notebookOverlay").classList.add("show");
 buildNotebookPages();
 if(typeof pageSub==="string"){
  for(var i=0;i<nbPages.length;i++)
   if(nbPages[i].sub.indexOf(pageSub)>=0){nbCur=i;break}
 }
 renderNotebook();
}
function closeNotebook(){
 snd.pop();$("#notebookOverlay").classList.remove("show");endPreviewTrack();
 if(S.phase==="ending"&&S.endingStep==="thanks"){endingPhotoBeat();return}
 /* 結算看完了才往下走：睡一覺進下一天，第三天收工休息 */
 if(S.day===1&&S.done&&S.settled&&S.discoverySeen&&S.phase==="settle")offerSleep();
 else if(S.day===2&&S.done2&&S.settled2&&S.discoverySeen2&&S.phase==="settle2")offerSleep2();
 else if(S.day===3&&S.done3&&S.settled3&&S.discoverySeen3&&S.phase==="settle3")offerSleep3();
 else if(S.day===4&&S.done4&&S.settled4&&S.discoverySeen4&&S.phase==="settle4")offerSleep4();
 else if(S.day===5&&S.done5&&S.settled5&&S.discoverySeen5&&S.phase==="settle5")offerSleep5();
 else if(S.day===6&&S.done6&&S.settled6&&S.discoverySeen6&&S.phase==="settle6")offerSleep6();
 else if(S.day===7&&S.done7&&S.settled7&&S.discoverySeen7&&S.phase==="settle7")offerSleep7();
 else if(S.day===8&&S.done8&&S.settled8&&S.discoverySeen8&&S.phase==="settle8")offerSleep8();
 else if(S.day===9&&S.done9&&S.settled9&&S.discoverySeen9&&S.phase==="settle9")offerSleep9();
 else if(S.day===10&&S.done10&&S.settled10&&S.discoverySeen10&&S.phase==="settle10")offerSleep10();
 else if(S.day===11&&S.done11&&S.settled11&&S.discoverySeen11&&S.phase==="settle11")offerSleep11();
 else if(S.day===12&&S.done12&&S.settled12&&S.discoverySeen12&&S.phase==="settle12")offerSleep12();
 else if(S.day===13&&S.done13&&S.settled13&&S.discoverySeen13&&S.phase==="settle13")offerSleep13();
 else if(S.day===14&&S.done14&&S.settled14&&S.discoverySeen14&&S.phase==="settle14")offerSleep14();
 else if(S.day===15&&S.done15&&S.settled15&&S.discoverySeen15&&S.phase==="settle15")offerSleep15();
 else if(S.day===16&&S.done16&&S.settled16&&S.discoverySeen16&&S.phase==="settle16")offerSleep16();
 else if(S.day===17&&S.done17&&S.settled17&&S.discoverySeen17&&S.phase==="settle17")offerSleep17();
 else if(S.day===18&&S.done18&&S.settled18&&S.discoverySeen18&&S.phase==="settle18")offerSleep18();
 else if(S.day===19&&S.done19&&S.settled19&&S.discoverySeen19&&S.phase==="settle19")offerEnd19();
 else if(S.day===20&&S.done20&&S.settled20&&S.discoverySeen20&&S.phase==="settle20")offerEnd20();
}
function offerSleep(){
 S.phase="sleepReady";setStep("收工");setClosing(true);
 say("hero","結算好了。一天過去了。還剩十九天。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay2,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep2(){
 S.phase="sleepReady2";setStep("收工");setClosing(true);
 say("hero","結算好了。奶奶要的不是新的收音機，是那個聲音。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay3,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep3(){
 S.phase="sleepReady3";setStep("收工");setClosing(true);
 say("hero","結算好了。哥哥送的車，買新的也換不到。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay4,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep4(){
 S.phase="sleepReady4";setStep("收工");setClosing(true);
 say("hero","結算好了。老吳說，爺爺也誇過那盞燈。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay5,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
$("#counterNotebookBtn").addEventListener("click",openNotebook);
$("#benchNotebookBtn").addEventListener("click",openNotebook);
$("#benchBackBtn").addEventListener("click",function(){leaveBench()});
/* 診斷蓋章：蓋錯留在紙上，蓋對才回去動手 */
$("#diagBox").addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest(".stampBtn"):null;
 if(!b||b.disabled)return;
 var d=DIAG[S.day];
 if(diagOkOf(S.day))return;
 var kind=b.getAttribute("data-diag"),fb=$("#diagFeedback");
 if(kind===d.right){rightDiag(b);return}
 recWrong(kind);snd.bad();b.disabled=true;b.classList.add("wrong");fb.className="";
 fb.textContent=d.wrong[kind]||"再想想線索。";
});
$("#notebookClose").addEventListener("click",closeNotebook);
$("#notebookOverlay").addEventListener("click",function(e){if(e.target===this)closeNotebook()});

/* ---- 爺爺的筆記 ---- */
/* 故事走到哪天交件完：今天交件了算今天，否則算昨天 */
window.__storyDone=function(){return S["done"+(S.day===1?"":S.day)]?S.day:S.day-1};
function openManual(){snd.pop();if(window.__manualRender)window.__manualRender();$("#manualOverlay").classList.add("show");
 if(window.__manualRefit)requestAnimationFrame(window.__manualRefit)}
function closeManual(){snd.pop();$("#manualOverlay").classList.remove("show")}
$("#bookBtn").addEventListener("click",openManual);
$("#benchBookBtn").addEventListener("click",openManual);
$("#manualClose").addEventListener("click",closeManual);
$("#manualOverlay").addEventListener("click",function(e){if(e.target===this)closeManual()});

/* ---- 逐幀圖與待機零件層交叉淡入淡出，狀態切換不跳切 ---- */
var SPRITE_SCALE={xiaoman:{walk:[122,-17.6],jump:[146.4,-40.8]},
 granny:{walk:[116.4,-12],jump:[135,-29.8]},
 azhe:{walk:[110.4,-4.9],jump:[125.4,-20.3]},
 laowu:{walk:[120.5,-15.7],jump:[137.2,-31.5]},
 aguo:{walk:[118,-13],jump:[132,-28]},
 guest:{walk:[118,-13],jump:[118,-13]}};
function spriteScale(who,kind){
 var sp=$("#"+who+"Sprite"),v=SPRITE_SCALE[who][kind];
 sp.style.setProperty("--sprH",v[0]+"%");sp.style.setProperty("--sprTop",v[1]+"%");
}
function spriteIn(sprite,mount){
 sprite.style.opacity="0";sprite.classList.add("play");mount.style.opacity="0";
 requestAnimationFrame(function(){requestAnimationFrame(function(){sprite.style.opacity="1"})});
}
function spriteOut(sprite,mount){
 mount.style.opacity="1";sprite.style.opacity="0";
 setTimeout(function(){sprite.classList.remove("play","once");sprite.style.opacity=""},580);
}

/* ---- 開店 ---- */
say("hero","這是爺爺的店。他不在了，我答應過他，開到慶典那天。……就二十天。搖風鈴，開店吧。");
function ringChime(){
 var btn=$("#chimeBtn");btn.classList.remove("ringing");void btn.offsetWidth;
 btn.classList.add("ringing");
 setTimeout(function(){btn.classList.remove("ringing")},3400);
}
/* 營業時偶有微風：短冊先動、舌片敲壁才出聲，間隔不規則；打烊靜止 */
(function ambientChime(){
 setTimeout(function(){
  if(actx&&soundOn&&!frame.classList.contains("night")&&!inBench()
     &&$("#shopSign").classList.contains("open")){
   tone(2637,2637,.8,"sine",.022);tone(3136,3136,.6,"sine",.012,.16);
  }
  ambientChime();
 },7000+Math.random()*8000);
})();
$("#chimeBtn").addEventListener("click",function(){
 ac();snd.chime();ringChime();
 var m=/^chime(\d*)$/.exec(S.phase);
 if(!m)return;
 S.phase="bell"+m[1];setStep("開店");
 var sign=$("#shopSign");sign.textContent="營業中";sign.classList.add("open");
 var ph=S.phase;
 setTimeout(function(){if(S.phase===ph)say("hero",
  S.day===1?"營業中。按櫃檯鈴，叫今天的第一位客人。":"營業中。按櫃檯鈴，看看今天誰會來。")},650);
});
$("#bellBtn").addEventListener("click",function(){
 ac();
 if(/^chime\d*$/.test(S.phase)){snd.pop();say("hero","先搖風鈴，把牌子翻成營業中。");return}
 if(S.phase==="bell2"){grannyEnter();return}
 if(S.phase==="bell3"){azheEnter();return}
 if(S.phase==="bell4"){laowuEnter();return}
 if(S.phase==="bell5"){xiaomanEnter5();return}
 if(S.phase==="bell6"){laowuEnter6();return}
 if(S.phase==="bell7"){aguoEnter();return}
 if(S.phase==="bell8"){grannyEnter8();return}
 if(S.phase==="bell9"){azheEnter9();return}
 if(S.phase==="bell10"){guestEnter();return}
 if(S.phase==="bell11"){xiaomanEnter11();return}
 if(S.phase==="bell12"){aguoEnter12();return}
 if(S.phase==="bell13"){masterEnter();return}
 if(S.phase==="bell14"){azheEnter14();return}
 if(S.phase==="bell15"){grannyEnter15();return}
 if(S.phase==="bell16"){laowuEnter16();return}
 if(S.phase==="bell17"){xiaomanEnter17();return}
 if(S.phase==="bell18"){aguoEnter18();return}
 if(S.phase==="bell19"){laowuEnter19();return}
 if(S.phase==="bell20"){masterEnter20();return}
 if(S.phase!=="bell")return;
 S.phase="entering";snd.bell();setStep("接待");
 say("hero","鈴響了——有人抱著東西，從左邊走進店裡。");
 var sprite=$("#xiaomanSprite"),mount=$("#xiaomanMount");
 mood(A.xiaoman,"worry");
 spriteIn(sprite,mount);
 animateGuest("xiaoman",.5,2600,function(){ /* 走進來停頓，看看店內 */
  spriteOut(sprite,mount);
  mood(A.xiaoman,"wait");
  A.xiaoman.gazeTX=0.9;A.xiaoman.gazeTY=-0.05;A.xiaoman.gazeAt=performance.now()+1100;
  say("xiaoman","……打擾了，有人在嗎？");
  setTimeout(function(){
   A.xiaoman.gazeTX=0.3;A.xiaoman.gazeAt=performance.now()+800;
   mood(A.xiaoman,"worry");
   spriteIn(sprite,mount);
   animateGuest("xiaoman",1,2400,function(){ /* 走到櫃檯前中央停下 */
    spriteOut(sprite,mount);
    mood(A.xiaoman,"worry");
    setTimeout(function(){
     $("#torchBtn").classList.add("placed");snd.pop();
     S.phase="ask";
     say("xiaoman","我的手電筒不亮了……明天要露營，拜託你看看！");
     renderAsk();
    },650);
   });
  },1500);
 });
});

/* ---- 問診 ---- */
var QUESTIONS=[
 {id:"fell",q:"它摔到過嗎？",
  a:"昨晚從床邊掉到地板上就不亮了。搖一搖，裡面還有喀喀聲。",
  clue:"昨晚摔到地板，搖一搖有喀喀聲——裡面可能有東西鬆了。"},
 {id:"battery",q:"換過電池嗎？",
  a:"媽媽換了全新電池還是不亮。摔之前它一直好好的。",
  clue:"全新電池還是不亮，摔之前正常——不太像電池問題。"},
 {id:"why",q:"為什麼不買新的？",
  a:"明天一早就出發，媽媽要上班，沒空帶我去買……而且我有點怕黑，這支我用習慣了。",
  clue:"明天露營，媽媽上班沒空帶她買新的；她有點怕黑，這支用習慣了。"}
];
function renderAsk(){
 clearChoices();
 QUESTIONS.forEach(function(it){
  addChoice((S.asked[it.id]?"✓ ":"")+it.q,function(){
   S.asked[it.id]=true;addClue(it.clue);
   say("xiaoman",it.a);renderAsk();
  },{disabled:!!S.asked[it.id],done:!!S.asked[it.id]});
 });
 var n=Object.keys(S.asked).length;
 addChoice(n<2?"先問兩個問題（"+n+"/2）":((R.triedSwitch||R.headOpen)?"回到工作檯繼續":"拿起手電筒檢查"),
  function(){if(n>=2)enterBench()},{primary:true,disabled:n<2});
}
$("#torchBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady")deliver();
 else if(S.phase==="deliverReady5")deliver5();
 else if(S.phase==="ask"&&Object.keys(S.asked).length>=2)enterBench();
 else if(S.phase==="ask5"&&Object.keys(S.asked5).length>=2)enterBench();
 else if(S.phase==="ask"||S.phase==="ask5")say("hero","先問清楚症狀，再拿起來看。");
});

/* ---- 維修錨點放大：道具定義錨點，放大以錨點為中心鎖安全區 ----
   操作區固定在畫面安全區中央（x 50%、y 42%），書與提示不進操作區；
   拆下零件有固定停放點，不擋倉口與拖曳路徑。 */
function anchorCam(el,ax,ay,scale,safeYf,rot){
 var bw=bench.clientWidth,bh=bench.clientHeight;
 var w=el.offsetWidth,h=el.offsetHeight;
 var dx=bw/2-(el.offsetLeft+(ax-.5)*w);
 var dy=bh*(safeYf||.42)-(el.offsetTop+(ay-.5)*h);
 el.style.transformOrigin=(ax*100)+"% "+(ay*100)+"%";
 el.style.transform="translate(calc(-50% + "+dx.toFixed(1)+"px),calc(-50% + "+dy.toFixed(1)
  +"px)) rotate("+(rot||0)+"deg) scale("+scale.toFixed(3)+")";
 bench.style.setProperty("--camScale",scale.toFixed(3));
 el.style.setProperty("--camScale",scale.toFixed(3));
}
function clearCam(el,rot){
 el.style.transformOrigin="50% 50%";
 el.style.transform="translate(-50%,-50%) rotate("+(rot||0)+"deg)";
 bench.style.setProperty("--camScale","1");el.style.setProperty("--camScale","1");
}
function rectsOverlap(a,b){
 var x=Math.min(a.right,b.right)-Math.max(a.left,b.left);
 var y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
 return x>6&&y>6;
}
/* 自動檢查：啟用中的操作目標彼此不重疊、不被書/提示遮擋、觸控 ≥64px */
function checkBenchTargets(){
 if(!inBench())return;
 if(bench.classList.contains("cam-anim")){scheduleTargetCheck();return}
 if(document.querySelector(".overlay.show")){scheduleTargetCheck();return}
 if(S.day===2&&radioEl.getBoundingClientRect().width>bench.clientWidth*1.9*(window.__k||1)){scheduleTargetCheck();return}
 var bad=[],active=[];
 function add(el,name,minTouch){
  if(!el)return;
  var r=el.getBoundingClientRect();
  if(r.width<2||r.height<2)return;
  var st=getComputedStyle(el);
  if(st.display==="none"||st.visibility==="hidden"||st.pointerEvents==="none")return;
  active.push({el:el,name:name,r:r});
  if(minTouch&&(r.width<63||r.height<63))bad.push(name+"-touch-"+Math.round(r.width)+"x"+Math.round(r.height));
 }
 if(S.day===1){
  if(R.headOpen&&!R.wired)add($("#wireHit"),"wire",true);
  else{add($("#switchHit"),"switch",true);add($("#headHit"),"head",true)}
 }else if(S.day===2){
  if(R2.flipped&&R2.coverOpen){if(!R2.fixed)add($("#battHit"),"batt",true);add($("#radioCoverHit"),"coverPark",true)}
  else if(R2.flipped)add($("#radioCoverHit"),"cover",true);
  else add($("#radioKnobHit"),"knob",true);
 }else if(S.day===4){
  if(!R4.shellOpen){add($("#lampSwitchHit"),"lampSwitch",true);add($("#lampCoverHit"),"lampCover",true)}
  else if(!R4.diagOk)add($("#lampCoverHit"),"lampCoverPark",true);
  else if(!R4.wirePlaced){add($("#lampWireHit"),"lampWire",true);add($("#lampCoverHit"),"lampCoverPark",true)}
  else if(!R4.fixed){add($("#screwHit"),"screw",true);add($("#lampCoverHit"),"lampCoverPark",true)}
  else if(!R4.closed)add($("#lampCoverHit"),"lampCoverPark",true);
  else add($("#lampSwitchHit"),"lampSwitch",true);
 }else if(S.day===5){
  if(!R5.capOpen){add($("#t5SwitchHit"),"t5Switch",true);add($("#t5CapHit"),"t5Cap",true)}
  else if(R5.battState!=="inOk")add($("#battSpareHit"),"battSpare",true);
  else if(!R5.closed)add($("#t5CapHit"),"t5CapPark",true);
  else add($("#t5SwitchHit"),"t5Switch",true);
 }else if(S.day===6){
  if(!R6.coverOpen){add($("#switchAHit6"),"switchA",true);add($("#houseCoverHit"),"houseCover",true)}
  else{
   if(!R6.plugMoved)add($("#plugHit6"),"plug6",true);
   if(!R6.switchBIn)add($("#switchBDragHit6"),"switchB6",true);
   if(R6.fixed){add($("#switchAHit6"),"switchA",true);add($("#switchBHit6"),"switchB",true)}
   if(R6.fixed&&R6.testA&&R6.testB&&R6.coverOpen)add($("#houseCoverHit"),"houseCoverPark",true);
  }
 }else if(S.day===7){
  if(!R7.coverOpen){add($("#signSwitchHit7"),"signSwitch",true);add($("#fuseCoverHit7"),"fuseCover",true)}
  else{
   if(!R7.plugCMoved)add($("#plugHit7c"),"plugC",true);
   if(!R7.plugDMoved)add($("#plugHit7d"),"plugD",true);
   if(!R7.fuseIn)add($("#fuseSpareHit7"),"fuseSpare",true);
   if(R7.fixed)add($("#signSwitchHit7"),"signSwitch",true);
   if(R7.fixed&&R7.coverOpen)add($("#fuseCoverHit7"),"fuseCoverPark",true);
  }
 }else if(S.day===8){
  if(!R8.coverOpen){add($("#radio8KnobHit"),"radio8Knob",true);add($("#radio8CoverHit"),"radio8Cover",true)}
  else{
   if(!R8.cut)add($("#wire8Hit"),"wire8",true);
   if(R8.revealed&&!R8.cut)add($("#scissors8Hit"),"scissors8",true);
   if(R8.joined&&!R8.fixed)add($("#tape8Hit"),"tape8",true);
   if(R8.fixed&&R8.tested&&R8.coverOpen)add($("#radio8CoverHit"),"radio8CoverPark",true);
  }
 }else if(S.day===9){
  if(!R9.coverOpen){add($("#switch9Hit"),"switch9",true);add($("#car9CoverHit"),"car9Cover",true)}
  else{
   if(!R9.bulbOut)add($("#bulbBurnt9Hit"),"bulbBurnt9",true);
   if(R9.bulbOut&&!R9.bulbIn)add($("#bulbSpare9Hit"),"bulbSpare9",true);
   if(R9.fixed)add($("#switch9Hit"),"switch9",true);
   if(R9.fixed&&R9.tested&&R9.coverOpen)add($("#car9CoverHit"),"car9CoverPark",true);
  }
 }else if(S.day===10){
  if(!R10.coverOpen){add($("#musicSwitchHit"),"musicSwitch",true);add($("#musicCoverHit"),"musicCover",true)}
  else{
   if(!R10.battOut)add($("#battOld10Hit"),"battOld10",true);
   if(R10.battOut&&!R10.battIn)add($("#battNew10Hit"),"battNew10",true);
   if(!R10.wireOn)add($("#ring10Hit"),"ring10",true);
   if(R10.wireOn&&!R10.tight)add($("#screw10Hit"),"screw10",true);
   if(R10.fixed&&R10.tested&&R10.coverOpen)add($("#musicCoverHit"),"musicCoverPark",true);
  }
 }else if(S.day===11){
  if(!R11.coverOpen){add($("#switchA11Hit"),"switchA11",true);add($("#switchB11Hit"),"switchB11",true)}
  else{
   if(!R11.lugA)add($("#lugHit11a"),"lug11a",true);
   else if(!R11.lugB)add($("#lugHit11b"),"lug11b",true);
   if(R11.fixed){add($("#switchA11Hit"),"switchA11",true);add($("#switchB11Hit"),"switchB11",true)}
   if(R11.fixed&&R11.testA&&R11.testB&&R11.coverOpen)add($("#starCoverHit"),"starCoverPark",true);
  }
 }else if(S.day===12){
  if(!R12.coverOpen){add($("#signSwitchHit12"),"signSwitch12",true);add($("#sign12CoverHit"),"sign12Cover",true)}
  else{
   if(!R12.fixed)add($("#plugHit12a"),"plug12",true);
   if(!R12.fuseIn)add($("#fuseSpareHit12"),"fuseSpare12",true);
   if(R12.fixed)add($("#signSwitchHit12"),"signSwitch12",true);
   if(R12.fixed&&R12.tested&&R12.coverOpen)add($("#sign12CoverHit"),"sign12CoverPark",true);
  }
 }else if(S.day===13){
  if(!R13.coverOpen){add($("#shopSwitchHit13"),"shopSwitch13",true);add($("#shopCoverHit"),"shopCover",true)}
  else{
   if(!R13.bulbOut)add($("#bulbBurnt13Hit"),"bulbBurnt13",true);
   if(R13.bulbOut&&!R13.bulbIn)add($("#bulbSpare13Hit"),"bulbSpare13",true);
   if(!R13.wireOn)add($("#ringHit13"),"ring13",true);
   if(!R13.fuseIn)add($("#fuseSpareHit13"),"fuseSpare13",true);
   if(R13.fixed&&R13.tested&&R13.coverOpen)add($("#shopCoverHit"),"shopCoverPark",true);
  }
 }else if(S.day===14){
  if(!R14.coverOpen){add($("#switch14Hit"),"switch14",true);add($("#car14CoverHit"),"car14Cover",true)}
  else{
   add($("#motor14Hit"),"motor14",true);
   if(R14.battState!=="big")add($("#battSmall14Hit"),"battSmall14",true);
   add($("#battBig14Hit"),"battBig14",true);
   if(R14.fixed)add($("#switch14Hit"),"switch14",true);
   if(R14.fixed&&R14.tested&&R14.coverOpen)add($("#car14CoverHit"),"car14CoverPark",true);
  }
 }else if(S.day===15){
  if(!R15.coverOpen){add($("#radio15KnobHit"),"radio15Knob",true);add($("#radio15CoverHit"),"radio15Cover",true)}
  else{
   if(!R15.cleaned)add($("#cloth15Hit"),"cloth15",true);
   if(!R15.tight)add($("#screw15Hit"),"screw15",true);
   if(R15.fixed)add($("#radio15KnobHit"),"radio15Knob",true);
   if(R15.fixed&&R15.tested&&R15.coverOpen)add($("#radio15CoverHit"),"radio15CoverPark",true);
  }
 }else if(S.day===16){
  if(!R16.coverOpen){add($("#signSwitchHit16"),"signSwitch16",true);add($("#sign16CoverHit"),"sign16Cover",true)}
  else{
   add($("#plugHit16a"),"plug16a",true);
   add($("#plugHit16b"),"plug16b",true);
   if(R16.fixed)add($("#signSwitchHit16"),"signSwitch16",true);
   if(R16.fixed&&R16.tested&&R16.coverOpen)add($("#sign16CoverHit"),"sign16CoverPark",true);
  }
 }else if(S.day>=17){
  var dcfg=DES_CFG[S.day],dR=designState(S.day);
  if(dcfg.els)Object.keys(dcfg.parts).forEach(function(k){
   if(dR.parts[k].inTray){add(dcfg.els.parts[k].hit,"des"+S.day+k,S.day!==20);
    if(S.day===20&&dcfg.els.parts[k].hit.getBoundingClientRect().width<44)bad.push("des20"+k+"-touch")}
   /* 開關點擊區邊緣離兩邊接點中心至少 6.5px，窄手機不吃接點 */
   if(dcfg.parts[k].kind==="switch"&&!dR.parts[k].inTray&&!dR.closed){
    var hr=dcfg.els.parts[k].hit.getBoundingClientRect();
    dcfg.els.parts[k].terms.forEach(function(t){
     var tr=t.getBoundingClientRect(),tcx=tr.left+tr.width/2;
     var gap=tcx<hr.left?hr.left-tcx:tcx-hr.right;
     if(gap<6.5)bad.push("des"+S.day+k+"-termGap-"+gap.toFixed(1));
    });
   }
  });
  if(dcfg.els&&dR.fixed&&dR.tested&&!dR.closed)add(dcfg.els.coverHit,"desCover"+S.day,true);
  /* 提示句與兩本書不准壓托盤本體與托盤標籤（物品看得到才拖得準） */
  if(dcfg.els){
   var trayR=dcfg.els.tray.getBoundingClientRect();
   [["#thoughtLine","thought"],["#benchBookBtn","book"],
    ["#benchNotebookBtn","notebook"]].forEach(function(b){
    var el=$(b[0]);if(!el)return;
    if(b[1]==="thought"&&!el.classList.contains("show"))return;
    var r=el.getBoundingClientRect();
    if(rectsOverlap(r,trayR))bad.push(b[1]+"Xtray"+S.day);
    Object.keys(dcfg.parts).forEach(function(k){
     var tl=dcfg.els.parts[k].trayLabel;
     if(tl&&getComputedStyle(tl).display!=="none"&&
      rectsOverlap(r,tl.getBoundingClientRect()))
      bad.push(b[1]+"XtrayLabel"+S.day+k);
    });
   });
  }
 }else{
  if(!R3.shellOpen){add($("#carSwitchHit"),"carSwitch",true);add($("#carShellHit"),"carShell",true)}
  else if(!R3.fixed){
   if(!R3.redTaped)add($("#wireRedHit"),"wireRed",true);
   if(!R3.blackTaped)add($("#wireBlackHit"),"wireBlack",true);
   if(R3.redSep&&R3.blackSep)add($("#tapeHit"),"tape",true);
   add($("#carShellHit"),"carShellPark",true);
  }else if(!R3.tested){add($("#carSwitchHit"),"carSwitch",true);add($("#carShellHit"),"carShellPark",true)}
  else add($("#carShellHit"),"carShellPark",true);
 }
 var blockers=[["#benchBookBtn","book"],["#benchNotebookBtn","notebook"],["#thoughtLine","thought"]];
 for(var i=0;i<active.length;i++){
  for(var j=i+1;j<active.length;j++)
   if(rectsOverlap(active[i].r,active[j].r)&&
    !(active[i].el.hasAttribute("data-split")&&active[j].el.hasAttribute("data-split"))&&
    !(/Cover$/.test(active[i].name)&&/Switch|Knob|switch|knob/.test(active[j].name))&&
    !(/Cover$/.test(active[j].name)&&/Switch|Knob|switch|knob/.test(active[i].name)))
    bad.push(active[i].name+"x"+active[j].name);
  blockers.forEach(function(b){
   var el=$(b[0]);if(!el)return;
   if(b[1]==="thought"&&!el.classList.contains("show"))return;
   if(rectsOverlap(active[i].r,el.getBoundingClientRect()))bad.push(active[i].name+"x"+b[1]);
  });
  var br=bench.getBoundingClientRect();
  if(active[i].r.left<br.left-2||active[i].r.right>br.right+2)bad.push(active[i].name+"-offscreen-x")
 }
 bench.setAttribute("data-target-check",bad.length?("fail:"+bad.join(",")):"ok");
 if(bad.length&&window.console)console.error("維修操作目標檢查失敗:",bad);
}
/* 相鄰的小零件感應區重疊時，沿兩者中線切開：手指離誰近就按到誰。
   外殼、機身這種大面積感應區不參與，維持原本上下層的順序。 */
function splitHits(){
 if(!inBench()||dragNew)return;
 var list=$$(".bench .hit").map(function(el){
  var c=getComputedStyle(el),r=el.getBoundingClientRect();
  return r.width>2&&r.height>2&&c.display!=="none"&&c.visibility!=="hidden"&&c.pointerEvents!=="none"
   ?{el:el,r:r,x:r.left+r.width/2,y:r.top+r.height/2,a:r.width*r.height}:null;
 }).filter(Boolean),done=[];
 list.forEach(function(p){
  var poly=[[p.r.left,p.r.top],[p.r.right,p.r.top],[p.r.right,p.r.bottom],[p.r.left,p.r.bottom]],cut=false;
  list.forEach(function(q){
   if(q===p||Math.max(p.a,q.a)>Math.min(p.a,q.a)*3||!rectsOverlap(p.r,q.r))return;
   var dx=q.x-p.x,dy=q.y-p.y;
   if(Math.hypot(dx,dy)<10)return;
   var side=function(v){return (v[0]-(p.x+q.x)/2)*dx+(v[1]-(p.y+q.y)/2)*dy},out=[];
   poly.forEach(function(v,i){
    var w=poly[(i+1)%poly.length],s=side(v),e=side(w);
    if(s<=0)out.push(v);
    if((s<0&&e>0)||(s>0&&e<0)){var k=s/(s-e);out.push([v[0]+(w[0]-v[0])*k,v[1]+(w[1]-v[1])*k])}
   });
   if(out.length>2){poly=out;cut=true}
  });
  if(cut)done.push([p.el,"polygon("+poly.map(function(v){
   return ((v[0]-p.r.left)/p.r.width*100).toFixed(1)+"% "+((v[1]-p.r.top)/p.r.height*100).toFixed(1)+"%"}).join(",")+")"]);
 });
 $$(".bench .hit[data-split]").forEach(function(el){
  if(!done.some(function(d){return d[0]===el})){el.style.clipPath="";el.removeAttribute("data-split")}});
 done.forEach(function(d){
  if(d[0].getAttribute("data-split")!==d[1]){d[0].style.clipPath=d[1];d[0].setAttribute("data-split",d[1])}});
}
var __splitT=null;
function scheduleSplit(){clearTimeout(__splitT);__splitT=setTimeout(splitHits,120)}
new MutationObserver(scheduleSplit).observe(bench,{subtree:true,attributes:true,attributeFilter:["style","class"]});
bench.addEventListener("transitionend",scheduleSplit);
bench.addEventListener("pointerup",scheduleSplit);
var __checkT=null;
function scheduleTargetCheck(){clearTimeout(__checkT);__checkT=setTimeout(checkBenchTargets,1250)}
window.addEventListener("resize",function(){
 if(!inBench())return;
 if(S.day===1)refreshBench();else if(S.day===2)refreshRadio();else if(S.day===3)refreshCar();
 else if(S.day===4)refreshLamp();else refreshNewBench(S.day);
 scheduleTargetCheck();
});

/* ---- 工作檯：檢查靠直接操作物件，沒有檢查選單 ---- */
var torchEl=$("#benchTorch"),headWrap=$("#headWrap"),handleEl=$("#wireHandle");
var ANCHOR={x:336,y:112},CONTACT={x:357,y:80},HOME={x:330,y:168};
/* 手電筒錨點：接點柱與線頭拖曳區的中心，放大鎖定此處 */
var TORCH_ANCHOR={x:.63,y:.47};
function drawWire(){
 var p=R.handle,mx=(ANCHOR.x+p.x)/2,my=Math.max(ANCHOR.y,p.y-26)+30;
 var d="M"+ANCHOR.x+" "+ANCHOR.y
  +" C"+(ANCHOR.x+(mx-ANCHOR.x)*.35).toFixed(1)+" "+(ANCHOR.y+34).toFixed(1)
  +" "+(p.x-54).toFixed(1)+" "+my.toFixed(1)
  +" "+p.x.toFixed(1)+" "+(p.y-27).toFixed(1);
 ["#wireBody","#wireEdge","#wireMid","#wireFlow","#wireShadow","#wireHi"]
  .forEach(function(sel){$(sel).setAttribute("d",d)});
 $("#wireNut").style.opacity=R.wired?1:0;
 handleEl.setAttribute("transform","translate("+p.x+" "+p.y+")");
 var wh=$("#wireHit");wh.style.left=(p.x/542*100)+"%";wh.style.top=(p.y/262*100)+"%";
}
function drawHead(){
 var t=R.headT;
 var crooked=(t===0&&!R.wired)?1:0;
 headWrap.style.transformOrigin="72% 50%";
 var ph=frame.classList.contains("phone");
 headWrap.style.transform="translate("+((ph?38:1)*t-1.6*crooked).toFixed(2)+"%,"
  +((ph?-14:-92)*t-3*crooked).toFixed(2)+"%) rotate("+(20*t+2.6*crooked).toFixed(2)+"deg)";
 var hh=$("#headHit");hh.style.transformOrigin="72% 50%";hh.style.transform=ph?"translate("+(38*t/(.39-.09*t)).toFixed(1)+"%,"+(-14*t).toFixed(1)+"%)":headWrap.style.transform;
 hh.style.width=(39-9*t).toFixed(1)+"%";
 var ti=$(".torchInterior");if(ti)ti.style.opacity=R.headOpen?1:clamp(t*1.4,0,1);
 torchEl.classList.toggle("headOpen",R.headOpen);
}
var camTimer=null;
function torchCamScale(){
 var zoneW=torchEl.offsetWidth*.22; /* 操作區寬：線頭到接點柱 */
 return clamp(Math.min(bench.clientWidth*.58,280)/Math.max(1,zoneW),1.45,1.85);
}
function setZoom(on){
 var was=bench.classList.contains("circuit-zoom");
 bench.classList.add("cam-anim");void bench.offsetWidth;
 bench.classList.toggle("circuit-zoom",on);
 if(on)anchorCam(torchEl,TORCH_ANCHOR.x,TORCH_ANCHOR.y,torchCamScale(),.44,-1);
 else clearCam(torchEl,-3);
 clearTimeout(camTimer);
 camTimer=setTimeout(function(){bench.classList.remove("cam-anim");checkBenchTargets()},1280);
 if(was!==on)scheduleTargetCheck();
}
function refreshBench(){
 torchEl.classList.toggle("wired",R.wired);
 torchEl.classList.toggle("lit",R.lit);
 drawHead();
 setZoom(R.headOpen&&(!R.wired||R.holdZoom));
 handleEl.style.visibility=(R.headOpen||R.wired)?"visible":"hidden";
 $("#wireHit").style.display=(R.headOpen&&!R.wired)?"block":"none";
 drawWire();
}
function benchHint(){
 if(R.headOpen&&!R.diagOk)return "紅線垂著。翻記事本，蓋章診斷。";
 if(R.headOpen&&!R.wired)return "拖紅色線頭，套上金屬柱。";
 if(R.wired&&!R.closed)return "按開關試試，亮了就合上燈頭。";
 return "先按按開關，再拖著它搖一搖。";
}
function nudgeNotebook(){
 var b=$("#benchNotebookBtn");
 b.classList.remove("nudge");void b.offsetWidth;b.classList.add("nudge");
 setTimeout(function(){b.classList.remove("nudge")},1500);
}
function leaveBench(){
 if(S.phase==="hiddenBench"&&HIDDEN.active&&!S.transitioning&&inBench()){
  if(HIDDEN.active.fixed){pullBackHidden();return}
  var ha=HIDDEN.active;S.phase="hidden"+ha.day;setStep("打烊前");
  transitionToDialogue(function(){
   assertGuestAtCounter(ha.cfg.who);
   say("hero","等我一下，我再確認一件事。");renderHiddenChoices();
  });
  return;
 }
 if(S.transitioning||!inBench()||!/^bench\d*$/.test(S.phase))return;
 var day=S.day;
 /* 設計三天合上燈罩／招牌面後立刻回櫃檯，就是去交件：
    不能先把階段改成問診，讓交件計時器到時找不到人而取消交件 */
 if(day>=17&&designState(day).closed){DES_CFG[day].pullBack();return}
 S.phase="ask"+(day===1?"":day);setStep("接待");
 transitionToDialogue(function(){
  say("hero","等我一下，我再確認一件事。");
  renderAskDay(day);
 });
}
function renderAskDay(day){
 if(day===2)renderAsk2();else if(day===3)renderAsk3();else if(day===4)renderAsk4();
 else if(day===5)renderAsk5();else if(day===6)renderAsk6();else if(day===7)renderAsk7();
 else if(day===8)renderAsk8();else if(day===9)renderAsk9();else if(day===10)renderAsk10();
 else if(S.day===11)renderAsk11();else if(S.day===12)renderAsk12();
 else if(S.day===13)renderAsk13();else if(S.day===14)renderAsk14();
 else if(S.day===15)renderAsk15();else if(S.day===16)renderAsk16();
 else if(S.day===17)renderAsk17();else if(S.day===18)renderAsk18();
 else if(S.day===19)renderAsk19();
 else if(S.day===20)renderAsk20();
 else renderAsk();
}
function enterBench(){
 if(S.transitioning||inBench())return;
 if(S.day===2){enterBench2();return}
 if(S.day===3){enterBench3();return}
 if(S.day===4){enterBench4();return}
 if(S.day>=5){enterBenchNew(S.day);return}
 S.phase="bench";hideNewBenches();
 $("#benchTorch").style.display="";$("#benchRadio").classList.remove("show");
 $("#benchCar").classList.remove("show");$("#benchLamp").classList.remove("show");
 bench.setAttribute("aria-label","工作檯：檢查並修理手電筒");
 setStep(R.headOpen&&!R.diagOk?"診斷":(R.diagOk&&!R.wired?"修理":
  (R.wired&&!R.closed?"合上燈頭":(R.wired?"試燈":"放大檢查"))));
 refreshBench();
 transitionToBench(function(){
  think(benchHint(),{stay:true});
  if(R.headOpen&&!R.diagOk)nudgeNotebook();
 });
}
function enterBench2(){
 S.phase="bench2";hideNewBenches();
 $("#benchTorch").style.display="none";$("#benchRadio").classList.add("show");
 $("#benchCar").classList.remove("show");$("#benchLamp").classList.remove("show");
 bench.setAttribute("aria-label","工作檯：檢查並修理收音機");
 setStep(R2.coverOpen&&!R2.diagOk?"診斷":(R2.fixed&&R2.coverOpen?"蓋上電池蓋":
  (R2.fixed&&R2.closed?"試聽":(R2.diagOk&&!R2.fixed?"修理":
  (R2.triedKnob&&R2.shook&&!R2.flipped?"翻面":"放大檢查")))));
 if(R2.coverOpen)R2.flipped=true;
 refreshRadio();
 transitionToBench(function(){
  think(benchHint2(),{stay:true});
  if(R2.coverOpen&&!R2.diagOk)nudgeNotebook();
 });
}
function enterBench4(){
 S.phase="bench4";hideNewBenches();
 $("#benchTorch").style.display="none";$("#benchRadio").classList.remove("show");
 $("#benchCar").classList.remove("show");$("#benchLamp").classList.add("show");
 $("#flipTag").classList.remove("show");
 bench.setAttribute("aria-label","工作檯：檢查並修理工作燈");
 setStep(R4.shellOpen&&!R4.diagOk?"診斷":(R4.diagOk&&!R4.fixed?"修理":
  (R4.fixed&&!R4.closed?"合上燈座殼":(R4.fixed&&!R4.lit?"試燈":"放大檢查"))));
 refreshLamp();
 transitionToBench(function(){
  think(benchHint4(),{stay:true});
  if(R4.shellOpen&&!R4.diagOk)nudgeNotebook();
 });
}
function enterBench3(){
 S.phase="bench3";hideNewBenches();
 $("#benchTorch").style.display="none";$("#benchRadio").classList.remove("show");
 $("#benchLamp").classList.remove("show");
 $("#benchCar").classList.add("show");
 bench.setAttribute("aria-label","工作檯：檢查並修理玩具車");
 setStep(R3.shellOpen&&!R3.diagOk?"診斷":(R3.diagOk&&!R3.fixed?"修理":
  (R3.fixed&&!R3.tested?"試車":(R3.fixed&&R3.tested&&R3.shellOpen?"合上車殼":"放大檢查"))));
 refreshCar();
 transitionToBench(function(){
  think(benchHint3(),{stay:true});
  if(R3.shellOpen&&!R3.diagOk)nudgeNotebook();
 });
}
/* 修好合上後鏡頭拉回櫃檯，交件回到對話模式進行 */
function pullBackToDeliver(){
 if(S.phase!=="bench")return;
 S.phase="deliverReady";setStep("交件");
 think("合好了，燈還亮著。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("xiaoman");
   $("#torchBtn").classList.add("placed","lit");
   say("hero","合好了，燈還亮著。");
   clearChoices();
   addChoice("把手電筒推回去給小滿",deliver,{primary:true});
  });
 },950);
}
function clickTag(text,x,y){
 var t=document.createElement("span");t.className="clickTag";t.textContent=text;
 t.style.left=x+"%";t.style.top=y+"%";bench.appendChild(t);
 setTimeout(function(){t.remove()},980);
}
function checkInspect(){
 if(R.triedSwitch&&R.rattles>=1&&!R.headOpen){
  setStep("轉開燈頭");
  think("裡面有東西鬆了。拖燈頭，轉開看看。",{stay:true});
 }
}
function shakeOnce(){
 snd.rattle();R.rattles++;
 torchEl.classList.remove("shaking");void torchEl.offsetWidth;torchEl.classList.add("shaking");
 clickTag("喀喀……喀喀",32,30);
 addClue("搖起來有喀喀聲，裡面有零件鬆動。");
 if(R.rattles===1)think("聽到了，裡面有東西在晃。");
 checkInspect();
}
function pressSwitch(){
 if(S.transitioning||S.phase!=="bench")return;
 ac();
 if(R.wired){
  R.lit=!R.lit;
  if(R.lit){
   snd.on();refreshBench();
   clickTag("亮了！",78,26);
   if(R.closed)pullBackToDeliver();
   else{setStep("合上燈頭");think("亮了。把燈頭合回去。",{stay:true})}
  }else{snd.dead();refreshBench();think("關掉了。再按一次就亮。")}
  return;
 }
 R.triedSwitch=true;snd.dead();
 clickTag("喀——沒亮",46,24);
 addClue("按開關完全沒反應，一點光都沒有。");
 think("開關按了，完全沒反應。");
 checkInspect();
}
function openHeadDone(){
 R.headOpen=true;R.headT=1;snd.unscrew();refreshBench();
 if(!R.diagOk){
  setStep("診斷");
  setTimeout(function(){
   if(!inBench())return;
   think("紅線垂著。翻記事本，蓋章診斷。",{stay:true});
   nudgeNotebook();
  },950);
 }else{
  think(R.wired?"燈頭開著。檢查好了就合回去。":"拖紅色線頭，套上金屬柱。",{stay:true});
 }
}
function closeHeadDone(){
 R.headOpen=false;R.headT=0;R.closed=R.wired;snd.close();refreshBench();
 if(R.wired&&R.lit)pullBackToDeliver();
 else if(R.wired){setStep("試燈");think("合好了。按開關試試，亮了再交件。",{stay:true})}
 else think("又合上了。還沒修好，轉開繼續。",{stay:true});
}
/* 蓋對章才算診斷完成；章留在記事本上，回去直接動手接線 */
function rightDiag(btn){
 if(S.day===2){rightDiag2(btn);return}
 if(S.day===3){rightDiag3(btn);return}
 if(S.day===4){rightDiag4(btn);return}
 if(S.day>=5){rightDiagNew(btn);return}
 if(R.diagOk)return;
 R.diagOk=true;snd.good();setStep("修理");
 addClue("診斷：電線鬆脫，電過不去。");
 var fb=$("#diagFeedback");fb.className="ok";
 fb.textContent="蓋好了：電線鬆脫，電過不去。";
 $$(".stampBtn").forEach(function(b){b.disabled=true});
 if(btn)btn.classList.add("stamped");
 setTimeout(function(){
  closeNotebook();
  if(inBench())think("對，就是這裡。拖紅色線頭，套上金屬柱。",{stay:true});
  else{say("hero","對，就是這裡。回去把線接上。");renderAsk()}
 },850);
}
function rightDiag2(btn){
 if(R2.diagOk)return;
 R2.diagOk=true;snd.good();setStep("修理");
 addClue("診斷：並排電池盒裡兩顆同方向，正負極對不上，電過不去。");
 var fb=$("#diagFeedback");fb.className="ok";
 fb.textContent="蓋好了：電池裝反，電過不去。";
 $$(".stampBtn").forEach(function(b){b.disabled=true});
 if(btn)btn.classList.add("stamped");
 refreshRadio();
 setTimeout(function(){
  closeNotebook();
  if(inBench())think("嗯，動手吧。",{stay:true});
  else{say("hero","嗯，回去試試。");renderAsk2()}
 },850);
}
function rightDiag3(btn){
 if(R3.diagOk)return;
 R3.diagOk=true;snd.good();setStep("修理");
 addClue("診斷：多塞的電池壓破電線絕緣皮，裸線相碰短路，電抄近路沒走到馬達。");
 var fb=$("#diagFeedback");fb.className="ok";
 fb.textContent="蓋好了：短路，電抄了近路。";
 $$(".stampBtn").forEach(function(b){b.disabled=true});
 if(btn)btn.classList.add("stamped");
 refreshCar();
 setTimeout(function(){
  closeNotebook();
  if(inBench())think("嗯，動手吧。",{stay:true});
  else{say("hero","嗯，回去試試。");renderAsk3()}
 },850);
}
function rightDiag4(btn){
 if(R4.diagOk)return;
 R4.diagOk=true;snd.good();setStep("修理");
 addClue("診斷：開關接線鬆脫，線頭沒接上端子，電過不去。");
 var fb=$("#diagFeedback");fb.className="ok";
 fb.textContent="蓋好了：開關接線鬆脫，電過不去。";
 $$(".stampBtn").forEach(function(b){b.disabled=true});
 if(btn)btn.classList.add("stamped");
 refreshLamp();
 setTimeout(function(){
  closeNotebook();
  if(inBench())think("嗯，動手吧。",{stay:true});
  else{say("hero","嗯，回去試試。");renderAsk4()}
 },850);
}
function animateHandle(to,dur,cb){
 var from={x:R.handle.x,y:R.handle.y},t0=performance.now();
 (function frame(now){
  var k=clamp((now-t0)/dur,0,1);
  var e=1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);
  if(k>=1)e=1;
  R.handle.x=from.x+(to.x-from.x)*e;
  R.handle.y=from.y+(to.y-from.y)*e;
  drawWire();
  if(k<1)requestAnimationFrame(frame);else if(cb)cb();
 })(t0);
}
function trySnapWire(){
 var d=Math.hypot(R.handle.x-CONTACT.x,R.handle.y-CONTACT.y);
 if(d<54){
  animateHandle(CONTACT,340,function(){
   R.wired=true;R.holdZoom=true;snd.snap();refreshBench();setStep("試燈");
   if(window.__setManualStage)window.__setManualStage(1);
   addClue("紅線接回金屬柱，圈完整了。");
   clickTag("接上了！",74,30);
   setTimeout(function(){ /* 修好後鏡頭拉回，露出開關與燈頭 */
    R.holdZoom=false;refreshBench();
    think("套上了。按開關試試。",{stay:true});
   },780);
  });
 }else{
  animateHandle(HOME,420,null);
  think("線頭垂回去了。送到金屬柱附近。",{stay:true});
 }
}

/* ---- 拖拉（點和拖同一套） ---- */
var drag=null;
function svgPos(e){
 var r=torchEl.getBoundingClientRect();
 return{x:(e.clientX-r.left)/r.width*542,y:(e.clientY-r.top)/r.height*262};
}
function startDrag(mode,e){
 if(S.transitioning||S.phase!=="bench")return;
 ac();
 drag={mode:mode,sx:e.clientX,sy:e.clientY,moved:0,lastX:e.clientX,dir:0,
  headT0:R.headT,touch:e.pointerType==="touch"};
 torchEl.classList.add("dragging");
 try{torchEl.setPointerCapture(e.pointerId)}catch(err){}
}
$("#bodyHit").addEventListener("pointerdown",function(e){startDrag("body",e)});
$("#headHit").addEventListener("pointerdown",function(e){startDrag("head",e)});
$("#wireHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();startDrag("wire",e);
});
$("#switchHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();pressSwitch();
});
torchEl.addEventListener("pointermove",function(e){
 if(!drag)return;
 var dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
 drag.moved=Math.max(drag.moved,Math.hypot(dx,dy));
 if(drag.mode==="body"){
  if(!R.headOpen&&!R.wired){
   var sx=clamp(dx,-36,36),sy=clamp(dy,-22,22);
   torchEl.style.transform="translate(calc(-50% + "+sx+"px),calc(-50% + "+sy
    +"px)) rotate("+(-3+clamp(dx*.14,-5,5)).toFixed(2)+"deg)";
   var vx=e.clientX-drag.lastX;
   if(Math.abs(vx)>7){
    var dir=vx>0?1:-1;
    if(drag.dir&&dir!==drag.dir&&drag.moved>26)shakeOnce();
    drag.dir=dir;
   }
   drag.lastX=e.clientX;
  }
 }else if(drag.mode==="head"){
  if(!R.triedSwitch||R.rattles<1)return;
  R.headT=clamp(drag.headT0+(dx*.9-dy*.7)/230,0,1);
  drawHead();
  if(!R.wired){ /* 轉開的同時鏡頭推近電路 */
   if(R.headT>.55)setZoom(true);
   else if(R.headT<.35)setZoom(false);
  }
 }else if(drag.mode==="wire"){
  if(!R.diagOk||!R.headOpen||R.wired)return;
  var p=svgPos(e),rect=torchEl.getBoundingClientRect();
  var off=drag.touch?Math.round(72*262/Math.max(1,rect.height)):0;
  R.handle.x=clamp(p.x,288,428);
  R.handle.y=clamp(p.y-off,44,212);
  drawWire();
 }
});
function endDrag(e){
 if(!drag)return;
 var d=drag;drag=null;
 torchEl.classList.remove("dragging");
 if(d.mode==="body"){
  torchEl.style.transform="";
  if(d.moved<10&&!R.headOpen&&!R.wired)shakeOnce();
 }else if(d.mode==="head"){
  if(!R.triedSwitch||R.rattles<1){
   think("先按開關、搖一搖，再開燈頭。",{stay:true});
   R.headT=R.headOpen?1:0;drawHead();refreshBench();return;
  }
  if(d.moved<10){ /* 輕點不開蓋：拖著燈頭轉 */
   think("嗯，拖著燈頭轉。",{stay:true});
   R.headT=R.headOpen?1:0;drawHead();refreshBench();return;
  }
  if(R.headT>.5&&!R.headOpen)openHeadDone();
  else if(R.headT<.5&&R.headOpen)closeHeadDone();
  else{R.headT=R.headOpen?1:0;drawHead();refreshBench()}
 }else if(d.mode==="wire"){
  if(!R.diagOk){think("先翻記事本，蓋章診斷。",{stay:true});nudgeNotebook();animateHandle(HOME,380,null);return}
  if(R.headOpen&&!R.wired)trySnapWire();
 }
}
torchEl.addEventListener("pointerup",endDrag);
torchEl.addEventListener("pointercancel",endDrag);
$("#wireHit").addEventListener("keydown",function(e){
 if(!R.diagOk||!R.headOpen||R.wired)return;
 var step=e.shiftKey?16:7,moved=true;
 if(e.key==="ArrowLeft")R.handle.x-=step;
 else if(e.key==="ArrowRight")R.handle.x+=step;
 else if(e.key==="ArrowUp")R.handle.y-=step;
 else if(e.key==="ArrowDown")R.handle.y+=step;
 else if(e.key==="Enter"){e.preventDefault();trySnapWire();return}
 else moved=false;
 if(moved){e.preventDefault();
  R.handle.x=clamp(R.handle.x,288,428);R.handle.y=clamp(R.handle.y,44,212);drawWire()}
});

/* ---- 交件、客人自動離開、傍晚結算 ---- */
/* 交件後客人自己走：開心道謝 → 抱著修好的東西走到門口（風鈴響、翻打烊牌、
   天色變傍晚）→ 走出店門消失。全程不用玩家操作，之後才引導結算。 */
function guestLeaves(o){
 setTimeout(function(){
  spriteOut(o.sprite,o.mount);
  mood(A[o.who],"happy");
  say(o.who,o.farewell);
  setTimeout(function(){
   if(o.item){ /* 修好的東西被客人抱走 */
    o.item.style.transition="opacity .5s ease";o.item.style.opacity="0";
    setTimeout(function(){
     o.item.classList.remove("placed","lit","playing");
     o.item.style.opacity="";o.item.style.transition="";
    },560);
   }
   o.img.src=assetUrl(o.walkSrc);spriteScale(o.who,"walk");
   o.sprite.style.setProperty("--dur",o.walkDur);
   o.sprite.classList.remove("once");
   spriteIn(o.sprite,o.mount);
   animateGuest(o.who,.5,o.doorMs,function(){ /* 走到門邊：風鈴響，翻牌打烊，天色暗下來 */
    snd.chime();ringChime();
    var sign=$("#shopSign");sign.textContent="打烊了";sign.classList.remove("open");sign.classList.add("closed");
    frame.classList.add("evening");setStep("打烊");
    say("hero",o.doorLine);
    animateGuest(o.who,0,o.outMs,function(){
     spriteOut(o.sprite,o.mount);
     o.onGone();
    });
   });
  },o.pauseMs);
 },o.jumpMs);
}
/* 客人走後引導當天結算：先收發現卡，再翻記事本結算（記事本自己跳兩下） */
function closeShopEvening(day){
 if(startHiddenGuest(day))return; /* 打烊前偶有隱藏客人，修完再回來結算 */
 S.phase="evening"+(day===1?"":day);setStep("收工");
 frame.classList.add("night"); /* 人走了，店入夜，只剩檯燈 */
 say("hero",day===13?"鈴伯走了，招牌還亮著，巷子暗下來店裡暖暖的。把今天的發現收好，再翻記事本結算。"
  :"客人走了，巷子暗下來，店裡只剩檯燈亮著。把今天的發現收好，再翻記事本結算。");
 clearChoices();
 addChoice("看看發現卡",function(){
  if(day===1)fillDiscovery1();
  if(day===2)fillDiscovery2();
  if(day===3)fillDiscovery3();
  if(day===4)fillDiscovery4();
  if(day===5)fillDiscovery5();
  if(day===6)fillDiscovery6();
  if(day===7)fillDiscovery7();
  if(day===8)fillDiscovery8();
  if(day===9)fillDiscovery9();
  if(day===10)fillDiscovery10();
  if(day===11)fillDiscovery11();
  if(day===12)fillDiscovery12();
  if(day===13)fillDiscovery13();
  if(day===14)fillDiscovery14();
  if(day===15)fillDiscovery15();
  if(day===16)fillDiscovery16();
  if(day===17)fillDiscovery17();
  if(day===18)fillDiscovery18();
  if(day===19)fillDiscovery19();
  if(day===20)fillDiscovery20();
  $("#discoveryOverlay").classList.add("show");snd.good();
 },{primary:true});
}
function nudgeCounterNotebook(){
 var b=$("#counterNotebookBtn");
 b.classList.remove("nudge");void b.offsetWidth;b.classList.add("nudge");
 setTimeout(function(){b.classList.remove("nudge")},2200);
}
function deliver(){
 if(S.done)return;
 assertGuestAtCounter("xiaoman");
 S.done=true;S.phase="leaving";setStep("交件");snd.good();
 torchEl.style.transform="";
 var t=$("#torchBtn");t.classList.add("placed","lit");
 mood(A.xiaoman,"happy");
 var sprite=$("#xiaomanSprite"),img=$("#xiaomanSpriteImg");
 img.src=assetUrl(__I[24]);spriteScale("xiaoman","jump");
 sprite.style.setProperty("--dur","1.28s");
 sprite.classList.add("once");
 spriteIn(sprite,$("#xiaomanMount"));
 say("xiaoman","亮了！真的亮了！今晚握著它，我就不怕黑了。謝謝你！");
 clearChoices();
 guestLeaves({who:"xiaoman",wrap:$("#xiaomanWrap"),sprite:sprite,img:img,
  mount:$("#xiaomanMount"),item:t,walkSrc:assetUrl(__I[25]),walkDur:"1.6s",
  fromClass:"to-counter",doorClass:"leave-to-door",outClass:"leave-out",
  jumpMs:2400,pauseMs:1250,doorMs:2400,outMs:2200,
  farewell:"謝謝你！那我先回家準備露營啦，掰掰！",
  doorLine:"風鈴輕輕響——小滿抱著亮亮的手電筒，走出店門。",
  onGone:function(){closeShopEvening(1)}});
}
$("#discoveryBtn").addEventListener("click",function(){
 snd.pop();$("#discoveryOverlay").classList.remove("show");
 var day=S.day,suf=day===1?"":day;
 S["discoverySeen"+suf]=true;S.phase="settle"+suf;
 say("hero",DAY_LABEL[day]+"收工。翻櫃檯上的記事本，把今天結算好。");
 clearChoices();
 addChoice("翻記事本結算",openNotebook,{primary:true});
 nudgeCounterNotebook();
});
var DAY_LABEL={1:"第一天",2:"第二天",3:"第三天",4:"第四天",5:"第五天",6:"第六天",7:"第七天",8:"第八天",9:"第九天",10:"第十天",11:"第十一天",12:"第十二天",13:"第十三天",14:"第十四天",15:"第十五天",16:"第十六天",17:"第十七天",18:"第十八天",19:"第十九天",20:"第二十天"};
/* 發現卡電路圖：每一張都是走得完的一圈，零件、電線、標籤不互相壓住 */
var DV={
 w:function(d,c){return '<path d="'+d+'" fill="none" stroke="'+(c||"#43301f")+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'},
 t:function(x,y,t,s,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||"middle")+'" font-size="'+(s||14)+'" font-weight="900" fill="#43301f" stroke="#fffaf0" stroke-width="4" paint-order="stroke">'+t+"</text>"},
 bat:function(x,y,h){h=h||26;return '<rect x="'+(x-6)+'" y="'+(y-h-7)+'" width="12" height="9" rx="2.5" fill="#c7ccd0" stroke="#7d8489" stroke-width="2"/><rect x="'+(x-15)+'" y="'+(y-h)+'" width="30" height="'+(h*2)+'" rx="6" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3"/>'
  +'<path d="M'+(x-5)+" "+(y-h+13)+"h10m-5-5v10M"+(x-5)+" "+(y+h-10)+'h10" stroke="#7a5d14" stroke-width="2.8" stroke-linecap="round"/>'},
 batH:function(x,y){return '<g transform="rotate(90 '+x+" "+y+')">'+DV.bat(x,y,34)+"</g>"},
 bulb:function(x,y,on,r){r=r||17;return (on===1?'<circle cx="'+x+'" cy="'+y+'" r="'+(r+8)+'" fill="#ffd65c" opacity=".5"/>':"")+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(on===1?"#ffe98a":on?"#efe0b0":"#cfc8b8")+'" stroke="'+(on?"#e08a1e":"#8a7d68")+'" stroke-width="3"/>'
  +'<path d="M'+(x-6)+" "+(y+8)+"l3-14 3 8 3-8 3 14"+'" fill="none" stroke="'+(on?"#e08a1e":"#8a7d68")+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'},
 mot:function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="19" fill="#c7ccd0" stroke="#7d8489" stroke-width="3"/>'+'<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="12.5" font-weight="900" fill="#43301f">馬達</text>'},
 sw:function(x,y,v){return '<g transform="translate('+x+" "+y+")"+(v?" rotate(90)":"")+'"><rect x="-14" y="-9" width="28" height="18" rx="5" fill="#b02a1a" stroke="#6d1a0e" stroke-width="2.5"/><rect x="-8" y="-5" width="9" height="10" rx="3" fill="#fff6e0"/></g>'},
 fuse:function(x,y){return '<rect x="'+(x-19)+'" y="'+(y-8)+'" width="38" height="16" rx="5" fill="#dff1ef" stroke="#7fa9a5" stroke-width="2.5"/><rect x="'+(x-22)+'" y="'+(y-9)+'" width="10" height="18" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2"/><rect x="'+(x+12)+'" y="'+(y-9)+'" width="10" height="18" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2"/><path d="M'+(x-12)+" "+y+'h24" stroke="#b02a1a" stroke-width="2.4"/>'},
 /* 並聯：左邊電池，上下兩條幹線，中間各走各的路 */
 rails:function(bx,xs,top){return DV.w("M"+bx+" 40V"+top+"H"+xs[xs.length-1]+"V122H"+bx+"V98")+xs.slice(0,-1).map(function(x){return DV.w("M"+x+" "+top+"V122")}).join("")+DV.bat(bx,72)}
};
function discPic(day){
 var D=DV,s="";
 if(day===5)s=D.w("M52 100H268V34H52Z")+D.bulb(160,34,1,21)+D.batH(112,100)+D.batH(204,100)+D.t(160,146,"首尾相接，力氣相加",15);
 if(day===6)s=D.rails(48,[150,240],24)+D.sw(150,98,true)+D.sw(240,98,true)+D.bulb(150,56,1)+D.bulb(240,56,0)+D.t(173,61,"客廳",14,"start")+D.t(263,61,"臥房",14,"start")+D.t(160,146,"各走各的路，各有開關",15);
 if(day===14)s=D.rails(48,[150,240],24)+D.mot(150,73)+D.mot(240,73)+D.t(195,78,"＋",20)+D.t(160,146,"兩個馬達，用掉兩倍的電",15);
 if(day===16)s=D.w("M24 44V34H138V112H24V92")+D.bat(24,68,20)+D.bulb(66,34,1,15)+D.bulb(108,34,2,15)+D.t(82,140,"串聯：一亮一暗",14)
  +D.w("M190 44V34H292V112H190V92M242 34V112")+D.bat(190,68,20)+D.bulb(242,72,1,15)+D.bulb(292,72,1,15)+D.t(240,140,"並聯：一樣亮",14);
 if(day===17)s=D.w("M56 40V30H264V108H56V98")+D.bat(56,72)+D.bulb(160,30,1,21)+D.sw(264,70,true)+D.t(80,76,"一顆電池",14,"start")+D.t(248,75,"床邊開關",14,"end")+D.t(160,146,"夠亮，不刺眼",15);
 if(day===18)s=D.rails(48,[150,240],24)+D.sw(150,98,true)+D.sw(240,98,true)+D.bulb(150,56,1)+D.bulb(240,56,0)+D.t(173,61,"左燈",14,"start")+D.t(263,61,"右燈",14,"start")+D.t(160,146,"關一盞，另一盞還亮",15);
 if(day===19)s=D.rails(34,[202,256],32)+D.fuse(86,32)+D.sw(146,32)+D.bulb(202,78,1,15)+D.bulb(256,78,1,15)+D.t(86,16,"保險絲",13.5)+D.t(146,16,"開關",13.5)+D.t(174,83,"招牌",13.5,"end")+D.t(283,83,"檯燈",13.5,"start")+D.t(160,146,"保險絲守在入口",15);
 if(day===20)s=shareDiagramSvg();
 if(s)$("#discoverySvg").innerHTML=s;
 $("#discoverySvg").setAttribute("viewBox",day===20?"30 66 710 400":"0 0 320 150");
}
/* 第一天發現卡是 HTML 預設內容；被其他天改寫後，跳回第一天要還原 */
var DISCOVERY1={title:$("#discoveryTitle").textContent,
 svg:$("#discoverySvg").innerHTML,body:$("#discoveryBody").innerHTML};
function fillDiscovery1(){
 $("#discoveryTitle").textContent=DISCOVERY1.title;
 $("#discoveryOverlay").setAttribute("aria-label","發現卡："+DISCOVERY1.title);
 $("#discoverySvg").innerHTML=DISCOVERY1.svg;
 $("#discoveryBody").innerHTML=DISCOVERY1.body;
 discPic(1);
}
/* ================= 第二天：陳奶奶的收音機 ================= */
function startDay2(){
 if(S.day!==1||S.transitioning)return;
 if(previewStop(2))return;
 setClosing(false);
 S.day=2;S.phase="chime2";S.asked2={};S.clues=[];
 R2={triedKnob:false,shook:false,coverT:0,coverOpen:false,diagOk:false,flipped:false,
  battState:"inRev",battPos:{x:575,y:617},battRot:0,fixed:false,playing:false,closed:false};
 $("#dayTag").textContent="第二天 · 修復小店";setStep("開店");
 frame.classList.remove("evening","night"); /* 睡一覺，天亮了 */
 var sign=$("#shopSign");sign.textContent="準備中";sign.classList.remove("open","closed");
 var xw=$("#xiaomanWrap"); /* 小滿昨天已經回家，回到左邊入口外 */
 xw.className="charWrap";guestT.xiaoman=0;applyGuestTransforms();
 var ximg=$("#xiaomanSpriteImg");ximg.src=assetUrl(__I[25]);spriteScale("xiaoman","walk");
 $("#xiaomanSprite").style.setProperty("--dur","1.6s");
 $("#torchBtn").classList.remove("placed","lit");
 $("#radioBtn").classList.remove("placed","playing");
 var gw=$("#grannyWrap");
 gw.className="charWrap";guestT.granny=0;applyGuestTransforms();
 var gimg=$("#grannySpriteImg");gimg.src=assetUrl(__I[13]);spriteScale("granny","walk");
 $("#grannySprite").style.setProperty("--dur","1.8s");
 mood(A.granny,"worry");
 snd.chime();
 say("hero","第二天早上。昨天那孩子抱著手電筒，笑得好開心。……還有十九天。搖風鈴，開店。");
 clearChoices();
}
function grannyEnter(){
 S.phase="entering2";snd.bell();setStep("接待");
 say("hero","鈴響了——有人抱著東西，從右邊慢慢走進店裡。");
 var sprite=$("#grannySprite"),mount=$("#grannyMount");
 mood(A.granny,"worry");
 spriteIn(sprite,mount);
 animateGuest("granny",.5,3000,function(){ /* 走進來停頓，看看店內 */
  spriteOut(sprite,mount);
  mood(A.granny,"wait");
  A.granny.gazeTX=-0.9;A.granny.gazeTY=-0.05;A.granny.gazeAt=performance.now()+1200;
  say("granny","早啊……開店了嗎？我把收音機帶來了。");
  setTimeout(function(){
   A.granny.gazeTX=-0.3;A.granny.gazeAt=performance.now()+800;
   mood(A.granny,"worry");
   spriteIn(sprite,mount);
   animateGuest("granny",1,2800,function(){ /* 走到櫃檯前中央停下 */
    spriteOut(sprite,mount);
    mood(A.granny,"worry");
    setTimeout(function(){
     $("#radioBtn").classList.add("placed");snd.pop();
     S.phase="ask2";
     say("granny","這台收音機不響了。每天早上聽晨間節目，今天一點聲音都沒有。");
     renderAsk2();
    },700);
   });
  },1700);
 });
}
var QUESTIONS2=[
 {id:"when",q:"什麼時候開始不響的？",
  a:"昨天換了新電池，換完就不響了。換之前每天早上都好好的。",
  clue:"換了新電池之後才不響，換之前正常——問題可能出在換電池這一步。"},
 {id:"battery",q:"電池是新的嗎？",
  a:"樓下雜貨店剛買的，兩顆一起換。眼睛不好，我摸索著裝的，也不知道裝對沒有。",
  clue:"兩顆全新電池，陳奶奶摸索著自己裝的——方向可能裝錯。"},
 {id:"why",q:"為什麼不買新的？",
  a:"這是老伴留下的，聲音我聽習慣了。每天早上聽晨間節目，像他還坐在旁邊。買新的，也不是這個聲音。",
  clue:"老伴留下的收音機，聲音聽習慣了，不想換新的。"}
];
function renderAsk2(){
 clearChoices();
 QUESTIONS2.forEach(function(it){
  addChoice((S.asked2[it.id]?"✓ ":"")+it.q,function(){
   S.asked2[it.id]=true;addClue(it.clue);
   say("granny",it.a);renderAsk2();
  },{disabled:!!S.asked2[it.id],done:!!S.asked2[it.id]});
 });
 var n=Object.keys(S.asked2).length;
 addChoice(n<2?"先問兩個問題（"+n+"/2）":((R2.triedKnob||R2.coverOpen)?"回到工作檯繼續":"拿起收音機檢查"),
  function(){if(n>=2)enterBench()},{primary:true,disabled:n<2});
}
$("#radioBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady2")deliver2();
 else if(S.phase==="deliverReady8")deliver8();
 else if(S.phase==="deliverReady15")deliver15();
 else if(S.phase==="ask2"&&Object.keys(S.asked2).length>=2)enterBench();
 else if(S.phase==="ask8"&&Object.keys(S.asked8).length>=2)enterBench();
 else if(S.phase==="ask15"&&Object.keys(S.asked15).length>=2)enterBench();
 else if(S.phase==="ask2"||S.phase==="ask8"||S.phase==="ask15")say("hero","先問清楚症狀，再拿起來看。");
});

/* ---- 工作檯收音機：直接操作物件，形狀與正負極標示引導 ---- */
var radioEl=$("#benchRadio"),coverG=$("#radioCoverG"),battG=$("#battRevG");
var BATT_SLOT={x:575,y:617},BATT_TRAY={x:700,y:815};
/* 收音機錨點：背面電池倉心，放大鎖定此處 */
var RADIO_ANCHOR={x:.50,y:.65};
function drawBatt(){
 battG.style.left=(R2.battPos.x/10)+"%";
 battG.style.top=(R2.battPos.y/9.49)+"%";
 battG.style.transform="translate(-50%,-50%) rotate("+R2.battRot.toFixed(1)+"deg)";
 var bh=$("#battHit");
 bh.style.left=(R2.battPos.x/10)+"%";
 bh.style.top=(R2.battPos.y/9.49)+"%";
}
function drawCover(){
 var t=R2.coverT;
 var ch=$("#radioCoverHit");
 /* 蓋子停放點：電池倉左下方（倉心左下、避開右下電池托盤與拖出路徑），
    電池從倉裡拖到托盤全程不經過蓋子；放大取景內仍完整可見可點回 */
 var tr="translate("+(-35*t).toFixed(1)+"%,"+(118*t).toFixed(1)+"%) rotate("+(-8*t).toFixed(2)+"deg)";
 ch.style.transform=tr;
 coverG.style.transform=tr;
 radioEl.classList.toggle("coverOpen",R2.coverOpen);
}
var radioCamTimer=null;
function radioCamScale(){
 var bayW=radioEl.offsetWidth*.34; /* 電池倉寬 */
 return clamp(Math.min(bench.clientWidth*.80,330)/Math.max(1,bayW),1.3,1.7);
}
function setRadioZoom(on){
 var was=bench.classList.contains("radio-zoom");
 bench.classList.add("cam-anim");void bench.offsetWidth;
 bench.classList.toggle("radio-zoom",on);
 if(on)anchorCam(radioEl,RADIO_ANCHOR.x,RADIO_ANCHOR.y,radioCamScale(),.44,0);
 else clearCam(radioEl,-1);
 clearTimeout(radioCamTimer);
 radioCamTimer=setTimeout(function(){bench.classList.remove("cam-anim");checkBenchTargets()},1180);
 if(was!==on)scheduleTargetCheck();
}
function refreshRadio(){
 drawCover();drawBatt();
 $("#battHit").style.display=(R2.coverOpen&&!R2.fixed)?"block":"none";
 radioEl.classList.toggle("playing",R2.playing);
 radioEl.classList.toggle("flipped",R2.flipped);
 radioEl.setAttribute("aria-label",R2.flipped?"工作檯上的收音機（背面，電池倉）":"工作檯上的收音機（正面）");
 var tag=$("#flipTag");
 var showTag=S.day===2&&inBench()&&((!R2.flipped&&R2.triedKnob&&R2.shook&&!R2.fixed)
  ||(R2.flipped&&!R2.coverOpen));
 tag.classList.toggle("show",showTag);
 tag.textContent=R2.flipped?"翻回正面":"翻面";
 tag.setAttribute("aria-label",R2.flipped?"把收音機翻回正面":"把收音機翻到背面");
 setRadioZoom(R2.flipped&&R2.coverOpen);
}
function flipRadio(toBack){
 if(R2.flipped===toBack)return;
 R2.flipped=toBack;snd.unscrew();
 refreshRadio();
 think(toBack?(R2.coverOpen?benchHint2():"背面。")
  :(R2.fixed&&R2.closed?"蓋好了。轉開關試試。":"正面。"),{stay:true});
 scheduleTargetCheck();
}
$("#flipTag").addEventListener("click",function(){ac();flipRadio(!R2.flipped)});
/* 第二天起減少引導：只留短短的觀察式思考，不說故障在哪、不逐步下指令，
   讓玩家自己看物件（正負極標示、翻面牌、記事本跳動）判斷。 */
function benchHint2(){
 if(!R2.flipped&&R2.triedKnob&&R2.shook&&!R2.fixed)return "嗯……正面好像沒什麼。";
 if(R2.flipped&&!R2.coverOpen&&!R2.fixed)return "背面。";
 if(R2.coverOpen&&!R2.diagOk)return "嗯……好像哪裡怪怪的。";
 if(R2.coverOpen&&R2.battState==="inRev")return "嗯，動手吧。";
 if(R2.battState==="outRev")return "轉個方向看看？";
 if(R2.battState==="outOk")return "嗯，這樣呢？";
 if(R2.fixed&&R2.coverOpen)return "裝好了。把電池蓋合回去。";
 if(R2.fixed&&R2.closed)return "蓋好了。轉開關試試。";
 return "嗯，先看看。";
}
function checkInspect2(){
 if(R2.triedKnob&&R2.shook&&!R2.coverOpen){
  setStep("翻面");
  think("嗯……安安靜靜的。",{stay:true});
  refreshRadio();
 }
}
function shakeRadio(){
 snd.close();R2.shook=true;
 radioEl.classList.remove("shaking");void radioEl.offsetWidth;radioEl.classList.add("shaking");
 clickTag("沒什麼聲音……",30,28);
 addClue("搖收音機沒有鬆動聲，裡面裝得很緊。");
 think("嗯，沒什麼聲音。");
 checkInspect2();
}
function pressKnob(){
 if(S.transitioning||S.phase!=="bench2"||R2.flipped)return;
 ac();
 if(R2.fixed&&R2.closed){
  if(R2.playing)return;
  R2.playing=true;snd.radio();refreshRadio();
  clickTag("♪ 有聲音了！",72,24);
  think("有聲音了。",{stay:true});
  setTimeout(pullBackToDeliver2,1900);
  return;
 }
 if(R2.fixed&&R2.coverOpen){think("還沒蓋好。把電池蓋合回去。",{stay:true});return}
 R2.triedKnob=true;snd.dead();
 clickTag("喀——沒聲音",78,24);
 addClue("轉開關旋鈕完全沒聲音，連沙沙聲都沒有。");
 think("嗯，沒聲音。");
 checkInspect2();
}
function openCoverDone(){
 R2.coverOpen=true;R2.coverT=1;R2.closed=false;snd.unscrew();refreshRadio();
 if(!R2.diagOk){
  setStep("診斷");
  setTimeout(function(){
   if(!inBench())return;
   think("嗯……好像哪裡怪怪的。",{stay:true});
   nudgeNotebook();
  },1050);
 }else{
  think(benchHint2(),{stay:true});
 }
 scheduleTargetCheck();
}
function closeCoverDone(){
 R2.coverOpen=false;R2.coverT=0;R2.closed=R2.fixed;snd.close();refreshRadio();
 if(R2.fixed){
  setStep("試聽");think("蓋好了。翻回正面，轉開關試試。",{stay:true});
  setTimeout(function(){if(inBench()&&R2.fixed&&R2.closed)flipRadio(false)},750);
 }
 else think("嗯，還沒好。",{stay:true});
}
function animateBatt(toPos,toRot,dur,cb){
 var from={x:R2.battPos.x,y:R2.battPos.y},fromRot=R2.battRot,t0=performance.now();
 (function frame(now){
  var k=clamp((now-t0)/dur,0,1),e=1-Math.pow(1-k,3);
  R2.battPos.x=from.x+(toPos.x-from.x)*e;
  R2.battPos.y=from.y+(toPos.y-from.y)*e;
  R2.battRot=fromRot+(toRot-fromRot)*e;
  drawBatt();
  if(k<1)requestAnimationFrame(frame);else if(cb)cb();
 })(t0);
}
function flipBatt(){
 if(R2.battState!=="outRev")return;
 snd.pop();
 animateBatt(R2.battPos,180,460,function(){
  R2.battState="outOk";
  think("嗯，這樣呢？",{stay:true});
 });
}
function snapBatt(){
 animateBatt(BATT_SLOT,180,380,function(){
  R2.battState="inOk";R2.fixed=true;snd.snap();refreshRadio();setStep("蓋上電池蓋");
  if(window.__setManualStage)window.__setManualStage(2);
  addClue("電池轉正裝回：並排盒裡兩顆正反相對，凸頭（＋）接平底（－），串聯通了。");
  clickTag("好了！",50,26);
  think("裝好了。把電池蓋合回去。",{stay:true});
 });
}
function pullBackToDeliver2(){
 if(S.phase!=="bench2")return;
 S.phase="deliverReady2";setStep("交件");
 think("聲音回來了。",{stay:true});
 transitionToDialogue(function(){
  bench.classList.remove("radio-zoom");
  assertGuestAtCounter("granny");
  $("#radioBtn").classList.add("placed","playing");
  say("hero","修好了，聲音回來了。");
  clearChoices();
  addChoice("把收音機推回去給陳奶奶",deliver2,{primary:true});
 });
}
/* 拖拉（點和拖同一套） */
var drag2=null;
function radioSvgPos(e){
 var r=radioEl.getBoundingClientRect();
 return{x:(e.clientX-r.left)/r.width*1000,y:(e.clientY-r.top)/r.height*949};
}
function startDrag2(mode,e){
 if(S.transitioning||S.phase!=="bench2")return;
 ac();
 drag2={mode:mode,sx:e.clientX,sy:e.clientY,moved:0,lastX:e.clientX,dir:0,
  coverT0:R2.coverT,batt0:{x:R2.battPos.x,y:R2.battPos.y},
  grab:radioSvgPos(e),touch:e.pointerType==="touch"};
 radioEl.classList.add("dragging");
 try{radioEl.setPointerCapture(e.pointerId)}catch(err){}
}
$("#radioBodyHit").addEventListener("pointerdown",function(e){startDrag2("body",e)});
$("#radioCoverHit").addEventListener("pointerdown",function(e){startDrag2("cover",e)});
$("#battHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();startDrag2("batt",e);
});
$("#radioKnobHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();pressKnob();
});
radioEl.addEventListener("pointermove",function(e){
 if(!drag2)return;
 var dx=e.clientX-drag2.sx,dy=e.clientY-drag2.sy;
 drag2.moved=Math.max(drag2.moved,Math.hypot(dx,dy));
 if(drag2.mode==="body"){
  if(!R2.coverOpen&&!R2.flipped){
   var sx=clamp(dx,-32,32),sy=clamp(dy,-18,18);
   var ry=(R2.triedKnob&&R2.shook)?clamp(dx*.38,-30,30):0;
   radioEl.style.transform="translate(calc(-50% + "+sx+"px),calc(-50% + "+sy
    +"px)) rotate("+(-1+clamp(dx*.12,-4,4)).toFixed(2)+"deg) rotateY("+ry.toFixed(1)+"deg)";
   var vx=e.clientX-drag2.lastX;
   if(Math.abs(vx)>7){
    var dir=vx>0?1:-1;
    if(drag2.dir&&dir!==drag2.dir&&drag2.moved>26&&!R2.shook)shakeRadio();
    drag2.dir=dir;
   }
   drag2.lastX=e.clientX;
  }
 }else if(drag2.mode==="cover"){
  if(!R2.triedKnob||!R2.shook)return;
  R2.coverT=clamp(drag2.coverT0+(dy*.9-dx*.5)/170,0,1);
  drawCover();
  if(R2.coverT>.55)setRadioZoom(true);
  else if(R2.coverT<.35&&!R2.coverOpen)setRadioZoom(false);
 }else if(drag2.mode==="batt"){
  if(!R2.diagOk||!R2.coverOpen||R2.fixed)return;
  var p=radioSvgPos(e);
  var off=drag2.touch?26:0;
  R2.battPos.x=clamp(drag2.batt0.x+(p.x-drag2.grab.x),400,860);
  R2.battPos.y=clamp(drag2.batt0.y+(p.y-drag2.grab.y)-off*1.3,520,880);
  drawBatt();
 }
});
function endDrag2(e){
 if(!drag2)return;
 var d=drag2;drag2=null;
 radioEl.classList.remove("dragging");
 var dx=e.clientX-d.sx,dy=e.clientY-d.sy;
 if(d.mode==="body"){
  radioEl.style.transform="";
  if(!R2.flipped&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.3){
   if(R2.triedKnob&&R2.shook)flipRadio(true);
   else think("嗯，再看看。",{stay:true});
  }
  else if(d.moved<10&&!R2.coverOpen&&!R2.flipped)shakeRadio();
  else refreshRadio();
 }else if(d.mode==="cover"){
  if(!R2.triedKnob||!R2.shook){
   think("嗯，再看看。",{stay:true});
   R2.coverT=R2.coverOpen?1:0;drawCover();refreshRadio();return;
  }
  if(d.moved<10){ /* 輕點不開蓋：拖著電池蓋 */
   think("嗯，拖著電池蓋。",{stay:true});
   R2.coverT=R2.coverOpen?1:0;drawCover();refreshRadio();return;
  }
  if(R2.coverT>.5&&!R2.coverOpen)openCoverDone();
  else if(R2.coverT<.5&&R2.coverOpen)closeCoverDone();
  else{R2.coverT=R2.coverOpen?1:0;drawCover();refreshRadio()}
 }else if(d.mode==="batt"){
  if(!R2.diagOk){
   think("嗯……",{stay:true});nudgeNotebook();
   animateBatt(BATT_SLOT,0,380,null);return;
  }
  if(R2.fixed||!R2.coverOpen)return;
  if(R2.battState==="inRev"){
   var dist=Math.hypot(R2.battPos.x-BATT_SLOT.x,R2.battPos.y-BATT_SLOT.y);
   if(dist>72){
    R2.battState="outRev";snd.pop();
    animateBatt(BATT_TRAY,0,420,function(){
     think("轉個方向看看？",{stay:true});
    });
   }else{
    animateBatt(BATT_SLOT,0,360,function(){
     think("嗯，還差一點。",{stay:true});
    });
   }
  }else if(R2.battState==="outRev"){
   if(d.moved<10||(dy<-64&&Math.abs(dy)>Math.abs(dx))){flipBatt();return}
   animateBatt(BATT_TRAY,0,360,function(){
    think("轉個方向看看？",{stay:true});
   });
  }else if(R2.battState==="outOk"){
   var dSlot=Math.hypot(R2.battPos.x-BATT_SLOT.x,R2.battPos.y-BATT_SLOT.y);
   if(dSlot<96)snapBatt();
   else animateBatt(BATT_TRAY,180,380,function(){
    think("嗯，再靠近一點。",{stay:true});
   });
  }
 }
}
radioEl.addEventListener("pointerup",endDrag2);
radioEl.addEventListener("pointercancel",endDrag2);
$("#battHit").addEventListener("keydown",function(e){
 if(e.key!=="Enter"&&e.key!==" ")return;
 e.preventDefault();
 if(!R2.diagOk){think("嗯……",{stay:true});nudgeNotebook();return}
 if(R2.battState==="inRev"){
  R2.battState="outRev";
  animateBatt(BATT_TRAY,0,420,function(){think("轉個方向看看？",{stay:true})});
 }else if(R2.battState==="outRev")flipBatt();
 else if(R2.battState==="outOk")snapBatt();
});
/* ---- 交件、發現卡、結算 ---- */
function fillDiscovery2(){
 $("#discoveryTitle").textContent="正負極";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：正負極");
 $("#discoverySvg").innerHTML=
  '<rect x="86" y="26" width="148" height="96" rx="12" fill="#fdf3dd" stroke="#a06a35" stroke-width="3.5"/>'
  +'<rect x="104" y="44" width="44" height="62" rx="8" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3.5"/>'
  +'<rect x="104" y="44" width="44" height="18" rx="8" fill="#e2703a"/>'
  +'<rect x="118" y="34" width="16" height="11" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="126" y="86" text-anchor="middle" font-size="20" font-weight="900" fill="#7a5d14">＋</text>'
  +'<text x="126" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#7a5d14">－</text>'
  +'<rect x="172" y="44" width="44" height="62" rx="8" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3.5"/>'
  +'<rect x="172" y="88" width="44" height="18" rx="8" fill="#e2703a"/>'
  +'<rect x="186" y="105" width="16" height="11" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="194" y="66" text-anchor="middle" font-size="16" font-weight="900" fill="#7a5d14">－</text>'
  +'<text x="194" y="86" text-anchor="middle" font-size="20" font-weight="900" fill="#7a5d14">＋</text>'
  +'<path d="M112 114 h96" stroke="#d9a94e" stroke-width="6" stroke-linecap="round"/>'
  +'<text x="160" y="142" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">正反安裝，串成一串</text>';
 $("#discoveryBody").innerHTML="電池凸起的那頭是<strong>正極（＋）</strong>，平平的那頭是<strong>負極（－）</strong>。"
  +"兩顆串聯時要<strong>正反安裝</strong>：一顆凸頭朝上、另一顆朝下，正極接負極串成一串。兩顆同方向，電就過不去——轉個方向就好。";
 discPic(2);
}
function deliver2(){
 if(S.done2)return;
 assertGuestAtCounter("granny");
 S.done2=true;S.phase="leaving2";setStep("交件");snd.good();
 radioEl.style.transform="";
 var rb=$("#radioBtn");rb.classList.add("placed","playing");
 mood(A.granny,"happy");
 var sprite=$("#grannySprite"),img=$("#grannySpriteImg");
 img.src=assetUrl(__I[12]);spriteScale("granny","jump");
 sprite.style.setProperty("--dur","1.5s");
 sprite.classList.add("once");
 spriteIn(sprite,$("#grannyMount"));
 say("granny","有聲音了……就是這個聲音。你爺爺以前也是這樣，修到有聲音才肯收工。謝謝你，孩子。");
 clearChoices();
 guestLeaves({who:"granny",wrap:$("#grannyWrap"),sprite:sprite,img:img,
  mount:$("#grannyMount"),item:rb,walkSrc:assetUrl(__I[13]),walkDur:"1.8s",
  fromClass:"g-to-counter",doorClass:"g-leave-to-door",outClass:"g-leave-out",
  jumpMs:2900,pauseMs:1350,doorMs:2800,outMs:2600,
  farewell:"那我慢慢走回家。明天早上，收音機陪我吃早餐。",
  doorLine:"風鈴輕輕響——陳奶奶抱著收音機，慢慢走出店門。",
  onGone:function(){closeShopEvening(2)}});
}

/* ================= 第三天：阿哲的玩具車 ================= */
function startDay3(){
 if(S.day!==2||S.transitioning)return;
 if(previewStop(3))return;
 setClosing(false);
 S.day=3;S.phase="chime3";S.asked3={};S.clues=[];
 R3={triedSwitch:false,shellT:0,shellOpen:false,diagOk:false,
  redPos:{x:180,y:138},blackPos:{x:292,y:258},redSep:false,blackSep:false,
  redTaped:false,blackTaped:false,fixed:false,tested:false,running:false,closed:false,
  battOut:false,battPos:{x:338,y:200},
  tapePos:{x:235,y:486},tapeParked:true};
 $("#dayTag").textContent="第三天 · 修復小店";setStep("開店");
 frame.classList.remove("evening","night");
 var sign=$("#shopSign");sign.textContent="準備中";sign.classList.remove("open","closed");
 var gw=$("#grannyWrap");gw.className="charWrap";guestT.granny=0;
 var gimg=$("#grannySpriteImg");gimg.src=assetUrl(__I[13]);spriteScale("granny","walk");
 $("#grannySprite").style.setProperty("--dur","1.8s");
 $("#radioBtn").classList.remove("placed","playing");
 $("#carBtn").classList.remove("placed");
 var aw=$("#azheWrap");aw.className="charWrap";guestT.azhe=0;applyGuestTransforms();
 var aimg=$("#azheSpriteImg");aimg.src=assetUrl(__I[9]);spriteScale("azhe","walk");
 $("#azheSprite").style.setProperty("--dur","1.45s");
 mood(A.azhe,"worry");
 snd.chime();
 say("hero","第三天早上。買新的不是比較快嗎？爺爺怎麼每天都在修這些。搖風鈴，開店。");
 clearChoices();
}
function azheEnter(){
 S.phase="entering3";snd.bell();setStep("接待");
 say("hero","鈴響了——有人抱著東西，從左邊快步走進店裡。");
 var sprite=$("#azheSprite"),mount=$("#azheMount");
 mood(A.azhe,"worry");
 spriteIn(sprite,mount);
 animateGuest("azhe",.5,2300,function(){
  spriteOut(sprite,mount);
  mood(A.azhe,"wait");
  A.azhe.gazeTX=0.9;A.azhe.gazeTY=-0.05;A.azhe.gazeAt=performance.now()+1000;
  say("azhe","欸……有人在嗎？我哥的車冒煙了。");
  setTimeout(function(){
   A.azhe.gazeTX=0.3;A.azhe.gazeAt=performance.now()+800;
   mood(A.azhe,"worry");
   spriteIn(sprite,mount);
   animateGuest("azhe",1,2100,function(){
    spriteOut(sprite,mount);
    mood(A.azhe,"worry");
    setTimeout(function(){
     $("#carBtn").classList.add("placed");snd.pop();
     S.phase="ask3";
     say("azhe","我把哥哥送的玩具車弄冒煙了。拜託你看看，別讓我哥知道。");
     renderAsk3();
    },620);
   });
  },1450);
 });
}
var QUESTIONS3=[
 {id:"when",q:"什麼時候開始冒煙的？",
  a:"我想贏哥哥，偷偷多塞一顆電池，硬擠進電池倉。車衝一下就冒煙，還有焦味。",
  clue:"多塞的電池硬擠進電池倉想變快，車衝一下就冒煙——電線被壓住了。"},
 {id:"switch",q:"按開關有什麼反應？",
  a:"喀一聲，輪子不轉，電池一下就熱熱的。",
  clue:"按開關輪子不轉，電池卻發熱——電好像沒走到馬達。"},
 {id:"why",q:"跟哥哥說了嗎？",
  a:"還沒……這是哥哥送我的第一台車，買新的就不是它了。我不敢說。",
  clue:"哥哥送的第一台車，不能買新的代替；阿哲還沒告訴哥哥。"}
];
function renderAsk3(){
 clearChoices();
 QUESTIONS3.forEach(function(it){
  addChoice((S.asked3[it.id]?"✓ ":"")+it.q,function(){
   S.asked3[it.id]=true;addClue(it.clue);
   say("azhe",it.a);renderAsk3();
  },{disabled:!!S.asked3[it.id],done:!!S.asked3[it.id]});
 });
 var n=Object.keys(S.asked3).length;
 addChoice(n<2?"先問兩個問題（"+n+"/2）":((R3.triedSwitch||R3.shellOpen)?"回到工作檯繼續":"拿起玩具車檢查"),
  function(){if(n>=2)enterBench()},{primary:true,disabled:n<2});
}
$("#carBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady3")deliver3();
 else if(S.phase==="deliverReady9")deliver9();
 else if(S.phase==="deliverReady14")deliver14();
 else if(S.phase==="ask3"&&Object.keys(S.asked3).length>=2)enterBench();
 else if(S.phase==="ask9"&&Object.keys(S.asked9).length>=2)enterBench();
 else if(S.phase==="ask14"&&Object.keys(S.asked14).length>=2)enterBench();
 else if(S.phase==="ask3"||S.phase==="ask9"||S.phase==="ask14")say("hero","先問清楚症狀，再拿起來看。");
});

/* ---- 工作檯玩具車：開殼放大，電線與膠帶都親手拖 ---- */
var carEl=$("#benchCar");
var CAR_RED_HOME={x:180,y:138},CAR_RED_PARK={x:176,y:118};
var CAR_BLACK_HOME={x:292,y:258},CAR_BLACK_PARK={x:296,y:276};
/* 膠帶停放點程式計算：螢幕正中（鏡頭錨點 x）、車身下方與兩本書/
   思考字之間的空區中央，依視窗與鏡頭縮放反推回車身座標；
   與車身、電線、電池分開不重疊，縮小後仍一眼可發現可拖。 */
function tapeHome(){
 var bw=bench.clientWidth||window.innerWidth,bh=bench.clientHeight||window.innerHeight;
 var w=carEl.offsetWidth||Math.min(bw*.96,bh*.74*1.83,760),h=w*394/722,s=carCamScale();
 var chassisBottom=bh*.44+(1-CAR_ANCHOR.y)*h*s;
 var tapeH=Math.min(.16*w*s,104)*425/557;
 var lo=chassisBottom+tapeH/2+6,hi=bh-124; /* 整捲在車身下方、思考字上方 */
 var sy=lo<=hi?clamp((chassisBottom+bh-148)/2,lo,hi):(chassisBottom+bh-70)/2;
 return{x:CAR_ANCHOR.x*722,y:(CAR_ANCHOR.y+(sy-bh*.44)/(h*s))*394};
}
var CAR_ANCHOR={x:.326,y:.508};
function carSepFactor(pos,home,park){
 var dx=park.x-home.x,dy=park.y-home.y;
 var t=((pos.x-home.x)*dx+(pos.y-home.y)*dy)/Math.max(1,dx*dx+dy*dy);
 return clamp(t,0,1);
}
function carPath(pos,battY,motorY,f){
 var ty=200+(pos.y-200)*f;
 return "M290 "+battY+" C282 "+battY+" "+(pos.x+30).toFixed(1)+" "+pos.y.toFixed(1)
  +" "+pos.x.toFixed(1)+" "+pos.y.toFixed(1)
  +" C"+(pos.x-30).toFixed(1)+" "+pos.y.toFixed(1)+" 252 "+ty.toFixed(1)+" 235 "+ty.toFixed(1)
  +" C218 "+ty.toFixed(1)+" 192 "+motorY+" 174 "+motorY;
}
function drawCarWires(){
 var rp=R3.redPos,bp=R3.blackPos;
 var rf=carSepFactor(rp,CAR_RED_HOME,CAR_RED_PARK);
 var bf=carSepFactor(bp,CAR_BLACK_HOME,CAR_BLACK_PARK);
 var rd=carPath(rp,174,184,rf),bd=carPath(bp,228,218,bf);
 ["#carWireRed","#carWireRedEdge","#carWireRedMid","#carWireRedHi"]
  .forEach(function(sel){$(sel).setAttribute("d",rd)});
 ["#carWireBlack","#carWireBlackEdge","#carWireBlackMid","#carWireBlackHi"]
  .forEach(function(sel){$(sel).setAttribute("d",bd)});
 var rs=$("#carWireRedShadow"),bs=$("#carWireBlackShadow");
 rs.setAttribute("d",rd);rs.setAttribute("transform","translate(3 5)");
 bs.setAttribute("d",bd);bs.setAttribute("transform","translate(3 5)");
 var rbx=235+(rp.x-235)*rf,rby=200+(rp.y-200)*rf;
 var bbx=235+(bp.x-235)*bf,bby=200+(bp.y-200)*bf;
 $("#carBareRed").setAttribute("transform","translate("+rbx.toFixed(1)+" "+rby.toFixed(1)+") rotate(-16)");
 $("#carBareBlack").setAttribute("transform","translate("+bbx.toFixed(1)+" "+bby.toFixed(1)+") rotate(16)");
 $("#carTapeRed").setAttribute("transform","translate("+rp.x+" "+rp.y+") rotate(-4)");
 $("#carTapeBlack").setAttribute("transform","translate("+bp.x+" "+bp.y+") rotate(4)");
 $("#carGripRed").setAttribute("transform","translate("+rp.x+" "+rp.y+") rotate(-18)");
 $("#carGripBlack").setAttribute("transform","translate("+bp.x+" "+bp.y+") rotate(18)");
 $("#carGripRed").style.display=R3.redTaped?"none":"";
 $("#carGripBlack").style.display=R3.blackTaped?"none":"";
 $("#carBareRed").style.display=R3.redTaped?"none":"";
 $("#carBareBlack").style.display=R3.blackTaped?"none":"";
 $("#carTapeRed").style.display=R3.redTaped?"":"none";
 $("#carTapeBlack").style.display=R3.blackTaped?"":"none";
 var rh=$("#wireRedHit"),bh=$("#wireBlackHit");
 rh.style.left=(rp.x/722*100)+"%";rh.style.top=(rp.y/394*100)+"%";
 bh.style.left=(bp.x/722*100)+"%";bh.style.top=(bp.y/394*100)+"%";
}
function drawCarShell(){
 var t=R3.shellT;
 var bw=bench.clientWidth||390,bh=bench.clientHeight||844;
 var cam=1+(carCamScale()-1)*t;
 var unit=Math.max(.2,(carEl.offsetWidth||374)/722*cam);
 /* 停放點：螢幕上方中央偏右，車殼縮到不擋電線區 */
 var parkX=235+(bw*(carWide()?.86:.56)-bw/2)/unit;
 var parkY=200+(Math.min(118,bh*.15)-bh*.44)/unit;
 var parkScale=clamp(Math.min(300,bw*.74)/(735*unit),.3,.8);
 var cx=361+(parkX-361)*t,cy=197+(parkY-197)*t;
 var sc=1+(parkScale-1)*t;
 var dx=(cx-361)/735*100,dy=(cy-197)/425*100;
 $("#carShellWrap").style.transform="translate(calc(-50% + "+dx.toFixed(2)
  +"%),calc(-50% + "+dy.toFixed(2)+"%)) scale("+sc.toFixed(3)
  +") rotate("+(-7*t).toFixed(2)+"deg)";
 /* 觸控目標跟著車殼中心，開殼後固定螢幕尺寸 */
 var hit=$("#carShellHit");
 var hw=180/unit,hh=96/unit;
 var hl=(22+( (parkX-hw/2)/722*100 -22)*t);
 var ht=(5+( (parkY-hh/2)/394*100 -5)*t);
 var hwid=(70+(hw/722*100-70)*t);
 var hhei=(90+(hh/394*100-90)*t);
 hit.style.left=hl.toFixed(2)+"%";hit.style.top=ht.toFixed(2)+"%";
 hit.style.width=hwid.toFixed(2)+"%";hit.style.height=hhei.toFixed(2)+"%";
 hit.style.transform="";
 hit.setAttribute("aria-label",t>.5?"玩具車車殼，拖著合回去":"玩具車車殼，拖著打開");
 carEl.classList.toggle("shellOpen",R3.shellOpen);
}
function drawTape(){
 var roll=$("#tapeRoll"),hit=$("#tapeHit"),pad=$("#tapePad"),home=tapeHome();
 roll.style.left=(R3.tapePos.x/722*100)+"%";
 roll.style.top=(R3.tapePos.y/394*100)+"%";
 hit.style.left=roll.style.left;hit.style.top=roll.style.top;
 pad.style.left=(home.x/722*100)+"%";pad.style.top=(home.y/394*100)+"%";
}
var carCamTimer=null;
/* 電腦、平板的大畫面：整台車本來就看得清楚，拆開不再放大 */
function carWide(){return bench.clientWidth>=900&&bench.clientHeight>=560}
function carCamScale(){
 if(carWide())return 1;
 var zoneW=carEl.offsetWidth*.25;
 return clamp(Math.min(bench.clientWidth*.56,272)/Math.max(1,zoneW),1.15,1.38);
}
function setCarZoom(on){
 var was=bench.classList.contains("car-zoom");
 bench.classList.add("cam-anim");void bench.offsetWidth;
 bench.classList.toggle("car-zoom",on);
 if(on&&!carWide())anchorCam(carEl,CAR_ANCHOR.x,CAR_ANCHOR.y,carCamScale(),.44,-1);
 else clearCam(carEl,-1);
 clearTimeout(carCamTimer);
 carCamTimer=setTimeout(function(){bench.classList.remove("cam-anim");checkBenchTargets()},1180);
 if(was!==on)scheduleTargetCheck();
}
var CAR_BATT_HOME={x:338,y:200},CAR_BATT_PARK={x:470,y:372};
function drawExtraBatt(){
 var img=$("#carExtraBatt"),hit=$("#carExtraBattHit");
 img.style.left=(R3.battPos.x/722*100)+"%";img.style.top=(R3.battPos.y/394*100)+"%";
 hit.style.left=img.style.left;hit.style.top=img.style.top;
 hit.style.display=(R3.shellOpen&&!R3.battOut)?"block":"none";
 /* 拿出來就收走，不留在車上；還在車上時標明是多塞的 */
 img.classList.toggle("gone",!!R3.battOut);
 var tag=$("#carExtraTag");tag.style.left=((R3.battPos.x+8)/722*100)+"%";tag.style.top=((R3.battPos.y+66)/394*100)+"%";
 tag.classList.toggle("show",!!(R3.shellOpen&&R3.diagOk&&!R3.battOut));
}
function carFixedCheck(){
 if(R3.battOut&&R3.redTaped&&R3.blackTaped&&!R3.fixed){
  R3.fixed=true;setStep("試車");
  if(window.__setManualStage)window.__setManualStage(3);
  addClue("多塞的電池拿出來、裸線分開包好，電不再抄近路。");
  clickTag("包好了！",36,24);
  think("包好了。按開關試車。",{stay:true});
 }
 refreshCar();scheduleTargetCheck();
}
function refreshCar(){
 if(R3.tapeParked)R3.tapePos=tapeHome();
 drawCarShell();drawCarWires();drawTape();drawExtraBatt();
 $("#wireRedHit").style.display=(R3.shellOpen&&!R3.redTaped)?"block":"none";
 $("#wireBlackHit").style.display=(R3.shellOpen&&!R3.blackTaped)?"block":"none";
 $("#tapeHit").style.display=(R3.shellOpen&&R3.redSep&&R3.blackSep&&!R3.fixed)?"block":"none";
 carEl.classList.toggle("smoking",R3.triedSwitch&&!R3.fixed&&R3.shellOpen);
 carEl.classList.toggle("running",R3.running);
 setCarZoom(R3.shellOpen);
}
/* 第三天同第二天：短短的觀察思考，不直說故障、不擋兩本書 */
function benchHint3(){
 if(!R3.triedSwitch)return "嗯，先看看。";
 if(!R3.shellOpen)return "嗯……有股焦味。";
 if(!R3.diagOk)return "嗯……有股焦味。";
 if(!R3.battOut)return "底下兩顆才是原本的。上面這顆是阿哲多塞的，先拿出來。";
 if(!R3.redSep||!R3.blackSep)return "嗯，動手吧。";
 if(!R3.fixed)return (R3.redTaped||R3.blackTaped)?"嗯，再一下。":"嗯，差不多了。";
 if(!R3.tested)return "包好了。按開關試車。";
 if(!R3.closed)return "輪子轉了。把車殼合回去。";
 return "嗯，好了。";
}
function pressCarSwitch(){
 if(S.transitioning||S.phase!=="bench3")return;
 ac();
 if(R3.fixed){
  if(R3.running)return;
  R3.running=true;R3.tested=true;snd.motor();refreshCar();
  clickTag("輪子轉了！",34,24);
  think("輪子轉了。",{stay:true});
  setTimeout(function(){
   R3.running=false;refreshCar();
   if(!inBench())return;
   if(R3.closed)pullBackToDeliver3();
   else{setStep("合上車殼");think("輪子轉了。把車殼合回去。",{stay:true})}
  },1750);
  return;
 }
 if(R3.redTaped&&R3.blackTaped&&!R3.battOut){
  /* 短路修好了，但多塞的電池還在：電壓太高，馬達轉太快、發熱 */
  R3.triedSwitch=true;snd.motor();
  carEl.classList.remove("shaking");void carEl.offsetWidth;carEl.classList.add("shaking");
  clickTag("太快了！",34,24);
  addClue("多塞的電池還在，電壓太高，馬達轉太快。");
  think("嗯，太快了。",{stay:true});refreshCar();scheduleTargetCheck();return;
 }
 R3.triedSwitch=true;snd.dead();snd.spark();
 carEl.classList.remove("spark");void carEl.offsetWidth;carEl.classList.add("spark");
 setTimeout(function(){carEl.classList.remove("spark")},1350);
 clickTag("喀——沒轉",28,24);
 addClue("按開關輪子不轉，有焦味，電池發熱。");
 think("嗯……有股焦味。",{stay:true});
 refreshCar();
}
function openCarShellDone(){
 R3.shellOpen=true;R3.shellT=1;R3.closed=false;snd.unscrew();refreshCar();
 if(!R3.diagOk){
  setStep("診斷");
  setTimeout(function(){
   if(!inBench())return;
   think("嗯……有股焦味。",{stay:true});
   nudgeNotebook();
  },1050);
 }else think(benchHint3(),{stay:true});
 scheduleTargetCheck();
}
function closeCarShellDone(){
 R3.shellOpen=false;R3.shellT=0;R3.closed=R3.fixed;snd.close();refreshCar();
 if(R3.fixed&&R3.tested)pullBackToDeliver3();
 else if(R3.fixed){setStep("試車");think("合好了。按開關試車。",{stay:true})}
 else think("合上了。還沒好，打開車殼繼續。",{stay:true});
}
function animateCarPos(obj,to,dur,cb){
 var from={x:obj.x,y:obj.y},t0=performance.now();
 (function frame(now){
  var k=clamp((now-t0)/dur,0,1),e=1-Math.pow(1-k,3);
  obj.x=from.x+(to.x-from.x)*e;obj.y=from.y+(to.y-from.y)*e;
  drawCarWires();drawTape();drawExtraBatt();
  if(k<1)requestAnimationFrame(frame);else if(cb)cb();
 })(t0);
}
function separateCarWire(which){
 if(which==="red"){R3.redSep=true;animateCarPos(R3.redPos,CAR_RED_PARK,340,null)}
 else{R3.blackSep=true;animateCarPos(R3.blackPos,CAR_BLACK_PARK,340,null)}
 snd.pop();
 addClue(which==="red"?"紅線裸露處拖開了。":"黑線裸露處拖開了。");
 setTimeout(function(){
  refreshCar();
  think((R3.redSep&&R3.blackSep)?"嗯，差不多了。":"嗯，還有一邊。",{stay:true});
 },360);
}
function wrapCarTape(which){
 if(which==="red")R3.redTaped=true;else R3.blackTaped=true;
 snd.tape();
 animateCarPos(R3.tapePos,tapeHome(),420,function(){R3.tapeParked=true;drawTape()});
 if(R3.redTaped&&R3.blackTaped){
  if(R3.battOut){carFixedCheck();return}
  clickTag("包好了",36,24);
  think("嗯，還擠著。",{stay:true});
 }else{
  clickTag("包好一邊",36,24);
  think("嗯，再一下。",{stay:true});
 }
 refreshCar();scheduleTargetCheck();
}
function pullBackToDeliver3(){
 if(S.phase!=="bench3")return;
 S.phase="deliverReady3";setStep("交件");
 think("嗯，好了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   bench.classList.remove("car-zoom");
   assertGuestAtCounter("azhe");
   $("#carBtn").classList.add("placed");
   say("hero","修好了，輪子轉得很順。多塞的那顆電池在這裡，還給你——它壓破了電線的絕緣皮。");
   clearChoices();
   addChoice("把玩具車推回去給阿哲",deliver3,{primary:true});
  });
 },650);
}
/* 拖拉（點和拖同一套） */
var drag3=null;
function carPos(e){
 var r=carEl.getBoundingClientRect();
 return{x:(e.clientX-r.left)/r.width*722,y:(e.clientY-r.top)/r.height*394};
}
function startDrag3(mode,e){
 if(S.transitioning||S.phase!=="bench3")return;
 ac();
 drag3={mode:mode,sx:e.clientX,sy:e.clientY,moved:0,shellT0:R3.shellT,
  grab:carPos(e),touch:e.pointerType==="touch",
  red0:{x:R3.redPos.x,y:R3.redPos.y},black0:{x:R3.blackPos.x,y:R3.blackPos.y},
  batt0:{x:R3.battPos.x,y:R3.battPos.y},
  tape0:{x:R3.tapePos.x,y:R3.tapePos.y}};
 carEl.classList.add("dragging");
 try{carEl.setPointerCapture(e.pointerId)}catch(err){}
}
$("#carSwitchHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();pressCarSwitch();
});
$("#carShellHit").addEventListener("pointerdown",function(e){startDrag3("shell",e)});
$("#wireRedHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();startDrag3("wireRed",e);
});
$("#wireBlackHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();startDrag3("wireBlack",e);
});
$("#tapeHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();startDrag3("tape",e);
});
$("#carExtraBattHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();startDrag3("extraBatt",e);
});
carEl.addEventListener("pointermove",function(e){
 if(!drag3)return;
 var dx=e.clientX-drag3.sx,dy=e.clientY-drag3.sy;
 drag3.moved=Math.max(drag3.moved,Math.hypot(dx,dy));
 if(drag3.mode==="shell"){
  R3.shellT=clamp(drag3.shellT0-(dy*.9-dx*.35)/(window.__k||1)/clamp(bench.clientHeight*.32,110,210),0,1);
  drawCarShell();
  if(R3.shellT>.55&&!R3.shellOpen)setCarZoom(true);
  else if(R3.shellT<.35&&!R3.shellOpen)setCarZoom(false);
 }else if(drag3.mode==="wireRed"||drag3.mode==="wireBlack"){
  if(!R3.diagOk||!R3.shellOpen)return;
  var p=carPos(e),off=drag3.touch?34:0;
  if(drag3.mode==="wireRed"){
   if(R3.redTaped)return;
   R3.redPos.x=clamp(drag3.red0.x+(p.x-drag3.grab.x),150,300);
   R3.redPos.y=clamp(drag3.red0.y+(p.y-drag3.grab.y)-off,104,190);
  }else{
   if(R3.blackTaped)return;
   R3.blackPos.x=clamp(drag3.black0.x+(p.x-drag3.grab.x),170,322);
   R3.blackPos.y=clamp(drag3.black0.y+(p.y-drag3.grab.y)-off,210,294);
  }
  drawCarWires();
 }else if(drag3.mode==="extraBatt"){
  if(!R3.diagOk||!R3.shellOpen||R3.battOut)return;
  var bp=carPos(e),boff=drag3.touch?30:0;
  R3.battPos.x=clamp(drag3.batt0.x+(bp.x-drag3.grab.x),200,560);
  R3.battPos.y=clamp(drag3.batt0.y+(bp.y-drag3.grab.y)-boff,90,360);
  drawExtraBatt();
 }else if(drag3.mode==="tape"){
  if(!R3.redSep||!R3.blackSep||R3.fixed)return;
  R3.tapeParked=false;
  var tp=carPos(e),toff=drag3.touch?30:0;
  R3.tapePos.x=clamp(drag3.tape0.x+(tp.x-drag3.grab.x),150,570);
  R3.tapePos.y=clamp(drag3.tape0.y+(tp.y-drag3.grab.y)-toff,104,540);
  drawTape();
 }
});
function endDrag3(e){
 if(!drag3)return;
 var d=drag3;drag3=null;
 carEl.classList.remove("dragging");
 if(d.mode==="shell"){
  if(!R3.shellOpen&&!R3.triedSwitch){
   think("嗯，先看看。",{stay:true});
   R3.shellT=0;refreshCar();return;
  }
  if(R3.shellOpen&&R3.fixed&&!R3.tested&&R3.shellT<.5){
   think("試試看。",{stay:true});
   R3.shellT=1;refreshCar();return;
  }
  if(d.moved<10){ /* 輕點不開殼：拖著車殼 */
   think("嗯，拖著車殼。",{stay:true});
   R3.shellT=R3.shellOpen?1:0;refreshCar();return;
  }
  if(R3.shellT>.5&&!R3.shellOpen)openCarShellDone();
  else if(R3.shellT<.5&&R3.shellOpen)closeCarShellDone();
  else{R3.shellT=R3.shellOpen?1:0;refreshCar()}
 }else if(d.mode==="wireRed"||d.mode==="wireBlack"){
  var red=d.mode==="wireRed";
  if(!R3.diagOk){
   think("嗯……",{stay:true});nudgeNotebook();
   animateCarPos(red?R3.redPos:R3.blackPos,red?CAR_RED_HOME:CAR_BLACK_HOME,360,null);
   return;
  }
  if(red&&R3.redTaped)return;
  if(!red&&R3.blackTaped)return;
  var pos=red?R3.redPos:R3.blackPos,home=red?CAR_RED_HOME:CAR_BLACK_HOME;
  var separated=red?(pos.y<=128||Math.hypot(pos.x-home.x,pos.y-home.y)>42)
   :(pos.y>=268||Math.hypot(pos.x-home.x,pos.y-home.y)>42);
  if(separated)separateCarWire(red?"red":"black");
  else{
   if(red)R3.redSep=false;else R3.blackSep=false;
   animateCarPos(pos,home,380,function(){refreshCar()});
   think("嗯，還差一點。",{stay:true});
  }
 }else if(d.mode==="extraBatt"){
  if(!R3.diagOk){think("嗯……",{stay:true});nudgeNotebook();
   animateCarPos(R3.battPos,CAR_BATT_HOME,360,null);return}
  if(R3.battOut)return;
  if(Math.hypot(R3.battPos.x-CAR_BATT_HOME.x,R3.battPos.y-CAR_BATT_HOME.y)>72){
   R3.battOut=true;snd.pop();
   animateCarPos(R3.battPos,CAR_BATT_PARK,380,function(){refreshCar()});
   addClue("多塞的電池拿出來了——它壓著電線，絕緣皮都磨破了。");
   clickTag("收好，等一下還給阿哲",46,30);
   if(R3.redTaped&&R3.blackTaped)setTimeout(carFixedCheck,420);
   else think("嗯，拿出來了。",{stay:true});
   refreshCar();scheduleTargetCheck();
  }else{
   animateCarPos(R3.battPos,CAR_BATT_HOME,360,function(){refreshCar()});
   think("嗯，還擠著。",{stay:true});
  }
 }else if(d.mode==="tape"){
  if(!R3.redSep||!R3.blackSep||R3.fixed)return;
  var targets=[];
  if(!R3.redTaped)targets.push(["red",R3.redPos]);
  if(!R3.blackTaped)targets.push(["black",R3.blackPos]);
  targets.sort(function(a,b){
   return Math.hypot(R3.tapePos.x-a[1].x,R3.tapePos.y-a[1].y)
    -Math.hypot(R3.tapePos.x-b[1].x,R3.tapePos.y-b[1].y);
  });
  if(targets.length&&Math.hypot(R3.tapePos.x-targets[0][1].x,
      R3.tapePos.y-targets[0][1].y)<96)wrapCarTape(targets[0][0]);
  else{
   animateCarPos(R3.tapePos,tapeHome(),380,function(){R3.tapeParked=true;drawTape()});
   think("嗯，再靠近一點。",{stay:true});
  }
 }
}
carEl.addEventListener("pointerup",endDrag3);
carEl.addEventListener("pointercancel",endDrag3);
[["#carSwitchHit",function(){pressCarSwitch()}],
 ["#carShellHit",function(){
   if(!R3.shellOpen&&!R3.triedSwitch){think("嗯，先看看。",{stay:true});return}
   if(R3.shellOpen&&R3.fixed&&!R3.tested){think("試試看。",{stay:true});return}
   if(R3.shellOpen)closeCarShellDone();else openCarShellDone();
 }],
 ["#wireRedHit",function(){
   if(!R3.diagOk){think("嗯……",{stay:true});nudgeNotebook();return}
   if(!R3.redTaped)separateCarWire("red");
 }],
 ["#wireBlackHit",function(){
   if(!R3.diagOk){think("嗯……",{stay:true});nudgeNotebook();return}
   if(!R3.blackTaped)separateCarWire("black");
 }],
 ["#tapeHit",function(){
   if(!R3.redSep||!R3.blackSep||R3.fixed)return;
   wrapCarTape(!R3.redTaped?"red":"black");
 }],
 ["#carExtraBattHit",function(){
   if(!R3.diagOk){think("嗯……",{stay:true});nudgeNotebook();return}
   if(!R3.battOut){R3.battOut=true;snd.pop();
    animateCarPos(R3.battPos,CAR_BATT_PARK,380,function(){refreshCar()});
    addClue("多塞的電池拿出來了——它壓著電線，絕緣皮都磨破了。");
    if(R3.redTaped&&R3.blackTaped)setTimeout(carFixedCheck,420);
    refreshCar()}
 }]].forEach(function(cfg){
 $(cfg[0]).addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();cfg[1]();
 });
});
/* ---- 交件、發現卡、結算 ---- */
function fillDiscovery3(){
 $("#discoveryTitle").textContent="短路";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：短路");
 $("#discoverySvg").innerHTML=
  '<rect x="34" y="48" width="42" height="62" rx="8" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3.5"/>'
  +'<rect x="47" y="38" width="16" height="11" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="55" y="76" text-anchor="middle" font-size="18" font-weight="900" fill="#7a5d14">＋</text>'
  +'<text x="55" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#7a5d14">－</text>'
  +'<path d="M76 62 C118 48 142 66 160 75 C182 86 210 76 238 70" fill="none" stroke="#b83224" stroke-width="7" stroke-linecap="round"/>'
  +'<path d="M76 102 C118 116 142 98 160 89 C182 78 210 88 238 94" fill="none" stroke="#242426" stroke-width="7" stroke-linecap="round"/>'
  +'<path d="M160 48 l7 18 l19 -7 l-13 16 l18 9 l-21 3 l5 19 l-15 -14 l-12 16 l-2 -21 l-20 4 l12 -16 l-18 -9 l20 -4 l-6 -19 l14 13 Z" fill="#ffd34d" stroke="#e08a1e" stroke-width="3" stroke-linejoin="round"/>'
  +'<circle cx="262" cy="82" r="27" fill="#d8dde0" stroke="#7d8489" stroke-width="3.5"/>'
  +'<text x="262" y="88" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">馬達</text>'
  +'<text x="160" y="140" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">裸線相碰，電抄近路</text>';
 $("#discoveryBody").innerHTML="兩條電線的絕緣破了、裸露處碰在一起，電就<strong>抄近路</strong>直接跑回去，"
  +"沒走到馬達，還會<strong>發熱、冒煙</strong>。多塞的電池壓著電線，絕緣皮就是這樣磨破的——先把多塞的拿出來還給客人，再分開裸線、用<strong>絕緣膠帶</strong>包好，電才會乖乖走原本的路。";
 discPic(3);
}
function deliver3(){
 if(S.done3)return;
 assertGuestAtCounter("azhe");
 S.done3=true;S.phase="leaving3";setStep("交件");snd.good();
 carEl.style.transform="";
 var cb=$("#carBtn");cb.classList.add("placed");
 mood(A.azhe,"happy");
 var sprite=$("#azheSprite"),img=$("#azheSpriteImg");
 img.src=assetUrl(__I[7]);spriteScale("azhe","jump");
 sprite.style.setProperty("--dur","1.35s");
 sprite.classList.add("once");
 spriteIn(sprite,$("#azheMount"));
 say("azhe","轉了！真的轉了！……我回去會跟哥哥說，也不再偷偷加電池了。");
 clearChoices();
 guestLeaves({who:"azhe",wrap:$("#azheWrap"),sprite:sprite,img:img,
  mount:$("#azheMount"),item:cb,walkSrc:assetUrl(__I[9]),walkDur:"1.45s",
  jumpMs:2700,pauseMs:1350,doorMs:2300,outMs:2100,
  farewell:"謝謝你！我跟哥哥公平比一次，輸了也不偷改車了。",
  doorLine:"風鈴輕輕響——阿哲抱著玩具車，快步走出店門。",
  onGone:function(){closeShopEvening(3)}});
}

/* ================= 第四天：老吳的工作燈 ================= */
function startDay4(){
 if(S.day!==3||S.transitioning)return;
 if(previewStop(4))return;
 setClosing(false);
 S.day=4;S.phase="chime4";S.asked4={};S.clues=[];
 R4={triedSwitch:false,shellT:0,shellOpen:false,diagOk:false,
  wirePos:{x:248,y:548},wirePlaced:false,screwPos:{x:240,y:640},screwParked:true,
  screwAngle:24,fixed:false,lit:false,closed:false};
 $("#dayTag").textContent="第四天 · 修復小店";setStep("開店");
 frame.classList.remove("evening","night");
 var sign=$("#shopSign");sign.textContent="準備中";sign.classList.remove("open","closed");
 var aw=$("#azheWrap");aw.className="charWrap";guestT.azhe=0;
 var aimg=$("#azheSpriteImg");aimg.src=assetUrl(__I[9]);spriteScale("azhe","walk");
 $("#azheSprite").style.setProperty("--dur","1.45s");
 $("#carBtn").classList.remove("placed");
 $("#lampBtn").classList.remove("placed","lit");
 var lw=$("#laowuWrap");lw.className="charWrap";guestT.laowu=0;applyGuestTransforms();
 var limg=$("#laowuSpriteImg");limg.src=assetUrl(__I[20]);spriteScale("laowu","walk");
 $("#laowuSprite").style.setProperty("--dur","1.7s");
 mood(A.laowu,"worry");
 snd.chime();
 say("hero","第四天早上。爺爺的筆記，字歪歪的，每一條都寫得好仔細。搖風鈴，開店。");
 clearChoices();
}
function laowuEnter(){
 S.phase="entering4";snd.bell();setStep("接待");
 say("hero","鈴響了——有人抱著東西，從右邊慢慢走進店裡。");
 var sprite=$("#laowuSprite"),mount=$("#laowuMount");
 mood(A.laowu,"worry");
 spriteIn(sprite,mount);
 animateGuest("laowu",.5,2800,function(){
  spriteOut(sprite,mount);
  mood(A.laowu,"wait");
  A.laowu.gazeTX=-0.9;A.laowu.gazeTY=-0.05;A.laowu.gazeAt=performance.now()+1100;
  say("laowu","嗯……店開了嗎？是我，老吳。");
  setTimeout(function(){
   A.laowu.gazeTX=-0.3;A.laowu.gazeAt=performance.now()+800;
   mood(A.laowu,"worry");
   spriteIn(sprite,mount);
   animateGuest("laowu",1,2600,function(){
    spriteOut(sprite,mount);
    mood(A.laowu,"worry");
    setTimeout(function(){
     $("#lampBtn").classList.add("placed");snd.pop();
     S.phase="ask4";
     say("laowu","這盞工作燈跟了我二十年。昨晚按開關，沒反應了。");
     renderAsk4();
    },680);
   });
  },1600);
 });
}
var QUESTIONS4=[
 {id:"bulb",q:"燈泡換過嗎？",
  a:"換了顆新的，還是不亮。燈泡應該沒問題，插頭我也量過，有電。來之前我先把插頭拔了，安全。",
  clue:"燈泡換新仍不亮，插頭有電、已拔掉——問題不在燈泡，也不是沒電。"},
 {id:"opened",q:"自己拆過嗎？",
  a:"拆開看過，線接回去就這樣了。……我接得沒錯吧，修鞋的人手很穩的。",
  clue:"老吳自己拆過又接回去，嘴上說沒錯——接線那一步值得看。"},
 {id:"why",q:"這盞燈用很久了？",
  a:"巷口修鞋二十年，它就陪了我二十年。你爺爺以前說，這燈骨架好，換燈泡就行。捨不得丟。",
  clue:"用了二十年的工作燈，爺爺以前說骨架好，老吳捨不得換。"}
];
function renderAsk4(){
 clearChoices();
 QUESTIONS4.forEach(function(it){
  addChoice((S.asked4[it.id]?"✓ ":"")+it.q,function(){
   S.asked4[it.id]=true;addClue(it.clue);
   say("laowu",it.a);renderAsk4();
  },{disabled:!!S.asked4[it.id],done:!!S.asked4[it.id]});
 });
 var n=Object.keys(S.asked4).length;
 addChoice(n<2?"先問兩個問題（"+n+"/2）":((R4.triedSwitch||R4.shellOpen)?"回到工作檯繼續":"拿起工作燈檢查"),
  function(){if(n>=2)enterBench()},{primary:true,disabled:n<2});
}
$("#lampBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady4")deliver4();
 else if(S.phase==="ask4"&&Object.keys(S.asked4).length>=2)enterBench();
 else if(S.phase==="ask4")say("hero","先問清楚症狀，再拿起來看。");
 else if(S.phase==="deliverReady19")deliver19();
 else if(S.phase==="ask19"&&Object.keys(S.asked19).length>=2)enterBench();
 else if(S.phase==="ask19")say("hero","先問清楚需求，再開始設計。");
});

/* ---- 工作檯工作燈：開燈座殼放大，電線與螺絲起子都親手拖 ---- */
var lampEl=$("#benchLamp");
var LAMP_ANCHOR={x:.55,y:.885};
var LAMP_TERM={x:292,y:528},LAMP_WIRE_HOME={x:248,y:548};
/* 螺絲起子停放點程式計算：螢幕正中（鏡頭錨點 x）、燈身下方與兩本書/
   思考字之間的空區中央，依視窗與鏡頭縮放反推回燈身座標；
   與燈身、端子分開不重疊，小而醒目、能發現可拖即可。 */
function screwHome(){
 var bw=bench.clientWidth||window.innerWidth,bh=bench.clientHeight||window.innerHeight;
 var w=lampEl.offsetWidth||Math.min(bw*.92,bh*.76*.756,440),h=w*577/436,sc=lampCamScale();
 var lampBottom=bh*.44+(1-LAMP_ANCHOR.y)*h*sc;
 var toolH=Math.min(.30*w*sc,112)*513/720;
 var lo=lampBottom+toolH/2+8,hi=bh-150;
 var sy=lo<=hi?clamp((lampBottom+bh-170)/2,lo,hi):(lampBottom+bh-80)/2;
 return{x:LAMP_ANCHOR.x*436,y:(LAMP_ANCHOR.y+(sy-bh*.44)/(h*sc))*577};
}
function drawLampWire(){
 var p=R4.wirePos;
 var d="M336 474 C330 508 "+(p.x+36).toFixed(1)+" "+(p.y-34).toFixed(1)
  +" "+p.x.toFixed(1)+" "+(p.y-28).toFixed(1);
 ["#lampWireBlack","#lampWireBlackEdge","#lampWireBlackMid",
  "#lampWireBlackHi","#lampWireBlackShadow"]
  .forEach(function(sel){$(sel).setAttribute("d",d)});
 $("#lampWireRing").setAttribute("transform","translate("+p.x+" "+p.y+")");
 $("#lampWireRing").style.display=R4.wirePlaced?"none":"";
 $("#lampTermRempty").style.display=R4.wirePlaced?"none":"";
 $("#lampTermRplaced").style.display=(R4.wirePlaced&&!R4.fixed)?"":"none";
 $("#lampTermRfixed").style.display=R4.fixed?"":"none";
 var wh=$("#lampWireHit");
 wh.style.left=(p.x/436*100)+"%";wh.style.top=(p.y/577*100)+"%";
 $("#lampScrewR").setAttribute("transform",
  "rotate("+R4.screwAngle.toFixed(1)+" 292 528)");
}
function drawLampCover(){
 var t=R4.shellT;
 var bw=bench.clientWidth||390,bh=bench.clientHeight||844;
 var cam=1+(lampCamScale()-1)*t;
 var unit=Math.max(.2,(lampEl.offsetWidth||340)/436*cam);
 /* 停放點：螢幕左上空區，殼縮小不擋端子與拖曳路徑 */
 var parkCx=Math.max(118,bw*.3),parkCy=Math.min(196,bh*.24);
 var parkX=LAMP_ANCHOR.x*436+(parkCx-bw/2)/unit;
 var parkY=LAMP_ANCHOR.y*577+(parkCy-bh*.44)/unit;
 var cx=253+(parkX-253)*t,cy=512+(parkY-512)*t;
 var dx=cx-253,dy=cy-512,sc=1-.28*t;
 $("#lampCoverPlate").style.transform="translate("+(dx/227*100).toFixed(2)
  +"%,"+(dy/95*100).toFixed(2)+"%) scale("+sc.toFixed(3)
  +") rotate("+(-7*t).toFixed(2)+"deg)";
 /* 觸控目標跟著殼中心，開殼後固定螢幕尺寸 */
 var hit=$("#lampCoverHit");
 var pw=180/unit,ph=84/unit;
 var pl=(20+((parkX-pw/2)/436*100-20)*t);
 var pt=(84.5+((parkY-ph/2)/577*100-84.5)*t);
 var pwid=(56+(pw/436*100-56)*t);
 var phei=(13.5+(ph/577*100-13.5)*t);
 hit.style.left=pl.toFixed(2)+"%";hit.style.top=pt.toFixed(2)+"%";
 hit.style.width=pwid.toFixed(2)+"%";hit.style.height=phei.toFixed(2)+"%";
 hit.setAttribute("aria-label",t>.5?"燈座殼，拖著合回去":"燈座殼，拖著打開");
 $("#lampWireSvg").style.opacity=clamp(t*1.6,0,1);
 lampEl.classList.toggle("shellOpen",R4.shellOpen);
}
function drawScrew(){
 var tool=$("#screwTool"),hit=$("#screwHit"),pad=$("#screwPad"),home=screwHome();
 tool.style.left=(R4.screwPos.x/436*100)+"%";
 tool.style.top=(R4.screwPos.y/577*100)+"%";
 hit.style.left=tool.style.left;hit.style.top=tool.style.top;
 pad.style.left=(home.x/436*100)+"%";pad.style.top=(home.y/577*100)+"%";
}
var lampCamTimer=null;
function lampCamScale(){
 var zoneW=lampEl.offsetWidth*.59;
 return clamp(Math.min(bench.clientWidth*.82,340)/Math.max(1,zoneW),1.3,1.75);
}
function setLampZoom(on){
 var was=bench.classList.contains("lamp-zoom");
 bench.classList.add("cam-anim");void bench.offsetWidth;
 bench.classList.toggle("lamp-zoom",on);
 if(on)anchorCam(lampEl,LAMP_ANCHOR.x,LAMP_ANCHOR.y,lampCamScale(),.44,-1);
 else clearCam(lampEl,-1);
 clearTimeout(lampCamTimer);
 lampCamTimer=setTimeout(function(){bench.classList.remove("cam-anim");checkBenchTargets()},1180);
 if(was!==on)scheduleTargetCheck();
}
function refreshLamp(){
 if(R4.screwParked)R4.screwPos=screwHome();
 drawLampCover();drawLampWire();drawScrew();
 $("#lampWireHit").style.display=(R4.shellOpen&&!R4.wirePlaced)?"block":"none";
 $("#screwHit").style.display=(R4.shellOpen&&R4.wirePlaced&&!R4.fixed)?"block":"none";
 $("#lampSwitchHit").style.display=R4.shellOpen?"none":"block";
 lampEl.classList.toggle("lit",R4.lit);
 setLampZoom(R4.shellOpen);
}
/* 第四天同第二、三天：短短的觀察思考，不直說故障、不擋兩本書 */
function benchHint4(){
 if(!R4.triedSwitch)return "嗯，先看看。";
 if(!R4.shellOpen)return "嗯，沒反應。";
 if(!R4.diagOk)return "嗯……線垂著。";
 if(!R4.wirePlaced)return "嗯，動手吧。";
 if(!R4.fixed)return "嗯，還差一下。";
 if(!R4.closed)return "擰緊了。把燈座殼合回去。";
 if(!R4.lit)return "合好了。按開關試燈。";
 return "亮了。";
}
function pressLampSwitch(){
 if(S.transitioning||S.phase!=="bench4")return;
 ac();
 if(R4.shellOpen){think(R4.fixed?"先把燈座殼合回去。":"嗯，還沒好。",{stay:true});return}
 if(R4.fixed&&R4.closed){
  if(R4.lit)return;
  R4.lit=true;snd.on();refreshLamp();
  clickTag("亮了！",30,20);
  think("亮了。",{stay:true});
  setTimeout(pullBackToDeliver4,1100);
  return;
 }
 R4.triedSwitch=true;snd.dead();
 clickTag("喀——沒亮",66,64);
 addClue("按開關完全沒反應，燈泡是新的。");
 think("嗯，沒反應。",{stay:true});
}
function openLampShellDone(){
 R4.shellOpen=true;R4.shellT=1;R4.closed=false;snd.unscrew();refreshLamp();
 if(!R4.diagOk){
  setStep("診斷");
  setTimeout(function(){
   if(!inBench())return;
   think("嗯……線垂著。",{stay:true});
   nudgeNotebook();
  },1050);
 }else think(benchHint4(),{stay:true});
 scheduleTargetCheck();
}
function closeLampShellDone(){
 R4.shellOpen=false;R4.shellT=0;R4.closed=R4.fixed;snd.close();refreshLamp();
 think(R4.fixed?"合好了。按開關試燈。":"合上了。還沒好，打開燈座殼繼續。",{stay:true});
 if(R4.fixed)setStep("試燈");
}
function animateLampPos(obj,to,dur,cb){
 var from={x:obj.x,y:obj.y},t0=performance.now();
 (function frame(now){
  var k=clamp((now-t0)/dur,0,1),e=1-Math.pow(1-k,3);
  obj.x=from.x+(to.x-from.x)*e;obj.y=from.y+(to.y-from.y)*e;
  drawLampWire();drawScrew();
  if(k<1)requestAnimationFrame(frame);else if(cb)cb();
 })(t0);
}
function placeLampWire(){
 animateLampPos(R4.wirePos,LAMP_TERM,340,function(){
  R4.wirePlaced=true;snd.snap();refreshLamp();
  addClue("黑色線頭送回空著的端子，還沒擰緊。");
  clickTag("接上了",58,66);
  think("嗯，還差一下。",{stay:true});
  scheduleTargetCheck();
 });
}
function tightenScrew(){
 var tool=$("#screwTool");
 animateLampPos(R4.screwPos,{x:LAMP_TERM.x+46,y:LAMP_TERM.y+34},360,function(){
  snd.unscrew();
  var t0=performance.now(),from=R4.screwAngle;
  (function frame(now){
   var k=clamp((now-t0)/780,0,1);
   R4.screwAngle=from+540*k;
   tool.style.transform="translate(-50%,-50%) rotate("+(-4+Math.sin(k*Math.PI*6)*7).toFixed(1)+"deg)";
   drawLampWire();
   if(k<1)requestAnimationFrame(frame);
   else{
    tool.style.transform="";
    R4.fixed=true;setStep("合上燈座殼");
    if(window.__setManualStage)window.__setManualStage(4);
    snd.snap();
    addClue("端子螺絲擰緊，開關接線接好了。");
    clickTag("擰緊了！",58,66);
    think("擰緊了。把燈座殼合回去。",{stay:true});
    animateLampPos(R4.screwPos,screwHome(),440,function(){
     R4.screwParked=true;drawScrew();
    });
    refreshLamp();scheduleTargetCheck();
   }
  })(t0);
 });
}
function pullBackToDeliver4(){
 if(S.phase!=="bench4")return;
 S.phase="deliverReady4";setStep("交件");
 think("亮了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   bench.classList.remove("lamp-zoom");
   assertGuestAtCounter("laowu");
   $("#lampBtn").classList.add("placed","lit");
   say("hero","修好了，燈亮了。");
   clearChoices();
   addChoice("把工作燈推回去給老吳",deliver4,{primary:true});
  });
 },650);
}
/* 拖拉（點和拖同一套） */
var drag4=null;
function lampPos(e){
 var r=lampEl.getBoundingClientRect();
 return{x:(e.clientX-r.left)/r.width*436,y:(e.clientY-r.top)/r.height*577};
}
function startDrag4(mode,e){
 if(S.transitioning||S.phase!=="bench4")return;
 ac();
 drag4={mode:mode,sx:e.clientX,sy:e.clientY,moved:0,shellT0:R4.shellT,
  grab:lampPos(e),touch:e.pointerType==="touch",
  wire0:{x:R4.wirePos.x,y:R4.wirePos.y},
  screw0:{x:R4.screwPos.x,y:R4.screwPos.y}};
 lampEl.classList.add("dragging");
 try{lampEl.setPointerCapture(e.pointerId)}catch(err){}
}
$("#lampSwitchHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();pressLampSwitch();
});
$("#lampCoverHit").addEventListener("pointerdown",function(e){startDrag4("cover",e)});
$("#lampWireHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();startDrag4("wire",e);
});
$("#screwHit").addEventListener("pointerdown",function(e){
 e.stopPropagation();startDrag4("screw",e);
});
lampEl.addEventListener("pointermove",function(e){
 if(!drag4)return;
 var dx=e.clientX-drag4.sx,dy=e.clientY-drag4.sy;
 drag4.moved=Math.max(drag4.moved,Math.hypot(dx,dy));
 if(drag4.mode==="cover"){
  R4.shellT=clamp(drag4.shellT0-(dy*.8+dx*.45)/(window.__k||1)/clamp(bench.clientHeight*.32,110,200),0,1);
  drawLampCover();
  if(R4.shellT>.55&&!R4.shellOpen)setLampZoom(true);
  else if(R4.shellT<.35&&!R4.shellOpen)setLampZoom(false);
 }else if(drag4.mode==="wire"){
  if(!R4.diagOk||!R4.shellOpen||R4.wirePlaced)return;
  var p=lampPos(e),off=drag4.touch?30:0;
  R4.wirePos.x=clamp(drag4.wire0.x+(p.x-drag4.grab.x),176,348);
  R4.wirePos.y=clamp(drag4.wire0.y+(p.y-drag4.grab.y)-off,462,562);
  drawLampWire();
 }else if(drag4.mode==="screw"){
  if(!R4.wirePlaced||R4.fixed)return;
  R4.screwParked=false;
  var sp=lampPos(e),soff=drag4.touch?26:0;
  R4.screwPos.x=clamp(drag4.screw0.x+(sp.x-drag4.grab.x),110,392);
  R4.screwPos.y=clamp(drag4.screw0.y+(sp.y-drag4.grab.y)-soff,420,660);
  drawScrew();
 }
});
function endDrag4(e){
 if(!drag4)return;
 var d=drag4;drag4=null;
 lampEl.classList.remove("dragging");
 if(d.mode==="cover"){
  if(!R4.shellOpen&&!R4.triedSwitch){
   think("嗯，先看看。",{stay:true});
   R4.shellT=0;refreshLamp();return;
  }
  if(d.moved<10){ /* 輕點不開殼：拖著燈座殼 */
   think("嗯，拖著燈座殼。",{stay:true});
   R4.shellT=R4.shellOpen?1:0;refreshLamp();return;
  }
  if(R4.shellT>.5&&!R4.shellOpen)openLampShellDone();
  else if(R4.shellT<.5&&R4.shellOpen)closeLampShellDone();
  else{R4.shellT=R4.shellOpen?1:0;refreshLamp()}
 }else if(d.mode==="wire"){
  if(!R4.diagOk){
   think("嗯……",{stay:true});nudgeNotebook();
   animateLampPos(R4.wirePos,LAMP_WIRE_HOME,360,null);
   return;
  }
  if(R4.wirePlaced||!R4.shellOpen)return;
  if(Math.hypot(R4.wirePos.x-LAMP_TERM.x,R4.wirePos.y-LAMP_TERM.y)<58)
   placeLampWire();
  else{
   animateLampPos(R4.wirePos,LAMP_WIRE_HOME,380,null);
   think("嗯，再靠近一點。",{stay:true});
  }
 }else if(d.mode==="screw"){
  if(!R4.wirePlaced||R4.fixed)return;
  /* 起子尖端在工具中心左上，中心靠近端子右下就算對上螺絲 */
  if(Math.hypot(R4.screwPos.x-(LAMP_TERM.x+46),R4.screwPos.y-(LAMP_TERM.y+34))<78)
   tightenScrew();
  else{
   animateLampPos(R4.screwPos,screwHome(),380,function(){
    R4.screwParked=true;drawScrew();
   });
   think("嗯，再靠近一點。",{stay:true});
  }
 }
}
lampEl.addEventListener("pointerup",endDrag4);
lampEl.addEventListener("pointercancel",endDrag4);
[["#lampSwitchHit",function(){pressLampSwitch()}],
 ["#lampCoverHit",function(){
   if(!R4.shellOpen&&!R4.triedSwitch){think("嗯，先看看。",{stay:true});return}
   if(R4.shellOpen)closeLampShellDone();else openLampShellDone();
 }],
 ["#lampWireHit",function(){
   if(!R4.diagOk){think("嗯……",{stay:true});nudgeNotebook();return}
   if(!R4.wirePlaced)placeLampWire();
 }],
 ["#screwHit",function(){
   if(R4.wirePlaced&&!R4.fixed)tightenScrew();
 }]].forEach(function(cfg){
 $(cfg[0]).addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();cfg[1]();
 });
});
/* ---- 交件、發現卡、結算 ---- */
function fillDiscovery4(){
 $("#discoveryTitle").textContent="開關";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：開關");
 $("#discoverySvg").innerHTML=
  '<path d="M40 84 H118 M202 84 H280" fill="none" stroke="#43301f" stroke-width="7" stroke-linecap="round"/>'
  +'<circle cx="126" cy="84" r="10" fill="#43301f"/><circle cx="194" cy="84" r="10" fill="#43301f"/>'
  +'<line x1="126" y1="84" x2="190" y2="44" stroke="#1f7a6d" stroke-width="10" stroke-linecap="round"/>'
  +'<path d="M168 84 h18" stroke="#c94f38" stroke-width="5" stroke-dasharray="3 8" stroke-linecap="round"/>'
  +'<circle cx="40" cy="84" r="16" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<text x="160" y="126" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">合上通路，打開斷路</text>';
 $("#discoveryBody").innerHTML="開關是電路圈上的一扇門：<strong>合上，電走得完一圈；打開，圈就斷了</strong>。"
  +"門後面的接線鬆脫、接錯端子，門合上電也過不去——把線頭接回端子、<strong>螺絲擰緊</strong>，才算真的接好。有插頭的燈，<strong>先拔插頭再拆，請大人陪同</strong>。";
 discPic(4);
}
function deliver4(){
 if(S.done4)return;
 assertGuestAtCounter("laowu");
 S.done4=true;S.phase="leaving4";setStep("交件");snd.good();
 lampEl.style.transform="";
 var lb=$("#lampBtn");lb.classList.add("placed","lit");
 mood(A.laowu,"happy");
 var sprite=$("#laowuSprite"),img=$("#laowuSpriteImg");
 img.src=assetUrl(__I[18]);spriteScale("laowu","jump");
 sprite.style.setProperty("--dur","1.45s");
 sprite.classList.add("once");
 spriteIn(sprite,$("#laowuMount"));
 say("laowu","亮了！……你爺爺說得對，這燈骨架好。咳，接線這事，還是你眼睛利。");
 clearChoices();
 guestLeaves({who:"laowu",wrap:$("#laowuWrap"),sprite:sprite,img:img,
  mount:$("#laowuMount"),item:lb,walkSrc:assetUrl(__I[20]),walkDur:"1.7s",
  jumpMs:2800,pauseMs:1400,doorMs:2700,outMs:2400,
  farewell:"謝謝你。晚上補鞋，又有光了。改天來巷口，我給你補鞋底。",
  doorLine:"風鈴輕輕響——老吳抱著工作燈，慢慢走出店門。",
  onGone:function(){closeShopEvening(4)}});
}



/* ================= 第五到七天 =================
   難度遞增、引導遞減：思考文字短、觀察式、不直說故障、不擋兩本書；
   工具/備用零件小而醒目、停中央空區淺色木墊、好發現好拖。
   第五天小滿回來（串聯）、第六天老吳玩具屋（並聯）、第七天阿國招牌（保險絲）。 */
function hideNewBenches(){
 bench.classList.remove("designBench");
 ["#benchTorch5","#benchHouse","#benchSign","#benchRadio8","#benchCar9","#benchMusic",
  "#benchStar","#benchSign12","#benchShopSign","#benchCar14","#benchRadio15","#benchSign16",
  "#benchNight17","#benchStall18","#benchShop19","#benchTown20","#benchHidden"]
 .forEach(function(sel){
  $(sel).classList.remove("show");
 });
}
function refreshNewBench(day){
 bench.classList.toggle("designBench",day>=17);
 if(day===5)refreshTorch5();else if(day===6)refreshHouse();else if(day===7)refreshSign();
 else if(day===8)refreshRadio8();else if(day===9)refreshCar9();else if(day===10)refreshMusic();
 else if(day===11)refreshStar();else if(day===12)refreshSign12();else if(day===13)refreshShop();
 else if(day===14)refreshCar14();else if(day===15)refreshRadio15();else if(day===16)refreshSign16();
 else if(day===17)refreshNight17();else if(day===18)refreshStall18();else if(day===19)refreshShop19();else if(day===20)refreshTown20();
}
function enterBenchNew(day){
 /* 已合上完成品就不再進工作檯（零件都收在裡面）：直接交件，
    任何順序、任何入口都走得到交件 */
 if(day>=17&&designState(day).closed){DES_CFG[day].pullBack();return}
 hideNewBenches();
 $("#benchTorch").style.display="none";
 $("#benchRadio").classList.remove("show");
 $("#benchCar").classList.remove("show");
 $("#benchLamp").classList.remove("show");
 $("#flipTag").classList.remove("show");
 var scene=$(day===5?"#benchTorch5":day===6?"#benchHouse":day===7?"#benchSign":
  day===8?"#benchRadio8":day===9?"#benchCar9":day===10?"#benchMusic":
  day===11?"#benchStar":day===12?"#benchSign12":day===13?"#benchShopSign":
  day===14?"#benchCar14":day===15?"#benchRadio15":day===16?"#benchSign16":
  day===17?"#benchNight17":day===18?"#benchStall18":day===20?"#benchTown20":"#benchShop19");
 scene.classList.add("show");
 S.phase="bench"+day;
 bench.setAttribute("aria-label",day===5?"工作檯：檢查並修理貼紙手電筒":
  day===6?"工作檯：檢查並修理玩具屋":day===7?"工作檯：檢查並修理夜市招牌":
  day===8?"工作檯：檢查並修理收音機":day===9?"工作檯：檢查並修理玩具車":
  day===10?"工作檯：檢查並修理音樂盒":day===11?"工作檯：接好星星燈的雙控開關":
  day===12?"工作檯：設計彈珠台的電路":day===13?"工作檯：檢查並修理店招牌":
  day===14?"工作檯：檢查雙馬達玩具車":day===15?"工作檯：檢查並修理收音機":
  day===16?"工作檯：檢查並修理旋轉木馬":
  day===17?"工作檯：設計妹妹的夜燈":day===18?"工作檯：設計攤位雙燈":
  day===20?"工作檯：自己設計小鎮慶典燈":"工作檯：設計招牌燈與工作燈");
 refreshNewBench(day);
 var Rn=day===5?R5:day===6?R6:day===7?R7:day===8?R8:day===9?R9:day===10?R10:day===11?R11:day===12?R12:day===13?R13:day===14?R14:day===15?R15:day===16?R16:designState(day);
 var coverOpen=day===5?R5.capOpen:Rn.coverOpen;
 setStep(day>=17&&!Rn.diagOk?"記需求":coverOpen&&!Rn.diagOk?"診斷":
  day===5?(R5.battState==="inOk"?(R5.closed?"試燈":"合上尾蓋"):"放大檢查"):
  day===6?(R6.fixed?(R6.testA&&R6.testB&&R6.coverOpen?"合上外殼":"試燈"):"放大檢查"):
  day===7?(R7.fixed?(R7.tested&&R7.coverOpen?"合上外殼":"試燈"):"放大檢查"):
  day===8?(R8.fixed?(R8.tested&&R8.coverOpen?"合上外殼":"試聽"):"放大檢查"):
  day===9?(R9.fixed?(R9.tested&&R9.coverOpen?"合上外殼":"試燈"):"放大檢查"):
  day===10?(R10.fixed?(R10.tested&&R10.coverOpen?"合上外殼":"試聽"):"放大檢查"):
  day===11?(R11.fixed?(R11.testA&&R11.testB&&R11.coverOpen?"合上外殼":"試燈"):"放大檢查"):
  day===12?(R12.fixed?(R12.tested&&R12.coverOpen?"合上外殼":"試燈"):"放大檢查"):
  day===13?(R13.fixed?(R13.tested&&R13.coverOpen?"合上外殼":"試燈"):"放大檢查"):
  day===14?(R14.fixed?(R14.tested&&R14.coverOpen?"合上外殼":"試車"):"放大檢查"):
  day===15?(R15.fixed?(R15.tested&&R15.coverOpen?"合上外殼":"試聽"):"放大檢查"):
  day===16?(R16.fixed?(R16.tested&&R16.coverOpen?"合上外殼":"試燈"):"放大檢查"):
  (Rn.fixed?(Rn.tested?"裝上外殼":"試燈"):"設計"));
 transitionToBench(function(){
  if(day>=17)refreshNewBench(day);
  think(day===5?benchHint5():day===6?benchHint6():day===7?benchHint7():
   day===8?benchHint8():day===9?benchHint9():day===10?benchHint10():
   day===11?benchHint11():day===12?benchHint12():day===13?benchHint13():
   day===14?benchHint14():day===15?benchHint15():day===16?benchHint16():
   benchHintDesign(day),{stay:true});
  if(coverOpen&&!Rn.diagOk)nudgeNotebook();
  scheduleTargetCheck();
 });
}
/* 通用拖曳：位置以場景百分比計，手指拖到哪物件跟到哪。
   輕點零件不會自動到位——修理靠親手拖；輕點只回一句觀察，
   例外是轉電池方向、晃電線這類檢查動作。鍵盤 Enter 是無障礙等同操作。 */
function tapStill(){snd.pop();think("嗯，它還在原地。",{stay:true})}
var dragNew=null;
function makeDraggable(hit,scene,opts){
 hit.addEventListener("pointerdown",function(e){
  if(S.transitioning)return;
  if(opts.canDrag&&!opts.canDrag()){if(opts.onBlocked)opts.onBlocked();return}
  ac();e.preventDefault();
  var r=scene.getBoundingClientRect();
  dragNew={hit:hit,scene:scene,opts:opts,sx:e.clientX,sy:e.clientY,
   from:opts.getPos(),rect:r,moved:0};
  try{hit.setPointerCapture(e.pointerId)}catch(err){}
 });
 hit.addEventListener("pointermove",function(e){
  if(!dragNew||dragNew.hit!==hit)return;
  var dx=e.clientX-dragNew.sx,dy=e.clientY-dragNew.sy;
  dragNew.moved=Math.max(dragNew.moved,Math.hypot(dx,dy));
  if(dragNew.moved<6)return;
  hideThoughtGhost(true);
  opts.setPos({x:clamp(dragNew.from.x+dx/dragNew.rect.width*100,2,98),
               y:clamp(dragNew.from.y+dy/dragNew.rect.height*100,2,98)});
 });
 function end(e){
  if(!dragNew||dragNew.hit!==hit)return;
  var d=dragNew;dragNew=null;hideThoughtGhost(false);
  if(d.moved<8){if(opts.onTap)opts.onTap()}
  else if(opts.onDrop)opts.onDrop(opts.getPos());
 }
 hit.addEventListener("pointerup",end);
 hit.addEventListener("pointercancel",end);
}
function hideThoughtGhost(on){
 $("#thoughtLine").classList.toggle("ghost",!!on);
}
function animatePosTo(obj,to,dur,cb,draw){
 var from={x:obj.x,y:obj.y},t0=performance.now();
 (function frame(now){
  var k=clamp((now-t0)/dur,0,1),e=1-Math.pow(1-k,3);
  obj.x=from.x+(to.x-from.x)*e;obj.y=from.y+(to.y-from.y)*e;
  if(draw)draw();
  if(k<1)requestAnimationFrame(frame);else if(cb)cb();
 })(t0);
}
function rightDiagNew(btn){
 var day=S.day,Rn=day===5?R5:day===6?R6:day===7?R7:day===8?R8:day===9?R9:day===10?R10:day===11?R11:day===12?R12:day===13?R13:day===14?R14:day===15?R15:day===16?R16:designState(day);
 if(Rn.diagOk)return;
 Rn.diagOk=true;snd.good();setStep(day>=17?"設計":"修理");
 addClue(day===5?"診斷：一顆新電池配一顆舊電池，舊的沒力、電壓被拖下來，所以變暗；兩顆一起換新。":
  day===6?"診斷：兩房串聯同亮同滅，改並聯各走各的路。":
  day===7?"診斷：四串全擠一路，一路電流太大，保險絲燒斷保護線路；分到二路，每路只扛兩串。":
  day===8?"診斷：電線內部斷裂、外皮還在，接觸不良。":
  day===9?"診斷：燈泡燈絲燒斷，電有到也亮不起來。":
  day===10?"診斷：電池沒電、開關接線又鬆，複合故障。":
  day===11?"診斷：兩條往返線接雙控，門口床邊都能控制。":
  day===12?"診斷：六串分兩路，再裝保險絲。":
  day===13?"診斷：保險絲、接線、燈泡，三處都壞。":
  day===14?"診斷：沒壞，兩個馬達並聯用電太兇，電池一下就沒電。":
  day===15?"診斷：喇叭接點氧化又鬆，電阻變大，電過不順。":
  day===16?"診斷：兩串串聯分壓，顆數不同亮度不均，改並聯各走各的路。":
  day===17?"需求：夜燈夠亮不刺眼，開關在床邊。":
  day===18?"需求：兩盞燈各開各的，一盞壞了另一盞不跟著滅。":
  day===20?"需求：小鎮慶典燈自己設計，亮、安全、好開關。":
  "需求：招牌加工作燈共用大電池，開關在櫃檯，保護線路。");
 var fb=$("#diagFeedback");fb.className="ok";
 fb.textContent=DIAG_DONE_TEXT[day];
 $$(".stampBtn").forEach(function(b){b.disabled=true});
 if(btn)btn.classList.add("stamped");
 refreshNewBench(day);
 setTimeout(function(){
  closeNotebook();
  if(inBench())think(day>=17?"嗯，零件上板，點圓點接線。":"嗯，動手吧。",{stay:true});
  else{say("hero",day>=17?"嗯，回去設計。":"嗯，回去試試。");renderAskDay(day)}
 },850);
}
/* ---- 第五天：小滿的貼紙手電筒 ---- */
var QUESTIONS5=[
 {id:"dim",q:"什麼時候開始變暗的？",
  a:"露營回來就暗暗的。妹妹怕黑，我把手電筒借她一晚，回來就變暗了。",
  clue:"露營借給妹妹一晚，回來變暗——電池可能被用舊了。"},
 {id:"battery",q:"換過電池嗎？",
  a:"換了……我只換了一顆新的，另一顆還是舊的。還是暗。貼紙是露營時貼的，我有好好保管它。",
  clue:"只換一顆新電池，另一顆還是舊的——新舊混用，電不夠力。"},
 {id:"sister",q:"妹妹還怕黑嗎？",
  a:"她現在敢自己睡了！她說手電筒借她一晚就夠了。換我……我也沒那麼怕了。",
  clue:"妹妹敢自己睡了；小滿也不那麼怕黑了。"}
];
function renderAsk5(){renderAskNew(5)}
function benchHint5(){
 if(R5.battState==="inOk"&&!R5.closed)
  return R5.lit==="bright"?"亮了。把尾蓋合回去。":"裝好了。把尾蓋合回去。";
 if(R5.battState==="inOk")return "合好了。按開關試燈。";
 if(R5.capOpen&&!R5.diagOk)return "嗯……一顆灰灰的。";
 if(R5.capOpen)return "嗯，動手吧。";
 if(R5.triedSwitch||R5.shook)return "嗯……暗暗的。";
 return "嗯，先看看。";
}
var BATT5_SLOT={x:24.3,y:51.8},BATT5_PAD={x:51,y:90};
function refreshTorch5(){
 var el=$("#benchTorch5");
 el.classList.toggle("capOpen",R5.capOpen);
 el.classList.toggle("dim",R5.lit==="dim");
 el.classList.toggle("bright",R5.lit==="bright");
 var old=$("#battSpare5"),nw=$("#battNew5"),hit=$("#battSpareHit");
 /* 筒裡兩顆：一顆新的（battIn5）、一顆舊的灰灰的（battSpare5）；
    舊的拖出來放木墊，新的備用電池（battNew5）才出現，拖進去換。 */
 var oldPos=(R5.battState==="oldOut"||R5.battState==="inOk"||R5.battState==="inWrong")?{x:22,y:90}:R5.battPos;
 old.style.left=oldPos.x+"%";old.style.top=oldPos.y+"%";
 old.style.transform="translate(-50%,-50%) rotate(90deg)";
 old.style.opacity=R5.capOpen?1:0;
 var newIn=R5.battState==="inOk"||R5.battState==="inWrong";
 var newPos=newIn?BATT5_SLOT:R5.battPos;
 nw.style.left=newPos.x+"%";nw.style.top=newPos.y+"%";el.classList.toggle("spareOut",R5.battState!=="oldIn");
 nw.style.transform="translate(-50%,-50%) rotate("+((R5.battState==="inOk"||R5.battFlipped)?90:-90)+"deg)";
 nw.style.opacity=(R5.capOpen&&R5.battState!=="oldIn")?1:0;
 var hitPos=R5.battState==="oldIn"?BATT5_SLOT:newPos;
 hit.style.left=hitPos.x+"%";hit.style.top=hitPos.y+"%";
 hit.style.display=(R5.capOpen&&R5.battState!=="inOk")?"block":"none";
 hit.setAttribute("aria-label",R5.battState==="oldIn"
  ?"舊電池，灰灰的，拖出來放到木墊上":"新電池，拖進電池筒，輕點轉方向");
}
function pressSwitch5(){
 if(S.transitioning||S.phase!=="bench5")return;
 ac();
 if(R5.lit!=="off"){R5.lit="off";snd.dead();refreshTorch5();
  think(R5.battState==="inOk"&&!R5.closed?"關掉了。合上尾蓋，或再按一次。":"嗯，關掉了。",{stay:true});return}
 R5.triedSwitch=true;
 if(R5.battState==="inOk"){
  R5.lit="bright";snd.on();refreshTorch5();
  clickTag("亮了！",78,16);
  if(!R5.closed)setStep("合上尾蓋");
  think(R5.closed?"亮了。":"亮了。把尾蓋合回去。",{stay:true});
  if(R5.closed)setTimeout(pullBackToDeliver5,1100);
 }else{
  R5.lit="dim";snd.dead();refreshTorch5();
  clickTag("暗暗的……",78,16);
  addClue("按開關只有暗暗的光，電不夠力。");
  think("嗯……暗暗的。",{stay:true});
 }
 scheduleTargetCheck();
}
function shakeTorch5(){
 if(S.transitioning||S.phase!=="bench5")return;
 ac();snd.rattle();R5.shook=true;
 var el=$("#benchTorch5");
 el.classList.remove("shaking");void el.offsetWidth;el.classList.add("shaking");
 clickTag("沒鬆動聲……",34,16);
 addClue("搖起來沒有鬆動聲，裡面沒鬆——暗不是因為斷開。");
 think("嗯，沒鬆動聲。");
}
function toggleCap5(){
 if(S.transitioning||S.phase!=="bench5")return;
 ac();
 if(!R5.capOpen){
  if(!R5.triedSwitch&&!R5.shook){think("嗯，先看看。",{stay:true});return}
  R5.capOpen=true;R5.closed=false;snd.unscrew();refreshTorch5();
  if(!R5.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……一顆灰灰的。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint5(),{stay:true});
 }else{
  R5.capOpen=false;R5.closed=R5.battState==="inOk";snd.close();refreshTorch5();
  if(R5.closed&&R5.lit==="bright")setTimeout(pullBackToDeliver5,700);
  else if(R5.closed){setStep("試燈");think("合好了。按開關試燈。",{stay:true})}
  else think("合上了。還沒好，打開尾蓋繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function removeOldBatt5(){
 R5.battState="oldOut";R5.battPos={x:BATT5_PAD.x,y:BATT5_PAD.y};R5.battFlipped=false;
 snd.pop();refreshTorch5();scheduleTargetCheck();
 addClue("舊電池拿出來了，灰灰的、沒力了。");
 think("舊的拿出來了。換上新的，方向看筒身標示。",{stay:true});
}
function insertBatt5(){
 R5.battState=R5.battFlipped?"inOk":"inWrong";
 animatePosTo(R5.battPos,BATT5_SLOT,360,function(){
  refreshTorch5();
  if(R5.battState==="inOk"){
   snd.snap();setStep("合上尾蓋");
   if(window.__setManualStage&&window.__getManualStage()<5)window.__setManualStage(5);
   addClue("兩顆都是新電池、首尾相接，串聯電壓夠了。");
   clickTag("裝好了！",30,40);
   if(R5.lit==="dim"){R5.lit="bright";snd.on();refreshTorch5();
    think("亮了。把尾蓋合回去。",{stay:true})}
   else think("裝好了。把尾蓋合回去。",{stay:true});
  }else{
   snd.dead();think("嗯，還是不對。",{stay:true});
  }
  scheduleTargetCheck();
 },refreshTorch5);
}
function returnBatt5(){
 R5.battPos={x:BATT5_PAD.x,y:BATT5_PAD.y};
 if(R5.battState==="inWrong")R5.battState="oldOut";
 animatePosTo(R5.battPos,BATT5_PAD,360,function(){refreshTorch5();scheduleTargetCheck()},refreshTorch5);
}
function pullBackToDeliver5(){
 if(S.phase!=="bench5")return;
 S.phase="deliverReady5";setStep("交件");
 think("亮了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("xiaoman");
   var t=$("#torchBtn");t.classList.add("placed","lit");t.classList.remove("dim");
   say("hero","修好了，這次真的亮。");
   clearChoices();
   addChoice("把手電筒推回去給小滿",deliver5,{primary:true});
  });
 },650);
}
function fillDiscovery5(){
 $("#discoveryTitle").textContent="串聯";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：串聯");
 $("#discoverySvg").innerHTML=
  '<rect x="52" y="52" width="86" height="44" rx="9" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3.5"/>'
  +'<rect x="138" y="64" width="13" height="20" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="95" y="82" text-anchor="middle" font-size="18" font-weight="900" fill="#7a5d14">－　＋</text>'
  +'<rect x="151" y="52" width="86" height="44" rx="9" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3.5"/>'
  +'<rect x="237" y="64" width="13" height="20" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="194" y="82" text-anchor="middle" font-size="18" font-weight="900" fill="#7a5d14">－　＋</text>'
  +'<circle cx="282" cy="74" r="24" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<path d="M272 90 L277 68 L282 80 L287 68 L292 90" fill="none" stroke="#e08a1e" stroke-width="3" stroke-linecap="round"/>'
  +'<text x="160" y="132" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">首尾相接，力氣相加</text>';
 $("#discoveryBody").innerHTML="兩顆電池<strong>首尾相接</strong>串成一串，電壓相加，燈才夠亮。"
  +"一顆新電池配一顆舊電池，舊的沒力，會把整串電壓拖下來，燈就暗暗的；只換一顆也一樣暗。<strong>串聯</strong>就是排隊接力，一個人沒力，整隊都慢——電池要兩顆一起換新。";
 discPic(5);
}
function deliver5(){deliverNew(5)}
/* ---- 第六天：老吳的玩具屋 ---- */
var QUESTIONS6=[
 {id:"rooms",q:"兩房一起亮？",
  a:"嗯。孫子玩扮家家酒，娃娃要在臥房睡覺，娃娃爺爺還在客廳看報。一按，兩間一起滅，他說這樣不像真的家。",
  clue:"玩具屋一個開關管兩間：娃娃睡了要關臥房，客廳的小燈要留著。"},
 {id:"wired",q:"線是誰接的？",
  a:"我接的。兩盞燈串在同一條路上，我以為這樣省線。……別跟孫子說。",
  clue:"玩具屋裡兩盞小燈，被老吳串在同一條路上。"},
 {id:"why",q:"這玩具屋是買的嗎？",
  a:"我一塊一塊釘的，孫子每週來玩。買一間新的，就不是這間了。",
  clue:"玩具屋是老吳一塊一塊釘的，孫子每週來都要玩。"}
];
function renderAsk6(){renderAskNew(6)}
function benchHint6(){
 if(R6.fixed&&R6.testA&&R6.testB&&R6.coverOpen)return "兩房都亮過了。把外殼合回去。";
 if(R6.fixed&&R6.testA&&R6.testB)return "嗯，好了。";
 if(R6.fixed&&(R6.testA||R6.testB))return "另一房也按按看。";
 if(R6.fixed)return "接好了。兩房開關都按按看。";
 if(R6.coverOpen&&!R6.diagOk)return "嗯……連在一起。";
 if(R6.coverOpen)return "嗯，動手吧。";
 if(R6.triedA)return "嗯……一起滅。";
 return "嗯，先看看。";
}
var PLUG6_HOME={x:45.5,y:52.7},PLUG6_TARGET={x:68.1,y:40.7};
var SWITCH_A6={x:40.9,y:63.6},SWITCH_B6_SLOT={x:68.1,y:63.6},SWITCH_B6_PAD={x:50,y:84};
function houseLit(){
 if(!R6.fixed)return{lit1:false,lit2:false,dim:R6.onA};
 return{lit1:R6.onA,lit2:R6.onB,dim:false};
}
function refreshHouse(){
 var el=$("#benchHouse"),lit=houseLit();
 el.classList.toggle("coverOpen",R6.coverOpen);
 el.classList.toggle("lit1",lit.lit1);
 el.classList.toggle("lit2",lit.lit2);
 el.classList.toggle("dimBoth",lit.dim);
 var aPos=R6.coverOpen?SWITCH_A6:{x:50,y:62};
 var a=$("#switchA6");a.style.left=aPos.x+"%";a.style.top=aPos.y+"%";
 a.classList.toggle("on",R6.onA);
 var slot=$("#switchBSlot6");slot.style.left=SWITCH_B6_SLOT.x+"%";slot.style.top=SWITCH_B6_SLOT.y+"%";
 slot.style.display=(R6.coverOpen&&!R6.switchBIn)?"":"none";
 var b=$("#switchB6");
 var bp=R6.switchBIn?SWITCH_B6_SLOT:R6.switchBPos;
 b.style.left=bp.x+"%";b.style.top=bp.y+"%";
 b.classList.toggle("on",R6.onB);
 b.style.opacity=R6.coverOpen?1:0;
 var plug=$("#plug6");
 plug.style.left=R6.plugPos.x+"%";plug.style.top=R6.plugPos.y+"%";
 plug.style.opacity=R6.coverOpen?1:0;
 plug.classList.toggle("connected",R6.plugMoved);
 drawHouseWires();
 $("#houseWireSvg").style.opacity=R6.coverOpen?1:0;
 var ah=$("#switchAHit6");ah.style.left=aPos.x+"%";ah.style.top=aPos.y+"%";
 var bh=$("#switchBHit6");bh.style.left=SWITCH_B6_SLOT.x+"%";bh.style.top=SWITCH_B6_SLOT.y+"%";
 bh.style.display=R6.switchBIn?"block":"none";
 var ph=$("#plugHit6");ph.style.left=R6.plugPos.x+"%";ph.style.top=R6.plugPos.y+"%";
 ph.style.display=(R6.coverOpen&&!R6.plugMoved)?"block":"none";
 var dh=$("#switchBDragHit6");dh.style.left=bp.x+"%";dh.style.top=bp.y+"%";
 dh.style.display=(R6.coverOpen&&!R6.switchBIn)?"block":"none";
 $("#houseCoverHit").style.display="block";
 $("#houseCoverHit").setAttribute("aria-label",
  R6.coverOpen?"玩具屋外殼，拖著合回去":"玩具屋外殼，拖著拆開");
 el.classList.toggle("readyClose",R6.fixed&&R6.testA&&R6.testB&&R6.coverOpen);
}
function drawHouseWires(){
 /* 面板座標 760x270：＋軌 y55、－軌 y252、電池左、兩條支路 x300/x540。
    奶油 ABS 背板：電池座＋彈簧片、電線用線夾固定、燈座與開關座、
    線耳端子螺絲；插頭沒接上時端子露出，接上由插頭本體壓住。 */
 var plugPx=(R6.plugPos.x-7)/86*760,plugPy=(R6.plugPos.y-33)/38*270;
 var lit=houseLit(),s=cDefs("h6");
 for(var rx=118;rx<760;rx+=96)
  s+='<path d="M'+rx+' 14 V256" stroke="rgba(150,110,55,.1)" stroke-width="7"/>';
 s+=cCornerScrews("h6",760,270,24);
 /* 電池座：座槽、頂部接點片、底部彈簧片 */
 s+='<rect x="22" y="104" width="86" height="146" rx="13" fill="rgba(150,110,55,.28)"'
  +' stroke="rgba(150,110,55,.5)" stroke-width="2.4"/>'
  +'<rect x="30" y="112" width="70" height="130" rx="10" fill="rgba(90,60,25,.3)"/>'
  +cSpring(65,238,36,17,false)
  +'<rect x="46" y="100" width="38" height="11" rx="4" fill="url(#h6brass)"'
  +' stroke="rgba(110,75,10,.6)" stroke-width="1.6"/>'
  +cBattery("h6",65,172,56,104);
 /* ＋／－主線：自然垂彎＋線夾 */
 s+=cWire("M65 112 C65 82 86 57 132 55 L648 55","red",10);
 s+=cWire("M65 246 C65 252 90 252 132 252 L648 252","black",10);
 s+=cSolder("h6",65,108,7)+cSolder("h6",65,247,7);
 [196,448,622].forEach(function(cx){s+=cClip(cx,55,0,false)});
 [196,448,622].forEach(function(cx){s+=cClip(cx,252,0,true)});
 s+=cLabel(118,42,"＋",22,"middle","#a52a1c");
 s+=cLabel(118,242,"－",22,"middle","#3a332a");
 /* 客廳支路：＋軌 -> 燈座 -> 開關A -> －軌 */
 s+=cWire("M300 55 C300 66 300 72 300 80","red",9);
 s+=cWire("M300 134 C300 160 300 178 300 196","red",9);
 s+=cWire("M300 238 C300 244 300 248 300 252","black",9);
 s+=cBulb("h6",300,105,23,lit.lit1||lit.dim);
 s+=cSwitchBase("h6",300,217,82,54);
 s+=cLabel(300,178,"客廳",20,"middle","#6d4a2a");
 /* 臥房支路：插頭線 -> 燈座 -> 開關B座 -> －軌 */
 s+=cWire("M540 134 C540 160 540 178 540 196","red",9);
 s+=cWire("M540 238 C540 244 540 248 540 252","black",9);
 s+=cBulb("h6",540,105,23,lit.lit2||lit.dim);
 s+=cSwitchBase("h6",540,217,82,54);
 if(!R6.switchBIn)
  s+=cLug("h6",540,196,10,0,false)+cLug("h6",540,238,10,180,false);
 s+=cLabel(540,178,"臥房",20,"middle","#6d4a2a");
 /* 串聯接點與＋軌目標端子：墊圈＋螺絲，線耳壓上去才算接上 */
 s+=cWire("M300 140 C314 140 326 140 340 140","red",9);
 s+=cScrew("h6",340,140,13,24,"brass");
 s+=cScrew("h6",540,55,13,52,"brass");
 /* 臥房紅線：插頭壓接筒出線，垂彎到臥房燈座 */
 s+=cWire("M"+plugPx.toFixed(0)+" "+(plugPy-22).toFixed(0)
  +" C"+(plugPx+78).toFixed(0)+" "+(plugPy-52).toFixed(0)
  +" 468 30 540 80","red",9);
 $("#houseWireSvg").innerHTML=s;
}
function pressSwitchA6(){
 if(S.transitioning||S.phase!=="bench6")return;
 ac();R6.triedA=true;R6.onA=!R6.onA;
 if(R6.onA)snd.on();else snd.dead();
 refreshHouse();
 if(!R6.fixed){
  addClue("按開關兩房一起亮、一起滅，串在同一條路上。");
  think(R6.onA?"嗯……一起亮。":"嗯……一起滅。",{stay:true});
 }else{
  if(R6.onA)R6.testA=true;
  think(R6.onA?(R6.testB?"嗯，客廳亮了。":"客廳亮了。臥房也按按看。")
   :"嗯，客廳滅了。",{stay:true});
  checkHouseDone();
 }
 scheduleTargetCheck();
}
function pressSwitchB6(){
 if(S.transitioning||S.phase!=="bench6"||!R6.switchBIn)return;
 ac();R6.onB=!R6.onB;
 if(R6.onB){snd.on();R6.testB=true}else snd.dead();
 refreshHouse();
 think(R6.onB?(R6.testA?"嗯，臥房亮了。":"臥房亮了。客廳也按按看。")
  :"嗯，臥房滅了。",{stay:true});
 checkHouseDone();
 scheduleTargetCheck();
}
/* 兩房都試亮過就算成功記住：之後關掉任一房、或先合外殼再試，都不卡關 */
function checkHouseDone(){
 if(!(R6.fixed&&R6.testA&&R6.testB))return;
 if(R6.coverOpen){
  setStep("合上外殼");refreshHouse();
  think("兩房都亮過了。把外殼合回去。",{stay:true});
 }else setTimeout(pullBackToDeliver6,700);
}
function toggleHouseCover(){
 if(S.transitioning||S.phase!=="bench6")return;
 ac();
 if(!R6.coverOpen){
  if(!R6.triedA){think("嗯，先看看。",{stay:true});return}
  R6.coverOpen=true;R6.closed=false;snd.unscrew();refreshHouse();
  if(!R6.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……連在一起。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint6(),{stay:true});
 }else{
  R6.coverOpen=false;R6.closed=R6.fixed;snd.close();refreshHouse();
  if(R6.fixed&&R6.testA&&R6.testB){
   think("嗯，好了。",{stay:true});
   setTimeout(pullBackToDeliver6,800);
  }else if(R6.fixed){setStep("試燈");think("合好了。兩房開關都按按看。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function houseFixedCheck(){
 if(R6.plugMoved&&R6.switchBIn&&!R6.fixed){
  R6.fixed=true;setStep("試燈");
  if(window.__setManualStage&&window.__getManualStage()<6)window.__setManualStage(6);
  addClue("臥房改接並聯、裝上自己的開關，兩房各走各的路。");
  clickTag("接好了！",50,30);think("接好了。兩房開關都按按看。",{stay:true});
 }
 refreshHouse();scheduleTargetCheck();
}
function pullBackToDeliver6(){
 if(S.phase!=="bench6"||!(R6.fixed&&R6.testA&&R6.testB&&!R6.coverOpen))return;
 S.phase="deliverReady6";setStep("交件");
 think("嗯，好了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("laowu");
   $("#houseBtn").classList.add("placed","lit");
   say("hero","修好了，兩房各開各的。");
   clearChoices();
   addChoice("把玩具屋推回去給老吳",deliver6,{primary:true});
  });
 },650);
}
function fillDiscovery6(){
 $("#discoveryTitle").textContent="並聯";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：並聯");
 $("#discoverySvg").innerHTML=
  '<path d="M70 30 H250 M70 30 V120 M250 30 V120 M70 120 H250" fill="none" stroke="#43301f" stroke-width="6" stroke-linecap="round"/>'
  +'<circle cx="120" cy="75" r="24" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<circle cx="200" cy="75" r="24" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<path d="M120 30 V51 M120 99 V120 M200 30 V51 M200 99 V120" stroke="#43301f" stroke-width="6"/>'
  +'<rect x="34" y="52" width="36" height="52" rx="7" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3"/>'
  +'<text x="120" y="140" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">客廳</text>'
  +'<text x="200" y="140" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">臥房</text>'
  +'<text x="160" y="20" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">各走各的路</text>';
 $("#discoveryBody").innerHTML="每盞燈<strong>自己一條路、自己一個開關</strong>，就是<strong>並聯</strong>。"
  +"關一盞，另一盞照亮；一盞壞了，另一盞也不受影響。";
 discPic(6);
}
function deliver6(){deliverNew(6)}
/* ---- 第七天：阿國的夜市招牌 ---- */
var QUESTIONS7=[
 {id:"added",q:"加了幾串燈？",
  a:"原本兩串，我加到四串，全接在同一排插座。生意好嘛，亮一點客人多。",
  clue:"原本兩串加到四串，全接同一排——電流全擠在一條線。"},
 {id:"hot",q:"線有發熱嗎？",
  a:"有，摸起來熱熱的。一開就跳，保險絲燒了。燒斷之後就完全沒反應，我不敢再開。",
  clue:"線發熱、一開就跳電，保險絲燒斷；燒斷後完全沒反應。"},
 {id:"why",q:"招牌用很久了？",
  a:"十年了！剛擺攤時沒錢，是你爺爺幫我接的線，說等我賺錢再給。後來我要給，他又說忘了。客人都認這個，不能換。",
  clue:"擺攤十年的招牌，線是爺爺幫他接的；客人認這個，不能換。"}
];
function renderAsk7(){renderAskNew(7)}
function benchHint7(){
 if(R7.lit&&R7.coverOpen)return "亮了。把外殼合回去。";
 if(R7.tested&&R7.coverOpen)return "亮過了。把外殼合回去。";
 if(R7.fixed&&!R7.tested)return "好了。按開關試試看。";
 if(R7.coverOpen&&!R7.diagOk)return "嗯……黑了。";
 if(R7.coverOpen)return "嗯，動手吧。";
 if(R7.triedSwitch)return "嗯，沒反應。";
 return "嗯，先看看。";
}
var PLUG7={a:{x:38.1,y:42.3},b:{x:45.3,y:42.3},
 cHome:{x:52.7,y:42.3},dHome:{x:60,y:42.3},
 cTarget:{x:70.3,y:42.3},dTarget:{x:77.8,y:42.3}};
var FUSE7_HOLDER={x:22.5,y:44},FUSE7_PAD={x:50,y:84};
var SIGN_SWITCH7={x:86.3,y:53.2};
function refreshSign(){
 var el=$("#benchSign");
 el.classList.toggle("coverOpen",R7.coverOpen);
 el.classList.toggle("readyClose",R7.fixed&&R7.tested&&R7.coverOpen);
 el.classList.toggle("lit",R7.lit);
 $("#fuseCoverHit7").setAttribute("aria-label",
  R7.coverOpen?"招牌外殼，拖著合回去":"招牌外殼，拖著拆開");
 el.classList.toggle("hot",R7.triedSwitch&&R7.fuseIn&&!(R7.plugCMoved&&R7.plugDMoved));
 var swPos=R7.coverOpen?SIGN_SWITCH7:{x:80,y:66};
 var sw=$("#signSwitch7");sw.style.left=swPos.x+"%";sw.style.top=swPos.y+"%";
 sw.classList.toggle("on",R7.lit);
 var sh=$("#signSwitchHit7");sh.style.left=swPos.x+"%";sh.style.top=swPos.y+"%";
 [["#plug7a",PLUG7.a],["#plug7b",PLUG7.b],
  ["#plug7c",R7.plugCPos],["#plug7d",R7.plugDPos]].forEach(function(cfg){
  var p=$(cfg[0]);p.style.left=cfg[1].x+"%";p.style.top=cfg[1].y+"%";
 });
 $("#plug7a").classList.add("connected");$("#plug7b").classList.add("connected");
 $("#plug7c").classList.toggle("connected",R7.plugCMoved);
 $("#plug7d").classList.toggle("connected",R7.plugDMoved);
 var ch=$("#plugHit7c");ch.style.left=R7.plugCPos.x+"%";ch.style.top=R7.plugCPos.y+"%";
 ch.style.display=(R7.coverOpen&&!R7.plugCMoved&&R7.plugDMoved)?"block":"none";
 var dh=$("#plugHit7d");dh.style.left=R7.plugDPos.x+"%";dh.style.top=R7.plugDPos.y+"%";
 dh.style.display=(R7.coverOpen&&!R7.plugDMoved)?"block":"none";
 var fuseIn=$("#fuseIn7");
 fuseIn.style.left=FUSE7_HOLDER.x+"%";fuseIn.style.top=FUSE7_HOLDER.y+"%";
 fuseIn.classList.toggle("burnt",!R7.fuseIn);
 var spare=$("#fuseSpare7");
 spare.style.left=R7.fusePos.x+"%";spare.style.top=R7.fusePos.y+"%";
 spare.style.filter=R7.fuseIn?"brightness(.45) saturate(.4) drop-shadow(0 8px 9px rgba(25,12,2,.55))":"";
 var fh=$("#fuseSpareHit7");fh.style.left=R7.fusePos.x+"%";fh.style.top=R7.fusePos.y+"%";
 fh.style.display=(R7.coverOpen&&!R7.fuseIn)?"block":"none";
 drawSignWires();
}
function drawSignWires(){
 /* 面板座標 760x240：金屬機箱、保險絲座夾片、兩排插座、開關座。
    燈串線從插頭壓接處垂彎上招牌；機箱內紅線分兩路、黑線回開關。 */
 function px(x){return (x-7)/86*760}
 function py(y){return (y-33)/38*240}
 var s=cDefs("s7");
 s+=cCornerScrews("s7",760,240,22);
 /* 散熱孔 */
 for(var vy=0;vy<3;vy++)for(var vx=0;vx<4;vx++)
  s+='<rect x="'+(58+vx*40)+'" y="'+(176+vy*17)+'" width="28" height="8" rx="4"'
   +' fill="rgba(0,0,0,.5)"/><rect x="'+(58+vx*40)+'" y="'+(182+vy*17)
   +'" width="28" height="2.4" rx="1.2" fill="rgba(220,240,235,.22)"/>';
 /* 機箱內接線：市電進保險絲，紅線分一路／二路，黑線回開關 */
 s+=cWire("M14 196 C52 196 84 150 104 96","black",10);
 s+='<circle cx="16" cy="196" r="13" fill="#17171a" stroke="rgba(220,240,235,.35)"'
  +' stroke-width="2.4"/><circle cx="16" cy="196" r="6" fill="#0a0a0c"/>';
 if(R7.fuseIn&&!(R7.plugCMoved&&R7.plugDMoved))
  s+='<path d="M228 62 C244 62 252 64 264 66" fill="none" stroke="rgba(255,120,40,.75)"'
   +' stroke-width="17" stroke-linecap="round"/>';
 s+=cWire("M226 62 C242 62 250 64 264 66","red",9);
 s+=cWire("M226 84 C330 152 468 152 556 84","red",9);
 s+=cClip(392,140,0,true);
 s+=cWire("M330 84 C330 186 540 200 684 152","black",9);
 s+=cWire("M606 84 C606 168 644 182 684 158","black",9);
 s+=cClip(470,192,0,true);
 /* 保險絲座夾片（保險絲本體是照片，夾片壓在兩端） */
 [56,218].forEach(function(cx){
  s+='<rect x="'+(cx-15)+'" y="42" width="30" height="54" rx="9" fill="url(#s7brass)"'
   +' stroke="rgba(110,75,10,.65)" stroke-width="1.8"/>'
   +'<rect x="'+(cx-15)+'" y="42" width="30" height="15" rx="7"'
   +' fill="rgba(255,250,230,.5)"/>'
   +cScrew("s7",cx,106,7,30,"steel");
 });
 /* 插座排端子螺絲 */
 s+=cScrew("s7",272,69,8,20,"steel")+cScrew("s7",472,69,8,64,"steel");
 s+=cScrew("s7",531,69,8,44,"steel")+cScrew("s7",655,69,8,12,"steel");
 /* 開關座 */
 s+=cSwitchBase("s7",701,128,80,58);
 /* 燈串線：插頭本體出線，垂彎上招牌 */
 [PLUG7.a,PLUG7.b,R7.plugCPos,R7.plugDPos].forEach(function(p,i){
  var x=px(p.x),y=py(p.y);
  s+=cWire("M"+x.toFixed(0)+" "+(y-16).toFixed(0)
   +" C"+x.toFixed(0)+" -26 "+(292+i*64)+" -58 "+(292+i*64)+" -96","black",8);
  s+='<path d="M'+(x-8).toFixed(0)+" "+(y-8).toFixed(0)+" L"+(x-4.5).toFixed(0)+" "
   +(y-22).toFixed(0)+" H"+(x+4.5).toFixed(0)+" L"+(x+8).toFixed(0)+" "+(y-8).toFixed(0)
   +' Z" fill="#26262a" stroke="rgba(255,255,255,.25)" stroke-width="1.4"/>';
 });
 /* 二路有自己的保險絲（完好）：分路後每路只扛兩串，各自受保護 */
 s+='<rect x="548" y="126" width="90" height="26" rx="13" fill="rgba(223,240,242,.9)"'
  +' stroke="#7d9aa0" stroke-width="2.6"/><path d="M560 139 H626" stroke="#b83224"'
  +' stroke-width="3.4" stroke-linecap="round"/>'
  +'<rect x="548" y="126" width="16" height="26" rx="6" fill="#c7ccd0"/>'
  +'<rect x="622" y="126" width="16" height="26" rx="6" fill="#c7ccd0"/>';
 s+=cLabel(372,110,"一路",20);
 s+=cLabel(593,110,"二路",20);
 s+=cLabel(593,178,"二路保險絲",17);
 s+=cLabel(px(FUSE7_HOLDER.x),py(FUSE7_HOLDER.y)+64,"一路保險絲",20);
 $("#signWireSvg").innerHTML=s;
}
function pressSignSwitch7(){
 if(S.transitioning||S.phase!=="bench7")return;
 ac();
 if(R7.lit){R7.lit=false;snd.dead();refreshSign();
  if(R7.tested&&R7.coverOpen)setStep("合上外殼");
  think(R7.tested&&R7.coverOpen?"關掉了。合上蓋子，或再按一次。":"嗯，關掉了。",
   {stay:true});
  scheduleTargetCheck();return}
 R7.triedSwitch=true;
 if(R7.fixed){
  R7.lit=true;R7.tested=true;snd.on();refreshSign();
  clickTag("亮了！",50,20);
  if(R7.coverOpen){
   setStep("合上外殼");
   think("亮了。把外殼合回去。",{stay:true});
  }else{
   think("亮了。",{stay:true});
   setTimeout(pullBackToDeliver7,900);
  }
 }else if(!R7.fuseIn){
  /* 保險絲已燒斷：電根本進不來，按開關完全沒反應，不會再冒火花發熱 */
  snd.dead();refreshSign();
  addClue("按開關完全沒反應——保險絲燒斷，電進不來。");
  think("嗯，沒反應。",{stay:true});
 }else{
  /* 只換保險絲、沒分路就開：四串電流全擠一路，新保險絲再燒斷。
     店裡有備品，墊子上再放一顆新的。 */
  snd.spark();snd.bad();
  var el=$("#benchSign");
  el.classList.remove("spark");void el.offsetWidth;el.classList.add("spark");
  setTimeout(function(){el.classList.remove("spark")},950);
  R7.fuseIn=false;R7.fusePos={x:FUSE7_PAD.x,y:FUSE7_PAD.y};
  addClue("只換保險絲沒分路，四串全擠一路，新保險絲又燒斷了。");
  refreshSign();
  think("嗯……熱熱的，又燒了。",{stay:true});
 }
 scheduleTargetCheck();
}
function toggleFuseCover7(){
 if(S.transitioning||S.phase!=="bench7")return;
 ac();
 if(!R7.coverOpen){
  if(!R7.triedSwitch){think("嗯，先看看。",{stay:true});return}
  R7.coverOpen=true;R7.closed=false;snd.unscrew();refreshSign();
  if(!R7.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……黑了。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint7(),{stay:true});
 }else{
  R7.coverOpen=false;R7.closed=R7.fixed;snd.close();refreshSign();
  if(R7.fixed&&R7.tested){
   think(R7.lit?"亮了。":"嗯，好了。",{stay:true});
   setTimeout(pullBackToDeliver7,800);
  }else if(R7.fixed){setStep("試燈");think("合好了。按開關試試看。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function signFixedCheck(){
 if(R7.plugCMoved&&R7.plugDMoved&&R7.fuseIn&&!R7.fixed){
  R7.fixed=true;setStep("試燈");
  if(window.__setManualStage&&window.__getManualStage()<7)window.__setManualStage(7);
  addClue("兩串燈分到第二路、換上新保險絲——兩路各扛兩串，各有保險絲守著。");
  clickTag("分好了！",50,34);think("好了。按開關試試看。",{stay:true});
 }
 refreshSign();scheduleTargetCheck();
}
function pullBackToDeliver7(){
 if(S.phase!=="bench7"||!(R7.fixed&&R7.tested&&!R7.coverOpen))return;
 S.phase="deliverReady7";setStep("交件");
 think("亮了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("aguo");
   $("#signBtn").classList.add("placed","lit");
   say("hero","修好了，今晚可以開攤了。");
   clearChoices();
   addChoice("把招牌推回去給阿國",deliver7,{primary:true});
  });
 },650);
}
function fillDiscovery7(){
 $("#discoveryTitle").textContent="保險絲";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：保險絲");
 $("#discoverySvg").innerHTML=
  '<path d="M30 75 H96 M224 75 H290" fill="none" stroke="#43301f" stroke-width="7" stroke-linecap="round"/>'
  +'<rect x="96" y="58" width="128" height="34" rx="16" fill="#dff0f2" stroke="#7d9aa0" stroke-width="3.5"/>'
  +'<rect x="96" y="58" width="24" height="34" rx="8" fill="#c7ccd0" stroke="#7d8489" stroke-width="3"/>'
  +'<rect x="200" y="58" width="24" height="34" rx="8" fill="#c7ccd0" stroke="#7d8489" stroke-width="3"/>'
  +'<path d="M120 75 H200" stroke="#b83224" stroke-width="4" stroke-linecap="round"/>'
  +'<path d="M150 44 l6 14 l14 -5 l-10 12 l14 7 l-16 2 l4 14 l-11 -11 l-10 12 l-1 -16 l-15 3 l10 -12 l-14 -7 l16 -2 l-4 -14 l10 11 Z" fill="#ffd34d" stroke="#e08a1e" stroke-width="2.5" stroke-linejoin="round"/>'
  +'<text x="160" y="128" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">電流太大，它先熔斷</text>';
 $("#discoveryBody").innerHTML="同一條線掛太多燈，電流相加、線就發熱。<strong>保險絲</strong>會先熔斷自己，"
  +"保護整條線不燒起來。燒斷之後電進不來，按開關完全沒反應。加燈要<strong>分路</strong>：兩路各有自己的線和保險絲，每路只扛一半；只換保險絲不分路，開了還會再燒斷。";
 discPic(7);
}
function deliver7(){deliverNew(7)}
/* ---- 第八天：陳奶奶的收音機（接觸不良） ---- */
var QUESTIONS8=[
 {id:"when",q:"是不是我上次沒修好？",
  a:"不是不是，上次修得好好的。前兩天才這樣，聽一聽就沒聲，拍它一下又好了。你爺爺修過的，也會再壞呀。",
  clue:"前兩天才開始，拍一下就好——不是上次的毛病，裡面有東西接觸不良。"},
 {id:"battery",q:"電池換過嗎？",
  a:"換了，照你上次教的正反裝。還是一樣斷斷續續。",
  clue:"電池照正反裝好還是斷續——不是電池方向。"},
 {id:"phone",q:"最近在學手機？",
  a:"孫女教我視訊。收音機我想搬去廚房，早上邊煮粥邊聽晨間節目。",
  clue:"她學會視訊了；收音機要搬去廚房陪她煮粥。"}
];
function renderAsk8(){renderAskNew(8)}
function benchHint8(){
 if(R8.fixed&&R8.tested&&R8.coverOpen)return "嗯，穩了。把外殼合回去。";
 if(R8.fixed)return "包好了。轉開關試聽。";
 if(R8.joined)return "接上了，聲音穩了。還差保護。";
 if(R8.cut)return "剪掉了。";
 if(R8.revealed)return "嗯，這裡怪怪的。";
 if(R8.coverOpen&&!R8.diagOk)return "嗯……看起來好好的。";
 if(R8.coverOpen)return "嗯，動手吧。";
 if(R8.triedKnob)return "嗯……斷斷續續。";
 return "嗯，先看看。";
}
var BREAK8={x:50,y:42.3},END8_HOME={x:54.5,y:42.3},END8_TARGET={x:45.5,y:42.3};
var SCISSORS8_PAD={x:34,y:84},TAPE8_PAD={x:66,y:84};
function refreshRadio8(){
 var el=$("#benchRadio8");
 el.classList.toggle("coverOpen",R8.coverOpen);
 el.classList.toggle("readyClose",R8.fixed&&R8.tested&&R8.coverOpen);
 el.classList.toggle("playing",R8.playing&&(R8.fixed||R8.joined));
 $("#radio8CoverHit").setAttribute("aria-label",
  R8.coverOpen?"收音機外殼，拖著合回去":"收音機外殼，拖著拆開");
 var sc=$("#scissors8");sc.style.left=R8.scissorsPos.x+"%";sc.style.top=R8.scissorsPos.y+"%";
 var tp=$("#tape8");tp.style.left=R8.tapePos.x+"%";tp.style.top=R8.tapePos.y+"%";
 var wh=$("#wire8Hit");wh.style.left=R8.wirePos.x+"%";wh.style.top=R8.wirePos.y+"%";
 wh.style.display=(R8.coverOpen&&!R8.joined)?"block":"none";
 wh.setAttribute("aria-label",R8.cut?"剪斷的電線頭，拖到另一頭接上":"紅色電線，拖著晃一晃");
 var sh=$("#scissors8Hit");sh.style.left=R8.scissorsPos.x+"%";sh.style.top=R8.scissorsPos.y+"%";
 sh.style.display=(R8.coverOpen&&!R8.cut)?"block":"none";
 var th=$("#tape8Hit");th.style.left=R8.tapePos.x+"%";th.style.top=R8.tapePos.y+"%";
 th.style.display=(R8.coverOpen&&!R8.fixed)?"block":"none";
 drawRadio8Wires();
}
function drawRadio8Wires(){
 /* 面板座標 760x270：綠色 PCB——走線／過孔／絲印、喇叭、電池座、
    旋轉開關、電阻電容 IC 與調諧線圈；紅線斷點依狀態畫外皮、
    剖面銅芯、剪斷線頭、扭接或膠帶包覆。 */
 var s=cDefs("r8"),i;
 s+=cCornerScrews("r8",760,270,22);
 /* PCB 走線（元件與焊點之間） */
 s+=cTrace("M104 192 L104 224 L300 224",7);
 s+=cTrace("M142 192 L142 208 L336 208",7);
 s+=cTrace("M424 186 L424 224 L560 224",7);
 s+=cTrace("M500 176 L500 224",7);
 s+=cTrace("M586 196 L640 196 L640 150",7);
 s+=cTrace("M252 140 L330 140",7);
 s+=cTrace("M432 140 L486 140",7);
 [[104,224],[300,224],[424,224],[560,224],[640,196],[252,140]].forEach(function(v){
  s+=cVia(v[0],v[1]);
 });
 /* 絲印框與標籤 */
 [[330,124,104,68],[478,118,44,64],[268,188,96,34],[428,178,54,54]].forEach(function(b){
  s+='<rect x="'+b[0]+'" y="'+b[1]+'" width="'+b[2]+'" height="'+b[3]
   +'" rx="6" fill="none" stroke="rgba(255,246,224,.5)" stroke-width="2"/>';
 });
 s+=cLabel(382,114,"IC",19)+cLabel(500,110,"C1",19)
  +cLabel(316,180,"R1",19)+cLabel(455,170,"L1",19);
 /* 元件 */
 s+=cIC("r8",382,158,92,54);
 s+=cCap("r8",500,150,17,46);
 s+=cCap("r8",548,166,13,36);
 s+=cResistor("r8",316,205,84,0);
 s+=cCoil("r8",455,205,23);
 s+=cResistor("r8",592,208,68,-10);
 /* 喇叭與電池座、旋轉開關 */
 s+=cSpeaker("r8",120,135,58);
 /* 電池座收窄左移、旋轉開關下移右靠，兩者不重疊；標籤放大到手機可讀 */
 s+='<rect x="610" y="62" width="82" height="140" rx="12" fill="rgba(8,36,24,.55)"'
  +' stroke="rgba(255,246,224,.4)" stroke-width="2.2"/>'
  +cSpring(651,194,36,16,false)
  +'<rect x="632" y="58" width="38" height="11" rx="4" fill="url(#r8brass)"'
  +' stroke="rgba(110,75,10,.6)" stroke-width="1.6"/>'
  +cBattery("r8",651,130,56,104);
 s+='<circle cx="720" cy="208" r="24" fill="url(#r8bake)"'
  +' stroke="rgba(70,25,12,.7)" stroke-width="2.2"/>';
 for(i=0;i<12;i++){
  var a=i/12*Math.PI*2;
  s+='<circle cx="'+(720+Math.cos(a)*21)+'" cy="'+(208+Math.sin(a)*21)
   +'" r="2.6" fill="rgba(255,220,190,.5)"/>';
 }
 s+='<circle cx="720" cy="208" r="14.5" fill="url(#r8brass)"'
  +' stroke="rgba(110,75,10,.65)" stroke-width="1.8"/>'
  +'<path d="M720 208 L731 197" stroke="#5d2013" stroke-width="5.4" stroke-linecap="round"/>'
  +cScrew("r8",720,208,6,40,"steel");
 s+=cLabel(120,248,"喇叭",27);
 s+=cLabel(642,236,"電池",27);
 s+=cLabel(720,260,"開關",25);
 /* 黑線：喇叭焊片垂彎回電池負極彈簧 */
 s+=cWire("M104 194 C260 244 520 244 646 196","black",9);
 s+=cSolder("r8",104,194,6.5)+cSolder("r8",646,196,6.5);
 /* 紅線與斷點 */
 var lx,rx;
 if(R8.joined||R8.fixed){lx=364;rx=396}
 else if(R8.cut){lx=338;rx=(R8.wirePos.x-7)/86*760}
 else if(R8.revealed){lx=358;rx=402}
 else{lx=380;rx=380}
 s+=cWire("M138 84 C220 42 300 50 "+lx+" 66","red",10);
 s+=cWire("M"+rx.toFixed(0)+" 66 C520 50 600 44 646 66","red",10);
 s+=cSolder("r8",138,84,6.5)+cSolder("r8",646,66,6.5);
 if(R8.fixed){
  s+=cBare(380,66,52,0,3)+cTape("r8",380,66,88,50,-3);
 }else if(R8.joined){
  s+='<g stroke="#e09550" stroke-width="4" stroke-linecap="round">'
   +'<path d="M362 56 L398 76 M362 66 L398 66 M362 76 L398 56"/></g>'
   +'<g stroke="#b5622a" stroke-width="2.6" stroke-linecap="round">'
   +'<path d="M366 52 L394 80 M366 80 L394 52"/></g>';
 }else if(R8.cut){
  s+=cBare(lx+16,66,34,0,6)+cBare(rx-16,66,34,0,6);
 }else if(R8.revealed){
  s+='<rect x="346" y="44" width="68" height="44" rx="13"'
   +' fill="rgba(214,236,242,.28)" stroke="rgba(255,246,224,.8)" stroke-width="2.4"'
   +' stroke-dasharray="6 5"/>'
   +cBare(372,66,30,0,7)+cBare(388,66,30,0,7);
 }
 if(!R8.joined){
  var gx=R8.cut?rx:380;
  s+='<circle cx="'+gx.toFixed(0)+'" cy="66" r="16" fill="none" stroke="#8f2c1c"'
   +' stroke-width="8"/><circle cx="'+gx.toFixed(0)+'" cy="66" r="16" fill="none"'
   +' stroke="#cf4630" stroke-width="4.6"/>'
   +'<path d="M'+(gx-11).toFixed(0)+' 55 A16 16 0 0 1 '+(gx+4).toFixed(0)
   +' 51" fill="none" stroke="rgba(255,220,190,.9)" stroke-width="3.2"'
   +' stroke-linecap="round"/>';
 }
 $("#radio8WireSvg").innerHTML=s;
}
function pressKnob8(){
 if(S.transitioning||S.phase!=="bench8")return;
 ac();
 if(R8.joined&&!R8.fixed){
  /* 銅線扭緊就導電：還沒包膠帶聲音也穩，膠帶是保護不是導電 */
  if(R8.playing){R8.playing=false;snd.dead();refreshRadio8();
   think("嗯，關掉了。還差保護。",{stay:true});scheduleTargetCheck();return}
  R8.playing=true;R8.tested=true;snd.radio();refreshRadio8();
  clickTag("穩了！",50,16);
  addClue("銅線扭緊就通了，聲音很穩——膠帶是保護接點，不是靠它導電。");
  think("穩了。還差保護。",{stay:true});
  scheduleTargetCheck();return;
 }
 if(R8.cut&&!R8.joined){
  /* 線已剪斷：完全沒聲音，拍也不會回來 */
  R8.triedKnob=true;snd.dead();refreshRadio8();
  addClue("線剪斷後完全沒聲音——斷了就是斷了。");
  think("嗯，沒聲音。",{stay:true});
  scheduleTargetCheck();return;
 }
 if(R8.fixed){
  if(R8.playing){R8.playing=false;snd.dead();refreshRadio8();
   think(R8.tested&&R8.coverOpen?"關掉了。合上外殼，或再轉一次。":"嗯，關掉了。",{stay:true});
   scheduleTargetCheck();return}
  R8.playing=true;R8.tested=true;snd.radio();refreshRadio8();
  clickTag("穩了！",50,16);
  if(R8.coverOpen){setStep("合上外殼");think("穩了。把外殼合回去。",{stay:true})}
  else{think("穩了。",{stay:true});setTimeout(pullBackToDeliver8,1400)}
 }else{
  R8.triedKnob=true;snd.crackle();
  var el=$("#benchRadio8");
  el.classList.remove("crackle");void el.offsetWidth;el.classList.add("crackle");
  setTimeout(function(){el.classList.remove("crackle")},1500);
  addClue("轉開關聲音斷斷續續，沙沙的。");
  think("嗯……斷斷續續。",{stay:true});
 }
 scheduleTargetCheck();
}
function tapRadio8(){
 if(S.transitioning||S.phase!=="bench8")return;
 ac();snd.pop();
 var el=$("#benchRadio8");
 el.classList.remove("shaking");void el.offsetWidth;el.classList.add("shaking");
 if(R8.cut&&!R8.joined){
  /* 剪斷的線拍不回來 */
  think("嗯，沒聲音。",{stay:true});
 }else if(R8.joined&&!R8.fixed){
  think("嗯，穩穩的。",{stay:true});
 }else if(R8.triedKnob&&!R8.fixed){
  R8.tapped=true;snd.radio();
  el.classList.add("playing");
  setTimeout(function(){if(!R8.fixed)el.classList.remove("playing")},1300);
  clickTag("又有了！",50,16);
  addClue("拍一下聲音就回來——接觸不良的證據。");
  think("嗯，又有了。",{stay:true});
 }else think("嗯。",{stay:true});
 scheduleTargetCheck();
}
function toggleCover8(){
 if(S.transitioning||S.phase!=="bench8")return;
 ac();
 if(!R8.coverOpen){
  if(!R8.triedKnob){think("嗯，先看看。",{stay:true});return}
  R8.coverOpen=true;R8.closed=false;snd.unscrew();refreshRadio8();
  if(!R8.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……看起來好好的。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint8(),{stay:true});
 }else{
  R8.coverOpen=false;R8.closed=R8.fixed;snd.close();refreshRadio8();
  if(R8.fixed&&R8.tested){think("嗯，穩了。",{stay:true});setTimeout(pullBackToDeliver8,900)}
  else if(R8.fixed){setStep("試聽");think("合好了。轉開關試聽。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function revealWire8(){
 if(R8.revealed)return;
 R8.revealed=true;snd.crackle();
 addClue("晃電線時聲音跟著斷——線裡面斷了，外皮還在。");
 clickTag("裡面斷了",50,40);
 think("嗯，這裡怪怪的。",{stay:true});
 refreshRadio8();scheduleTargetCheck();
}
function cutWire8(){
 if(R8.cut||!R8.revealed)return;
 R8.cut=true;snd.snip();R8.wirePos={x:END8_HOME.x,y:END8_HOME.y};
 addClue("剪掉斷的那一小段，露出銅線。");
 clickTag("剪掉了",50,40);
 think("剪掉了。",{stay:true});
 refreshRadio8();scheduleTargetCheck();
}
function joinWire8(){
 if(R8.joined||!R8.cut)return;
 R8.joined=true;snd.snap();R8.wirePos={x:BREAK8.x,y:BREAK8.y};
 addClue("兩頭銅線扭緊接上了。");
 clickTag("接上了",50,40);
 think("接上了，聲音穩了。還差保護。",{stay:true});
 refreshRadio8();scheduleTargetCheck();
}
function tapeWire8(){
 if(R8.fixed||!R8.joined)return;
 R8.fixed=true;snd.tape();setStep("試聽");
 if(window.__setManualStage&&window.__getManualStage()<8)window.__setManualStage(8);
 addClue("包上絕緣膠帶，接好的地方保護起來。");
 clickTag("包好了！",50,40);
 think("包好了。轉開關試聽。",{stay:true});
 refreshRadio8();scheduleTargetCheck();
}
function pullBackToDeliver8(){
 if(S.phase!=="bench8"||!(R8.fixed&&R8.tested&&!R8.coverOpen))return;
 S.phase="deliverReady8";setStep("交件");
 think("嗯，穩了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("granny");
   $("#radioBtn").classList.add("placed","playing");
   say("hero","修好了，聲音穩了。這次，我多聽了一會兒。");
   clearChoices();
   addChoice("把收音機推回去給陳奶奶",deliver8,{primary:true});
  });
 },650);
}
function fillDiscovery8(){
 $("#discoveryTitle").textContent="接觸不良";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：接觸不良");
 $("#discoverySvg").innerHTML=
  '<path d="M26 75 H128 M192 75 H294" fill="none" stroke="#b83224" stroke-width="9" stroke-linecap="round"/>'
  +'<rect x="118" y="52" width="84" height="46" rx="12" fill="rgba(190,215,225,.4)" stroke="#7d9aa0" stroke-width="3" stroke-dasharray="6 5"/>'
  +'<g stroke="#d99a5b" stroke-width="4" stroke-linecap="round">'
  +'<path d="M128 66 l20 -7 M128 75 h22 M128 84 l20 7"/>'
  +'<path d="M192 66 l-20 -7 M192 75 h-22 M192 84 l-20 7"/></g>'
  +'<path d="M150 30 l4 12 l12 -4 l-9 10 l12 6 l-13 2 l3 12 l-9 -9 l-8 10 l-1 -13 l-12 3 l8 -10 l-11 -6 l13 -2 l-3 -12 l8 9 Z" fill="#ffd34d" stroke="#e08a1e" stroke-width="2.5" stroke-linejoin="round"/>'
  +'<text x="160" y="130" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">外皮在，裡面斷了</text>';
 $("#discoveryBody").innerHTML="線的外皮好好的，裡面的銅線卻斷了，碰到才通、震開就斷——這叫<strong>接觸不良</strong>。"
  +"拍一下會好，就是證據；剪斷之後就完全沒聲音，拍也不會回來。修法是剪掉斷的那段、銅線扭緊重接——扭緊就通電、聲音就穩——最後包上膠帶保護接點，膠帶不是靠它導電。";
 discPic(8);
}
function deliver8(){deliverNew(8)}
/* ---- 第九天：阿哲哥哥的車（燈泡） ---- */
var QUESTIONS9=[
 {id:"race",q:"比賽結果呢？",
  a:"我輸了。哥哥的車比較快，可是他的車燈不亮，晚上看不到路。",
  clue:"阿哲輸了比賽；哥哥的車快，但車燈不亮。"},
 {id:"lamp",q:"車燈什麼時候不亮的？",
  a:"比賽那天撞到牆之後就不亮了。馬達還會跑，只有燈不亮。",
  clue:"撞牆後燈不亮，馬達正常——電有到，燈那邊出問題。"},
 {id:"fair",q:"為什麼想修哥哥的車？",
  a:"下次比賽要公平。他的燈亮、我的車也修好，輸了才算輸。",
  clue:"他想公平比賽，輸了才算輸。"}
];
function renderAsk9(){renderAskNew(9)}
function benchHint9(){
 if(R9.fixed&&R9.tested&&R9.coverOpen)return "亮過了。把外殼合回去。";
 if(R9.fixed)return "接好了。按開關試燈。";
 if(R9.bulbOut)return "位子空了。";
 if(R9.coverOpen&&!R9.diagOk)return "嗯……黑黑的。";
 if(R9.coverOpen)return "嗯，動手吧。";
 if(R9.triedSwitch)return "嗯……只有燈不亮。";
 return "嗯，先看看。";
}
var SOCKET9={x:60.2,y:48.5},BURNT9_PAD={x:34,y:84},SPARE9_PAD={x:66,y:84};
var SWITCH9={x:40.4,y:65.7};
function refreshCar9(){
 var el=$("#benchCar9");
 el.classList.toggle("coverOpen",R9.coverOpen);
 el.classList.toggle("readyClose",R9.fixed&&R9.tested&&R9.coverOpen);
 el.classList.toggle("lit",R9.lit);
 $("#car9CoverHit").setAttribute("aria-label",
  R9.coverOpen?"玩具車外殼，拖著合回去":"玩具車外殼，拖著拆開");
 var sw9Pos=R9.coverOpen?SWITCH9:{x:33,y:55};
 var sw=$("#switch9");sw.style.left=sw9Pos.x+"%";sw.style.top=sw9Pos.y+"%";
 sw.classList.toggle("on",R9.lit);
 var sh=$("#switch9Hit");sh.style.left=sw9Pos.x+"%";sh.style.top=sw9Pos.y+"%";
 var bb=$("#bulbBurnt9");bb.style.left=R9.burntPos.x+"%";bb.style.top=R9.burntPos.y+"%";
 var sb=$("#bulbSpare9");
 var sp=R9.bulbIn?SOCKET9:R9.sparePos;
 sb.style.left=sp.x+"%";sb.style.top=sp.y+"%";
 var bh=$("#bulbBurnt9Hit");bh.style.left=R9.burntPos.x+"%";bh.style.top=R9.burntPos.y+"%";
 bh.style.display=(R9.coverOpen&&!R9.bulbOut)?"block":"none";
 var sph=$("#bulbSpare9Hit");sph.style.left=R9.sparePos.x+"%";sph.style.top=R9.sparePos.y+"%";
 sph.style.display=(R9.coverOpen&&!R9.bulbIn)?"block":"none";
 drawCar9Wires();
}
function drawCar9Wires(){
 /* 面板座標 760x270：奶油底盤內殼——電池座彈簧、黃銅燈座、
    馬達罐身與齒輪、開關座；紅黑線垂彎、端點焊錫。 */
 var s=cDefs("c9");
 for(var rx=150;rx<760;rx+=96)
  s+='<path d="M'+rx+' 14 V256" stroke="rgba(150,110,55,.1)" stroke-width="7"/>';
 s+=cCornerScrews("c9",760,270,24);
 /* 電池座 */
 s+='<rect x="58" y="62" width="86" height="146" rx="13" fill="rgba(150,110,55,.28)"'
  +' stroke="rgba(150,110,55,.5)" stroke-width="2.4"/>'
  +'<rect x="66" y="70" width="70" height="130" rx="10" fill="rgba(90,60,25,.3)"/>'
  +cSpring(101,196,36,17,false)
  +'<rect x="82" y="58" width="38" height="11" rx="4" fill="url(#c9brass)"'
  +' stroke="rgba(110,75,10,.6)" stroke-width="1.6"/>'
  +cBattery("c9",101,130,56,104);
 /* 馬達與齒輪 */
 s+=cMotor("c9",620,110,104,66);
 s+=cGear("c9",694,110,21,10);
 /* 燈座：黃銅杯、內壁、彈片接點 */
 s+='<circle cx="473" cy="115" r="49" fill="rgba(90,60,25,.35)"/>'
  +'<circle cx="470" cy="110" r="48" fill="url(#c9brass)"'
  +' stroke="rgba(110,75,10,.65)" stroke-width="2.4"/>'
  +'<circle cx="470" cy="110" r="38" fill="#4a3418"/>'
  +'<circle cx="470" cy="110" r="31" fill="rgba(20,12,4,.72)"/>'
  +'<path d="M438 88 A38 38 0 0 1 486 76" fill="none"'
  +' stroke="rgba(255,250,230,.8)" stroke-width="4" stroke-linecap="round"/>'
  +'<path d="M448 132 Q470 118 492 132" fill="none" stroke="url(#c9copper)"'
  +' stroke-width="6" stroke-linecap="round"/>'
  +cScrew("c9",434,76,7,24,"steel")+cScrew("c9",506,76,7,58,"steel")
  +cScrew("c9",434,144,7,70,"steel")+cScrew("c9",506,144,7,12,"steel");
 if(R9.bulbIn)
  s+='<circle cx="470" cy="110" r="42" fill="none" stroke="rgba(255,214,110,.65)"'
   +' stroke-width="5"/>';
 /* 開關座 */
 s+=cSwitchBase("c9",296,232,84,54);
 /* 接線 */
 s+=cWire("M101 70 C240 28 380 42 446 76","red",10);
 s+=cSolder("c9",101,68,7)+cSolder("c9",446,76,7);
 s+=cClip(272,40,0,false);
 s+=cWire("M470 158 C452 196 396 214 332 214","black",10);
 s+=cWire("M260 214 C200 212 148 200 104 190","black",10);
 s+=cSolder("c9",470,158,7)+cSolder("c9",104,190,7);
 s+=cWire("M514 102 C536 96 552 94 572 96","brown",8);
 s+=cWire("M626 148 C626 202 562 228 478 224","black",8);
 s+=cLabel(101,234,"電池",20,"middle","#6d4a2a");
 s+=cLabel(532,172,"燈座",20,"middle","#6d4a2a");
 s+=cLabel(296,194,"開關",20,"middle","#6d4a2a");
 s+=cLabel(672,172,"馬達",20,"middle","#6d4a2a");
 $("#car9WireSvg").innerHTML=s;
}
function pressSwitch9(){
 if(S.transitioning||S.phase!=="bench9")return;
 ac();R9.triedSwitch=true;
 if(R9.fixed){
  R9.lit=!R9.lit;
  if(R9.lit){R9.tested=true;snd.on();snd.motor();clickTag("亮了！",72,16);
   think(R9.coverOpen?"亮了。把外殼合回去。":"亮了。",{stay:true});
   if(R9.coverOpen)setStep("合上外殼");
   else setTimeout(pullBackToDeliver9,1100);
  }else{snd.dead();think(R9.tested&&R9.coverOpen?"關掉了。合上外殼，或再按一次。":"嗯，關掉了。",{stay:true})}
 }else{
  snd.motor();
  var el=$("#benchCar9");
  el.classList.remove("shaking");void el.offsetWidth;el.classList.add("shaking");
  addClue("按開關馬達會跑，電有到，燈還是不亮。");
  think("嗯……只有燈不亮。",{stay:true});
 }
 refreshCar9();scheduleTargetCheck();
}
function toggleCover9(){
 if(S.transitioning||S.phase!=="bench9")return;
 ac();
 if(!R9.coverOpen){
  if(!R9.triedSwitch){think("嗯，先看看。",{stay:true});return}
  R9.coverOpen=true;R9.closed=false;snd.unscrew();refreshCar9();
  if(!R9.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……黑黑的。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint9(),{stay:true});
 }else{
  R9.coverOpen=false;R9.closed=R9.fixed;snd.close();refreshCar9();
  if(R9.fixed&&R9.tested){think("嗯，亮了。",{stay:true});setTimeout(pullBackToDeliver9,900)}
  else if(R9.fixed){setStep("試燈");think("合好了。按開關試燈。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function bulbOut9(){
 if(R9.bulbOut)return;
 R9.bulbOut=true;snd.pop();
 animatePosTo(R9.burntPos,BURNT9_PAD,360,function(){
  addClue("燒壞的燈泡拿出來了，裡面黑黑的。");
  think("位子空了。",{stay:true});refreshCar9();scheduleTargetCheck();
 },refreshCar9);
}
function bulbIn9(){
 if(R9.bulbIn||!R9.bulbOut)return;
 R9.bulbIn=true;R9.fixed=true;setStep("試燈");
 if(window.__setManualStage&&window.__getManualStage()<9)window.__setManualStage(9);
 animatePosTo(R9.sparePos,SOCKET9,360,function(){
  snd.snap();addClue("新燈泡裝進燈座，電壓也對。");
  clickTag("裝好了！",62,44);
  think("接好了。按開關試燈。",{stay:true});
  refreshCar9();scheduleTargetCheck();
 },refreshCar9);
}
function pullBackToDeliver9(){
 if(S.phase!=="bench9"||!(R9.fixed&&R9.tested&&!R9.coverOpen))return;
 S.phase="deliverReady9";setStep("交件");
 think("嗯，亮了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("azhe");
   $("#carBtn").classList.add("placed","brother","lit");
   say("hero","修好了，車燈亮了。");
   clearChoices();
   addChoice("把玩具車推回去給阿哲",deliver9,{primary:true});
  });
 },650);
}
function fillDiscovery9(){
 $("#discoveryTitle").textContent="燈泡";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：燈泡");
 $("#discoverySvg").innerHTML=
  '<circle cx="92" cy="62" r="40" fill="#5a5348" stroke="#3a352c" stroke-width="4"/>'
  +'<path d="M79 92 L84 66 L92 80 L100 66 L105 92" fill="none" stroke="#211d16" stroke-width="4" stroke-linecap="round"/>'
  +'<rect x="78" y="100" width="28" height="24" rx="5" fill="#c7ccd0" stroke="#7d8489" stroke-width="3"/>'
  +'<text x="92" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">燒壞的</text>'
  +'<path d="M142 72 H178" stroke="#43301f" stroke-width="5" stroke-linecap="round"/>'
  +'<path d="M168 60 L182 72 L168 84" fill="none" stroke="#43301f" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="228" cy="62" r="40" fill="#ffe98a" stroke="#e08a1e" stroke-width="4"/>'
  +'<path d="M215 92 L220 66 L228 80 L236 66 L241 92" fill="none" stroke="#e08a1e" stroke-width="4" stroke-linecap="round"/>'
  +'<rect x="214" y="100" width="28" height="24" rx="5" fill="#c7ccd0" stroke="#7d8489" stroke-width="3"/>'
  +'<g stroke="#f0aa3c" stroke-width="3.5" stroke-linecap="round">'
  +'<path d="M228 6 v10 M188 22 l7 7 M268 22 l-7 7 M180 62 h10 M266 62 h10"/></g>'
  +'<text x="228" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">新的</text>';
 $("#discoveryBody").innerHTML="燈泡裡的燈絲很細，撞一下或用久了會斷。電有到、開關也好，燈還是不亮——"
  +"先看燈泡<strong>黑了沒</strong>。換一顆同規格的，就亮了。";
 discPic(9);
}
function deliver9(){deliverNew(9)}
/* ---- 第十天：神秘客人的音樂盒（複合故障） ---- */
var QUESTIONS10=[
 {id:"who",q:"您認識我爺爺？",
  a:"……很久以前的事了。他走的時候，我不知道。現在是你一個人顧店啊。",
  clue:"他認識爺爺，很多年沒回來了。"},
 {id:"box",q:"音樂盒怎麼了？",
  a:"完全沒反應。開關按了，一點聲音都沒有。這是電動的，電池驅動機芯。",
  clue:"電動音樂盒，開關按了完全沒反應。"},
 {id:"why",q:"為什麼現在才拿來修？",
  a:"放了很多年，一直不敢拿來。最近想起它的聲音，想再聽一次。",
  clue:"放了很多年，一直不敢拿來；想再聽一次它的聲音。"}
];
function renderAsk10(){renderAskNew(10)}
function benchHint10(){
 if(R10.fixed&&R10.tested&&R10.coverOpen)return "響過了。把外殼合回去。";
 if(R10.fixed)return "兩處都好了。按開關試試。";
 if(R10.battIn||R10.tight)return "嗯，還差一處。";
 if(R10.coverOpen&&!R10.diagOk)return "嗯……不只一處。";
 if(R10.coverOpen)return "嗯，動手吧。";
 if(R10.triedSwitch)return "嗯，沒反應。";
 return "嗯，先看看。";
}
var BAY10={x:30.8,y:49.9},TERM10={x:70.4,y:46.5},RING10_HOME={x:63.6,y:57};
var OLD10_PAD={x:26,y:84},NEW10_PAD={x:50,y:84},SCREW10_PAD={x:74,y:84};
function refreshMusic(){
 var el=$("#benchMusic");
 el.classList.toggle("coverOpen",R10.coverOpen);
 el.classList.toggle("readyClose",R10.fixed&&R10.tested&&R10.coverOpen);
 el.classList.toggle("playing",R10.playing);
 $("#musicCoverHit").setAttribute("aria-label",
  R10.coverOpen?"音樂盒外殼，拖著合回去":"音樂盒外殼，拖著拆開");
 var ob=$("#battOld10");ob.style.left=R10.oldBattPos.x+"%";ob.style.top=R10.oldBattPos.y+"%";
 var nb=$("#battNew10");
 var np=R10.battIn?BAY10:R10.newBattPos;
 nb.style.left=np.x+"%";nb.style.top=np.y+"%";
 var sc=$("#screw10");sc.style.left=R10.screwPos.x+"%";sc.style.top=R10.screwPos.y+"%";
 var oh=$("#battOld10Hit");oh.style.left=R10.oldBattPos.x+"%";oh.style.top=R10.oldBattPos.y+"%";
 oh.style.display=(R10.coverOpen&&!R10.battOut)?"block":"none";
 var nh=$("#battNew10Hit");nh.style.left=R10.newBattPos.x+"%";nh.style.top=R10.newBattPos.y+"%";
 nh.style.display=(R10.coverOpen&&!R10.battIn)?"block":"none";
 var rh=$("#ring10Hit");rh.style.left=R10.ringPos.x+"%";rh.style.top=R10.ringPos.y+"%";
 rh.style.display=(R10.coverOpen&&!R10.wireOn)?"block":"none";
 var sh=$("#screw10Hit");sh.style.left=R10.screwPos.x+"%";sh.style.top=R10.screwPos.y+"%";
 sh.style.display=(R10.coverOpen&&!R10.tight)?"block":"none";
 drawMusicWires();
}
function drawMusicWires(){
 /* 面板座標 760x270：胡桃木機芯板——電池倉彈簧與接點片、
    黃銅齒輪組與橋板、電木開關座與端子螺絲；線耳沒壓上、
    壓上未擰緊、擰緊三種狀態分得出來。 */
 var s=cDefs("m10");
 s+=cCornerScrews("m10",760,270,24);
 /* 電池倉：倉壁、絨墊、左彈簧、右接點片、正負極 */
 s+='<rect x="114" y="52" width="192" height="136" rx="15" fill="rgba(30,16,6,.55)"'
  +' stroke="rgba(255,230,190,.4)" stroke-width="2.4"/>'
  +'<rect x="124" y="62" width="172" height="116" rx="11" fill="rgba(20,10,4,.55)"/>'
  +'<rect x="132" y="156" width="156" height="14" rx="7" fill="rgba(120,40,40,.55)"/>'
  +cSpring(146,120,30,74,false)
  +'<rect x="276" y="86" width="13" height="68" rx="5" fill="url(#m10brass)"'
  +' stroke="rgba(110,75,10,.65)" stroke-width="1.8"/>'
  +'<rect x="276" y="86" width="5" height="68" rx="2.5" fill="rgba(255,250,230,.55)"/>'
  +cScrew("m10",282,76,6.4,30,"brass");
 s+=cLabel(146,74,"－",19);
 s+=cLabel(282,74,"＋",19);
 s+=cLabel(210,216,"電池倉",20);
 /* 機芯：齒輪組＋黃銅橋板 */
 s+=cGear("m10",400,118,43,14);
 s+=cGear("m10",466,80,25,10);
 s+='<rect x="352" y="106" width="150" height="24" rx="12" fill="url(#m10brass)"'
  +' opacity=".88" stroke="rgba(110,75,10,.6)" stroke-width="1.8"/>'
  +'<rect x="358" y="110" width="138" height="7" rx="3.5" fill="rgba(255,250,230,.5)"/>'
  +cScrew("m10",368,118,7,24,"steel")+cScrew("m10",486,118,7,58,"steel")
  +'<circle cx="400" cy="118" r="10" fill="url(#m10steel)"'
  +' stroke="rgba(70,75,80,.6)" stroke-width="1.6"/>';
 s+=cLabel(400,196,"機芯",20);
 /* 開關座與端子 */
 s+=cSwitchBase("m10",560,96,104,76);
 s+='<rect x="536" y="74" width="48" height="44" rx="9" fill="url(#m10cream)"'
  +' stroke="rgba(140,100,45,.6)" stroke-width="1.8"/>'
  +'<rect x="542" y="79" width="36" height="13" rx="6" fill="rgba(255,255,255,.65)"/>';
 s+=cLabel(560,154,"開關",20);
 /* 接線 */
 s+=cWire("M306 92 C336 84 358 90 382 100","red",10);
 s+=cSolder("m10",306,92,7);
 s+=cWire("M306 158 C400 234 540 230 592 132","black",10);
 s+=cSolder("m10",306,158,7)+cSolder("m10",592,132,7);
 s+=cClip(452,216,0,true);
 var ringPx=(R10.ringPos.x-7)/86*760,ringPy=(R10.ringPos.y-33)/38*270;
 s+=cWire("M488 104 C516 98 "+(ringPx-34).toFixed(0)+" "+(ringPy-20).toFixed(0)
  +" "+ringPx.toFixed(0)+" "+(ringPy-24).toFixed(0),"red",10);
 if(R10.wireOn&&R10.tight){
  s+=cLug("m10",560,96,14,0,true);
 }else if(R10.wireOn){
  s+=cLug("m10",560,96,14,0,false)
   +'<ellipse cx="563" cy="104" rx="15" ry="6" fill="rgba(28,11,3,.4)"/>'
   +cScrew("m10",560,88,9,14,"brass");
 }else{
  s+=cScrew("m10",560,96,11,14,"brass");
  s+=cLug("m10",ringPx,ringPy,14,-16,false);
 }
 $("#musicWireSvg").innerHTML=s;
}
function pressSwitch10(){
 if(S.transitioning||S.phase!=="bench10")return;
 ac();
 if(R10.fixed){
  if(R10.playing){R10.playing=false;snd.dead();refreshMusic();
   think(R10.tested&&R10.coverOpen?"停了。合上外殼，或再按一次。":"嗯，停了。",{stay:true});
   scheduleTargetCheck();return}
  R10.playing=true;R10.tested=true;snd.musicbox();refreshMusic();
  clickTag("響了！",50,14);
  if(R10.coverOpen){setStep("合上外殼");think("響了。把外殼合回去。",{stay:true})}
  else{think("響了。",{stay:true});setTimeout(pullBackToDeliver10,1600)}
 }else{
  R10.triedSwitch=true;snd.dead();
  addClue("按開關完全沒反應，一點聲音都沒有。");
  think((R10.battIn||R10.tight)?"嗯……還差一點。":"嗯，沒反應。",{stay:true});
 }
 scheduleTargetCheck();
}
function toggleCover10(){
 if(S.transitioning||S.phase!=="bench10")return;
 ac();
 if(!R10.coverOpen){
  if(!R10.triedSwitch){think("嗯，先看看。",{stay:true});return}
  R10.coverOpen=true;R10.closed=false;snd.unscrew();refreshMusic();
  if(!R10.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……不只一處。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint10(),{stay:true});
 }else{
  R10.coverOpen=false;R10.closed=R10.fixed;snd.close();refreshMusic();
  if(R10.fixed&&R10.tested){think("嗯，響了。",{stay:true});setTimeout(pullBackToDeliver10,1100)}
  else if(R10.fixed){setStep("試聽");think("合好了。按開關試試。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function musicFixedCheck(){
 if(R10.battIn&&R10.tight&&!R10.fixed){
  R10.fixed=true;setStep("試聽");
  if(window.__setManualStage&&window.__getManualStage()<10)window.__setManualStage(10);
  addClue("電池換新、開關線擰緊，兩處都修好了。");
  clickTag("兩處都好了",50,40);
  think("兩處都好了。按開關試試。",{stay:true});
 }
 refreshMusic();scheduleTargetCheck();
}
function pullBackToDeliver10(){
 if(S.phase!=="bench10"||!(R10.fixed&&R10.tested&&!R10.coverOpen))return;
 S.phase="deliverReady10";setStep("交件");
 think("嗯，響了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("guest");
   $("#musicboxBtn").classList.add("placed","playing");
   say("hero","修好了，是這個聲音嗎？");
   clearChoices();
   addChoice("把音樂盒推回去給客人",deliver10,{primary:true});
  });
 },650);
}
function fillDiscovery10(){
 $("#discoveryTitle").textContent="複合故障";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：複合故障");
 $("#discoverySvg").innerHTML=
  '<rect x="52" y="34" width="44" height="76" rx="8" fill="#b9b3a4" stroke="#7a7466" stroke-width="3.5"/>'
  +'<rect x="65" y="24" width="18" height="12" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="74" y="66" text-anchor="middle" font-size="16" font-weight="900" fill="#7a7466">＋</text>'
  +'<text x="74" y="98" text-anchor="middle" font-size="16" font-weight="900" fill="#7a7466">－</text>'
  +'<text x="74" y="132" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">電池沒電</text>'
  +'<text x="152" y="80" text-anchor="middle" font-size="26" font-weight="900" fill="#43301f">＋</text>'
  +'<rect x="196" y="40" width="64" height="44" rx="9" fill="#b83224" stroke="#8f3524" stroke-width="3"/>'
  +'<rect x="214" y="51" width="28" height="22" rx="5" fill="#f3e2bc"/>'
  +'<circle cx="228" cy="108" r="15" fill="#e8c85a" stroke="#7a5410" stroke-width="3"/>'
  +'<path d="M196 118 C210 108 216 106 220 104" fill="none" stroke="#b83224" stroke-width="7" stroke-linecap="round"/>'
  +'<circle cx="192" cy="122" r="11" fill="none" stroke="#d99a5b" stroke-width="5.5"/>'
  +'<text x="228" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">接線鬆了</text>';
 $("#discoveryBody").innerHTML="有時候不是一個毛病，是兩個：電池沒電、接線又鬆。修好一處還沒反應，"
  +"別急著懷疑自己——沿著圈再走一遍，把<strong>第二處</strong>也找出來。";
 discPic(10);
}
function deliver10(){deliverNew(10)}
/* ---- 第十一天：小滿的星星燈（雙控開關） ---- */
var QUESTIONS11=[
 {id:"sister",q:"星星燈是給誰的？",
  a:"給妹妹的。她現在敢自己睡了，可是睡前想看星星。我想做一盞送她。",
  clue:"星星燈是小滿要送妹妹的——從被幫忙，變成幫人。"},
 {id:"switches",q:"為什麼要兩個開關？",
  a:"門口一個、床邊一個。進門開燈，躺下不用下床就能關。她說這樣最方便。",
  clue:"門口和床邊都能開關——兩個開關管同一盞燈。"},
 {id:"wired",q:"線接好了嗎？",
  a:"我接了一半……兩條線垂著，不知道要接去哪裡。不敢亂接，帶來問你。",
  clue:"兩條線垂著沒接上；她不敢亂接，先帶來問。"}
];
function renderAsk11(){renderAskNew(11)}
function starLit11(){return R11.fixed&&(R11.onA!==R11.onB)}
function benchHint11(){
 if(R11.fixed&&R11.testA&&R11.testB&&R11.coverOpen)return "兩邊都試過了。把外殼合回去。";
 if(R11.fixed&&(R11.testA||R11.testB))return "另一邊也按按看。";
 if(R11.fixed)return "接好了。兩個開關都按按看。";
 if(R11.lugA||R11.lugB)return "嗯，還差一條。";
 if(R11.coverOpen&&!R11.diagOk)return "嗯……兩條線垂著。";
 if(R11.coverOpen)return "嗯，動手吧。";
 if(R11.triedA||R11.triedB)return "嗯，沒反應。";
 return "嗯，先看看。";
}
var LUG11={aHome:{x:42,y:84},bHome:{x:58,y:84},
 aTarget:{x:57.9,y:54.1},bTarget:{x:70.4,y:54.1}};
var SWITCH_A11={x:35.3,y:61.9},SWITCH_B11={x:64.7,y:61.9};
function refreshStar(){
 var el=$("#benchStar"),lit=starLit11();
 el.classList.toggle("coverOpen",R11.coverOpen);
 el.classList.toggle("readyClose",R11.fixed&&R11.testA&&R11.testB&&R11.coverOpen);
 el.classList.toggle("lit",lit);
 $("#starCoverHit").setAttribute("aria-label",
  R11.coverOpen?"星星燈外殼，拖著合回去":"星星燈外殼，拖著拆開");
 var aPos=R11.coverOpen?SWITCH_A11:{x:36,y:70};
 var bPos=R11.coverOpen?SWITCH_B11:{x:64,y:70};
 var a=$("#switchA11");a.style.left=aPos.x+"%";a.style.top=aPos.y+"%";
 a.classList.toggle("on",R11.onA);
 var b=$("#switchB11");b.style.left=bPos.x+"%";b.style.top=bPos.y+"%";
 b.classList.toggle("on",R11.onB);
 var ah=$("#switchA11Hit");ah.style.left=aPos.x+"%";ah.style.top=aPos.y+"%";
 var bh=$("#switchB11Hit");bh.style.left=bPos.x+"%";bh.style.top=bPos.y+"%";
 [["#lug11a",R11.lugAPos,R11.lugA],["#lug11b",R11.lugBPos,R11.lugB]].forEach(function(cfg){
  var l=$(cfg[0]);l.style.left=cfg[1].x+"%";l.style.top=cfg[1].y+"%";
  l.classList.toggle("connected",cfg[2]);
 });
 var lah=$("#lugHit11a");lah.style.left=R11.lugAPos.x+"%";lah.style.top=R11.lugAPos.y+"%";
 lah.style.display=(R11.coverOpen&&!R11.lugA)?"block":"none";
 var lbh=$("#lugHit11b");lbh.style.left=R11.lugBPos.x+"%";lbh.style.top=R11.lugBPos.y+"%";
 lbh.style.display=(R11.coverOpen&&!R11.lugB)?"block":"none";
 drawStarWires();
}
function drawStarWires(){
 /* 面板座標 760x270：奶油 ABS 底座——電池座、星形燈座、
    門口／床邊雙控開關座與端子；藍黃兩條往返線垂到中央空區，
    拖上床邊端子才算接好。標籤放大，手機可讀。 */
 var lit=starLit11(),s=cDefs("s11");
 for(var rx=118;rx<760;rx+=96)
  s+='<path d="M'+rx+' 14 V256" stroke="rgba(150,110,55,.1)" stroke-width="7"/>';
 s+=cCornerScrews("s11",760,270,24);
 s+='<rect x="48" y="92" width="86" height="146" rx="13" fill="rgba(150,110,55,.28)"'
  +' stroke="rgba(150,110,55,.5)" stroke-width="2.4"/>'
  +'<rect x="56" y="100" width="70" height="130" rx="10" fill="rgba(90,60,25,.3)"/>'
  +cSpring(91,226,36,17,false)
  +'<rect x="72" y="88" width="38" height="11" rx="4" fill="url(#s11brass)"'
  +' stroke="rgba(110,75,10,.6)" stroke-width="1.6"/>'
  +cBattery("s11",91,160,56,104);
 s+=cLabel(91,82,"電池",24,"middle","#6d4a2a");
 /* 星形燈座 */
 if(lit)s+='<circle cx="380" cy="82" r="66" fill="rgba(255,214,110,.42)"/>';
 s+='<polygon points="380,30 394,66 432,68 402,90 412,126 380,104 348,126 358,90 328,68 366,66"'
  +' fill="'+(lit?"#ffe98a":"#f2e3bc")+'" stroke="#a97c2c" stroke-width="3.4" stroke-linejoin="round"/>'
  +cBulb("s11",380,82,21,lit);
 s+=cLabel(380,24,"星星燈",24,"middle","#6d4a2a");
 /* 開關座與端子 */
 s+=cSwitchBase("s11",250,205,92,56);
 s+=cSwitchBase("s11",510,205,92,56);
 s+=cScrew("s11",220,150,12,24,"brass")+cScrew("s11",280,150,12,58,"brass");
 s+=cScrew("s11",450,150,12,40,"brass")+cScrew("s11",560,150,12,12,"brass");
 s+=cLabel(250,174,"門口",24,"middle","#6d4a2a");
 s+=cLabel(510,174,"床邊",24,"middle","#6d4a2a");
 /* 主線：電池 -> 門口開關 -> 燈 -> 床邊開關 -> 電池 */
 s+=cWire("M110 100 C160 70 210 84 238 178","red",9);
 s+=cWire("M380 104 C360 150 320 178 274 190","red",9);
 s+=cWire("M498 232 C420 258 220 258 104 232","black",9);
 s+=cSolder("s11",110,100,6.5)+cSolder("s11",104,232,6.5);
 /* 往返線：門口端子出線，垂到線耳位置 */
 function px(x){return (x-7)/86*760}
 function py(y){return (y-33)/38*270}
 var ax=px(R11.lugAPos.x),ay=py(R11.lugAPos.y);
 var bx=px(R11.lugBPos.x),by=py(R11.lugBPos.y);
 s+=cWire("M220 150 C260 118 "+(ax-70).toFixed(0)+" "+(ay-64).toFixed(0)
  +" "+ax.toFixed(0)+" "+(ay-22).toFixed(0),"blue",9);
 s+=cWire("M280 150 C330 112 "+(bx-80).toFixed(0)+" "+(by-70).toFixed(0)
  +" "+bx.toFixed(0)+" "+(by-22).toFixed(0),"yellow",9);
 if(R11.lugA)s+=cLug("s11",450,150,13,0,true);
 if(R11.lugB)s+=cLug("s11",560,150,13,0,true);
 $("#starWireSvg").innerHTML=s;
}
function pressSwitch11(which){
 if(S.transitioning||S.phase!=="bench11")return;
 ac();
 if(which==="a"){R11.triedA=true;R11.onA=!R11.onA}
 else{R11.triedB=true;R11.onB=!R11.onB}
 var lit=starLit11();
 if(lit){snd.on();clickTag("亮了！",50,16)}else snd.dead();
 refreshStar();
 if(!R11.fixed){
  addClue("兩個開關按了都沒反應——線還沒接上。");
  think("嗯，沒反應。",{stay:true});
 }else{
  if(which==="a")R11.testA=true;else R11.testB=true;
  think(lit?(R11.testA&&R11.testB?"嗯，兩邊都能開。":"亮了。另一邊也按按看。")
   :(R11.testA&&R11.testB?"嗯，兩邊都能關。":"滅了。另一邊也按按看。"),{stay:true});
  checkStarDone();
 }
 scheduleTargetCheck();
}
function checkStarDone(){
 if(!(R11.fixed&&R11.testA&&R11.testB))return;
 if(R11.coverOpen){
  setStep("合上外殼");refreshStar();
  think("兩邊都試過了。把外殼合回去。",{stay:true});
 }else setTimeout(pullBackToDeliver11,700);
}
function toggleCover11(){
 if(S.transitioning||S.phase!=="bench11")return;
 ac();
 if(!R11.coverOpen){
  if(!R11.triedA&&!R11.triedB){think("嗯，先看看。",{stay:true});return}
  R11.coverOpen=true;R11.closed=false;snd.unscrew();refreshStar();
  if(!R11.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……兩條線垂著。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint11(),{stay:true});
 }else{
  R11.coverOpen=false;R11.closed=R11.fixed;snd.close();refreshStar();
  if(R11.fixed&&R11.testA&&R11.testB){
   think("嗯，好了。",{stay:true});
   setTimeout(pullBackToDeliver11,800);
  }else if(R11.fixed){setStep("試燈");think("合好了。兩個開關都按按看。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function starFixedCheck(){
 if(R11.lugA&&R11.lugB&&!R11.fixed){
  R11.fixed=true;setStep("試燈");
  if(window.__setManualStage&&window.__getManualStage()<11)window.__setManualStage(11);
  addClue("兩條往返線接上床邊開關，門口床邊都能控制。");
  clickTag("接好了！",50,30);think("接好了。兩個開關都按按看。",{stay:true});
 }
 refreshStar();scheduleTargetCheck();
}
function pullBackToDeliver11(){
 if(S.phase!=="bench11"||!(R11.fixed&&R11.testA&&R11.testB&&!R11.coverOpen))return;
 S.phase="deliverReady11";setStep("交件");
 think("嗯，好了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("xiaoman");
   $("#starBtn").classList.add("placed","lit");
   say("hero","做好了，門口床邊都能開關。");
   clearChoices();
   addChoice("把星星燈推回去給小滿",deliver11,{primary:true});
  });
 },650);
}
function fillDiscovery11(){
 $("#discoveryTitle").textContent="雙控開關";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：雙控開關");
 $("#discoverySvg").innerHTML=
  '<path d="M40 40 H110 M110 40 L150 66 M110 40 L150 94 M210 66 L250 40 M210 94 L250 40 M250 40 H290" fill="none" stroke="#43301f" stroke-width="5" stroke-linecap="round"/>'
  +'<path d="M150 66 H210 M150 94 H210" fill="none" stroke="#24507e" stroke-width="5" stroke-linecap="round"/>'
  +'<rect x="88" y="24" width="44" height="32" rx="7" fill="#b83224" stroke="#8f3524" stroke-width="3"/>'
  +'<rect x="228" y="24" width="44" height="32" rx="7" fill="#b83224" stroke="#8f3524" stroke-width="3"/>'
  +'<polygon points="160,104 168,124 188,125 172,137 178,156 160,144 142,156 148,137 132,125 152,124" fill="#ffe98a" stroke="#e08a1e" stroke-width="3" stroke-linejoin="round" transform="translate(0 -34)"/>'
  +'<text x="110" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">門口</text>'
  +'<text x="250" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">床邊</text>'
  +'<text x="160" y="140" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">兩條往返線</text>';
 $("#discoveryBody").innerHTML="兩個開關之間用<strong>兩條往返線</strong>連起來，電改走哪條由兩個開關一起決定。"
  +"門口開、床邊關；床邊開、門口關——<strong>雙控開關</strong>就是兩邊都能控制同一盞燈。";
 discPic(11);
}
function deliver11(){deliverNew(11)}
/* ---- 第十二天：阿國的新攤彈珠台（設計電路） ---- */
var QUESTIONS12=[
 {id:"stall",q:"要開新攤了？",
  a:"對！舊攤旁邊再開一攤，賣甜湯。這台彈珠台給客人邊等邊玩，六串燈，我自己設計的。",
  clue:"阿國要開新攤，彈珠台有六串燈，自己設計。"},
 {id:"strings",q:"六串都接好了？",
  a:"都插在同一排了。還沒裝保險絲……上次你說要分路，我想先帶來給你看。",
  clue:"六串全插同一排，保險絲還沒裝——他記得要先分路。"},
 {id:"why",q:"為什麼自己設計？",
  a:"舊招牌修好之後，我想學著自己來。設計好，今晚新攤開張。",
  clue:"他想學著自己設計電路，今晚新攤開張。"}
];
function renderAsk12(){renderAskNew(12)}
function benchHint12(){
 if(R12.fixed&&R12.tested&&R12.coverOpen)return "亮過了。把外殼合回去。";
 if(R12.fixed)return "設計好了。按開關試試看。";
 if(R12.coverOpen&&!R12.diagOk)return "嗯……全擠在一排。";
 if(R12.coverOpen)return "嗯，動手吧。";
 if(R12.triedSwitch)return "嗯，沒反應。";
 return "嗯，先看看。";
}
var PLUG12_A=[40.1,47.3,54.6,61.8,69.1,76.3].map(function(x){return{x:x,y:42.9}});
var PLUG12_B=[{x:50,y:57.6},{x:58.5,y:57.6},{x:67,y:57.6}];
var FUSE12_HOLDER={x:22.3,y:49.9},FUSE12_PAD={x:50,y:84};
var SIGN_SWITCH12={x:84.5,y:49.9};
function countB12(){return R12.plugs.filter(function(p){return p.circuit==="B"}).length}
function refreshSign12(){
 var el=$("#benchSign12");
 el.classList.toggle("coverOpen",R12.coverOpen);
 el.classList.toggle("readyClose",R12.fixed&&R12.tested&&R12.coverOpen);
 el.classList.toggle("lit",R12.lit);
 el.classList.toggle("hot",R12.triedSwitch&&R12.fuseIn&&countB12()!==3);
 $("#sign12CoverHit").setAttribute("aria-label",
  R12.coverOpen?"彈珠台外殼，拖著合回去":"彈珠台外殼，拖著拆開");
 var swPos=R12.coverOpen?SIGN_SWITCH12:{x:82,y:64};
 var sw=$("#signSwitch12");sw.style.left=swPos.x+"%";sw.style.top=swPos.y+"%";
 sw.classList.toggle("on",R12.lit);
 var sh=$("#signSwitchHit12");sh.style.left=swPos.x+"%";sh.style.top=swPos.y+"%";
 R12.plugs.forEach(function(p,i){
  var id="abcdef"[i];
  var elp=$("#plug12"+id);
  elp.style.left=p.pos.x+"%";elp.style.top=p.pos.y+"%";
  elp.classList.add("connected");
  var h=$("#plugHit12"+id);
  h.style.left=p.pos.x+"%";h.style.top=p.pos.y+"%";
  h.style.display=R12.coverOpen?"block":"none";
 });
 var fuseIn=$("#fuseIn12");
 fuseIn.style.left=FUSE12_HOLDER.x+"%";fuseIn.style.top=FUSE12_HOLDER.y+"%";
 fuseIn.classList.toggle("burnt",R12.fuseBurnt&&!R12.fuseIn);
 /* 還沒裝保險絲：座是空的（斷路）；裝了沒分路燒斷後，座裡是燒黑的那顆 */
 fuseIn.style.opacity=(R12.coverOpen&&(R12.fuseIn||R12.fuseBurnt))?1:0;
 var spare=$("#fuseSpare12");
 spare.style.left=R12.fusePos.x+"%";spare.style.top=R12.fusePos.y+"%";
 spare.style.filter=R12.fuseIn?"brightness(.45) saturate(.4) drop-shadow(0 8px 9px rgba(25,12,2,.55))":"";
 var fh=$("#fuseSpareHit12");fh.style.left=R12.fusePos.x+"%";fh.style.top=R12.fusePos.y+"%";
 fh.style.display=(R12.coverOpen&&!R12.fuseIn)?"block":"none";
 drawSign12Wires();
}
function drawSign12Wires(){
 /* 面板座標 760x270：深色金屬機箱、保險絲座、兩排插座、開關座。
    六串燈線從插頭垂彎上彈珠台；一路二路標籤放大。 */
 function px(x){return (x-7)/86*760}
 function py(y){return (y-33)/38*270}
 var s=cDefs("t12");
 s+=cCornerScrews("t12",760,270,22);
 for(var vy=0;vy<3;vy++)for(var vx=0;vx<4;vx++)
  s+='<rect x="'+(58+vx*40)+'" y="'+(196+vy*17)+'" width="28" height="8" rx="4"'
   +' fill="rgba(0,0,0,.5)"/><rect x="'+(58+vx*40)+'" y="'+(202+vy*17)
   +'" width="28" height="2.4" rx="1.2" fill="rgba(220,240,235,.22)"/>';
 s+=cWire("M14 220 C52 220 84 176 104 132","black",10);
 s+='<circle cx="16" cy="220" r="13" fill="#17171a" stroke="rgba(220,240,235,.35)"'
  +' stroke-width="2.4"/><circle cx="16" cy="220" r="6" fill="#0a0a0c"/>';
 if(R12.fuseIn&&countB12()!==3)
  s+='<path d="M212 104 C232 100 246 92 262 84" fill="none" stroke="rgba(255,120,40,.7)"'
   +' stroke-width="16" stroke-linecap="round"/>';
 s+=cWire("M210 108 C232 104 246 94 264 86","red",9);
 s+=cWire("M210 140 C300 196 420 196 500 176","red",9);
 s+=cClip(356,192,0,true);
 s+=cWire("M330 96 C330 206 560 222 660 150","black",9);
 s+=cWire("M540 176 C580 206 626 196 660 158","black",9);
 [72,198].forEach(function(cx){
  s+='<rect x="'+(cx-15)+'" y="92" width="30" height="56" rx="9" fill="url(#t12brass)"'
   +' stroke="rgba(110,75,10,.65)" stroke-width="1.8"/>'
   +'<rect x="'+(cx-15)+'" y="92" width="30" height="15" rx="7"'
   +' fill="rgba(255,250,230,.5)"/>'+cScrew("t12",cx,158,7,30,"steel");
 });
 s+=cSwitchBase("t12",686,120,80,58);
 R12.plugs.forEach(function(p,i){
  var x=px(p.pos.x),y=py(p.pos.y);
  s+=cWire("M"+x.toFixed(0)+" "+(y-16).toFixed(0)
   +" C"+x.toFixed(0)+" -30 "+(240+i*56)+" -62 "+(240+i*56)+" -100","black",8);
 });
 s+=cLabel(300,36,"一路",26);
 s+=cLabel(455,142,"二路",26);
 s+=cLabel(135,188,"保險絲",25);
 s+=cLabel(686,188,"開關",25);
 $("#sign12WireSvg").innerHTML=s;
}
function pressSignSwitch12(){
 if(S.transitioning||S.phase!=="bench12")return;
 ac();
 if(R12.lit){R12.lit=false;snd.dead();refreshSign12();
  if(R12.tested&&R12.coverOpen)setStep("合上外殼");
  think(R12.tested&&R12.coverOpen?"關掉了。合上外殼，或再按一次。":"嗯，關掉了。",{stay:true});
  scheduleTargetCheck();return}
 R12.triedSwitch=true;
 if(R12.fixed){
  R12.lit=true;R12.tested=true;snd.on();refreshSign12();
  clickTag("亮了！",50,20);
  if(R12.coverOpen){setStep("合上外殼");think("亮了。把外殼合回去。",{stay:true})}
  else{think("亮了。",{stay:true});setTimeout(pullBackToDeliver12,900)}
 }else if(!R12.fuseIn){
  /* 保險絲座空著是斷路：沒裝保險絲，電過不去，不會發熱冒火花 */
  snd.dead();refreshSign12();
  addClue(countB12()===3?"分好路了，沒裝保險絲，電過不去。":"沒裝保險絲，電過不去，完全沒反應。");
  think("嗯，沒反應。",{stay:true});
 }else{
  /* 裝了保險絲卻沒分路就開：六串全擠一路，保險絲燒斷保護線 */
  snd.spark();snd.bad();
  var el=$("#benchSign12");
  el.classList.remove("spark");void el.offsetWidth;el.classList.add("spark");
  setTimeout(function(){el.classList.remove("spark")},950);
  R12.fuseIn=false;R12.fuseBurnt=true;R12.fusePos={x:FUSE12_PAD.x,y:FUSE12_PAD.y};R12.fixed=false;
  addClue("只裝保險絲沒分路，六串全擠一路，保險絲燒斷了。");
  refreshSign12();
  think("嗯……熱熱的，燒了。",{stay:true});
 }
 scheduleTargetCheck();
}
function toggleCover12(){
 if(S.transitioning||S.phase!=="bench12")return;
 ac();
 if(!R12.coverOpen){
  if(!R12.triedSwitch){think("嗯，先看看。",{stay:true});return}
  R12.coverOpen=true;R12.closed=false;snd.unscrew();refreshSign12();
  if(!R12.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……全擠在一排。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint12(),{stay:true});
 }else{
  R12.coverOpen=false;R12.closed=R12.fixed;snd.close();refreshSign12();
  if(R12.fixed&&R12.tested){think(R12.lit?"亮了。":"嗯，好了。",{stay:true});
   setTimeout(pullBackToDeliver12,800)}
  else if(R12.fixed){setStep("試燈");think("合好了。按開關試試看。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function sign12FixedCheck(){
 var was=R12.fixed;
 R12.fixed=(countB12()===3&&R12.fuseIn);
 if(R12.fixed&&!was){
  setStep("試燈");
  if(window.__setManualStage&&window.__getManualStage()<12)window.__setManualStage(12);
  addClue("六串燈三三分配兩路、裝上保險絲——每條支線只扛三串，設計好了。");
  clickTag("設計好了！",50,34);think("設計好了。按開關試試看。",{stay:true});
 }
 refreshSign12();scheduleTargetCheck();
}
function movePlug12(i,toCircuit){
 var p=R12.plugs[i];
 if(p.circuit===toCircuit)return false;
 var slots=toCircuit==="B"?PLUG12_B:PLUG12_A;
 var used=R12.plugs.filter(function(q){return q.circuit===toCircuit})
  .map(function(q){return q.slot});
 var free=-1;
 for(var k=0;k<slots.length;k++)if(used.indexOf(k)<0){free=k;break}
 if(free<0)return false;
 p.circuit=toCircuit;p.slot=free;
 animatePosTo(p.pos,slots[free],340,function(){
  snd.snap();
  addClue(toCircuit==="B"?"一串燈分到二路了。":"一串燈移回一路。");
  think(R12.fixed?"試試看。":"嗯，還差一下。",{stay:true});
  sign12FixedCheck();
 },refreshSign12);
 return true;
}
function pullBackToDeliver12(){
 if(S.phase!=="bench12"||!(R12.fixed&&R12.tested&&!R12.coverOpen))return;
 S.phase="deliverReady12";setStep("交件");
 think("亮了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("aguo");
   $("#signBtn").classList.add("placed","lit");
   say("hero","設計好了，三串一路、三串二路，保險絲也裝了。");
   clearChoices();
   addChoice("把彈珠台推回去給阿國",deliver12,{primary:true});
  });
 },650);
}
function fillDiscovery12(){
 $("#discoveryTitle").textContent="設計電路";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：設計電路");
 $("#discoverySvg").innerHTML=
  '<rect x="36" y="34" width="248" height="30" rx="9" fill="#f3e2bc" stroke="#a97c2c" stroke-width="3"/>'
  +'<rect x="36" y="92" width="248" height="30" rx="9" fill="#f3e2bc" stroke="#a97c2c" stroke-width="3"/>'
  +'<g fill="#26262a"><rect x="58" y="40" width="24" height="20" rx="5"/><rect x="118" y="40" width="24" height="20" rx="5"/><rect x="178" y="40" width="24" height="20" rx="5"/>'
  +'<rect x="58" y="98" width="24" height="20" rx="5"/><rect x="118" y="98" width="24" height="20" rx="5"/><rect x="178" y="98" width="24" height="20" rx="5"/></g>'
  +'<text x="252" y="55" font-size="15" font-weight="900" fill="#43301f">一路</text>'
  +'<text x="252" y="113" font-size="15" font-weight="900" fill="#43301f">二路</text>'
  +'<rect x="238" y="66" width="52" height="18" rx="9" fill="#dff0f2" stroke="#7d9aa0" stroke-width="3"/>'
  +'<path d="M246 75 H282" stroke="#b83224" stroke-width="3.5" stroke-linecap="round"/>'
  +'<text x="160" y="142" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">先分路，再裝保險絲</text>';
 $("#discoveryBody").innerHTML="設計電路先想三件事：<strong>幾串燈、分幾路、保險絲裝哪</strong>。"
  +"六串三三分配，每條支線只扛三串、不發熱；保險絲守在入口，短路時先熔斷。沒裝保險絲是斷路，按開關完全沒反應；只裝保險絲不分路，開了會燒斷。修是找毛病，設計是先想好再接。";
 discPic(12);
}
function deliver12(){deliverNew(12)}
/* ---- 第十三天：鈴伯的店招牌（綜合故障＋傳承） ---- */
var QUESTIONS13=[
 {id:"who",q:"那時候，您為什麼走了？",
  a:"我說壞了就換新的，他說能修就慢慢修。我們大吵一架，我一氣之下，連招牌也帶走了。那只音樂盒，是吵架前一起做的。",
  clue:"鈴伯和爺爺一起開店，吵架後離開，帶走了招牌；音樂盒是他們一起做的。"},
 {id:"sign",q:"招牌怎麼了？",
  a:"完全不亮了。開關按了沒反應，燈泡看起來也黑了。放在我家，一次也沒掛過。",
  clue:"招牌完全不亮，燈泡黑了——可能不只一處。"},
 {id:"why",q:"為什麼現在拿來？",
  a:"聽到音樂盒又響了，我才承認，他是對的。這句話來不及跟他說了，至少，把招牌還給這間店。",
  clue:"鈴伯後悔了，來不及跟爺爺說；他想把招牌還給店裡。"}
];
function renderAsk13(){renderAskNew(13)}
function benchHint13(){
 if(R13.fixed&&R13.tested&&R13.coverOpen)return "亮過了。把外殼合回去。";
 if(R13.fixed)return "三處都好了。按開關試試。";
 if(R13.fuseIn||R13.bulbIn||R13.wireOn)return "嗯，還差一點。";
 if(R13.coverOpen&&!R13.diagOk)return "嗯……不只一處。";
 if(R13.coverOpen)return "嗯，動手吧。";
 if(R13.triedSwitch)return "嗯，沒反應。";
 return "嗯，先看看。";
}
var SOCKET13={x:50,y:48.5},TERM13={x:79.4,y:59},RING13_HOME={x:72.1,y:63.3};
var BURNT13_PAD={x:26,y:84},SPARE13_PAD={x:50,y:84},FUSE13_PAD={x:74,y:84};
var FUSE13_HOLDER={x:22.3,y:48.5};
var SHOP_SWITCH13={x:79.4,y:48.5};
function refreshShop(){
 var el=$("#benchShopSign");
 el.classList.toggle("coverOpen",R13.coverOpen);
 el.classList.toggle("readyClose",R13.fixed&&R13.tested&&R13.coverOpen);
 el.classList.toggle("lit",R13.lit);
 $("#shopCoverHit").setAttribute("aria-label",
  R13.coverOpen?"店招牌外殼，拖著合回去":"店招牌外殼，拖著拆開");
 var swPos=R13.coverOpen?SHOP_SWITCH13:{x:82,y:62};
 var sw=$("#shopSwitch13");sw.style.left=swPos.x+"%";sw.style.top=swPos.y+"%";
 sw.classList.toggle("on",R13.lit);
 var sh=$("#shopSwitchHit13");sh.style.left=swPos.x+"%";sh.style.top=swPos.y+"%";
 var fuseIn=$("#fuseIn13");
 fuseIn.style.left=FUSE13_HOLDER.x+"%";fuseIn.style.top=FUSE13_HOLDER.y+"%";
 fuseIn.classList.toggle("burnt",!R13.fuseIn);
 fuseIn.style.opacity=R13.coverOpen?1:0;
 var spareF=$("#fuseSpare13");
 spareF.style.left=R13.fusePos.x+"%";spareF.style.top=R13.fusePos.y+"%";
 spareF.style.filter=R13.fuseIn?"brightness(.45) saturate(.4) drop-shadow(0 8px 9px rgba(25,12,2,.55))":"";
 var fh=$("#fuseSpareHit13");fh.style.left=R13.fusePos.x+"%";fh.style.top=R13.fusePos.y+"%";
 fh.style.display=(R13.coverOpen&&!R13.fuseIn)?"block":"none";
 var bb=$("#bulbBurnt13");bb.style.left=R13.burntPos.x+"%";bb.style.top=R13.burntPos.y+"%";
 var sb=$("#bulbSpare13");
 var sp=R13.bulbIn?SOCKET13:R13.sparePos;
 sb.style.left=sp.x+"%";sb.style.top=sp.y+"%";
 var bh=$("#bulbBurnt13Hit");bh.style.left=R13.burntPos.x+"%";bh.style.top=R13.burntPos.y+"%";
 bh.style.display=(R13.coverOpen&&!R13.bulbOut)?"block":"none";
 var sph=$("#bulbSpare13Hit");sph.style.left=R13.sparePos.x+"%";sph.style.top=R13.sparePos.y+"%";
 sph.style.display=(R13.coverOpen&&!R13.bulbIn)?"block":"none";
 var rh=$("#ringHit13");rh.style.left=R13.ringPos.x+"%";rh.style.top=R13.ringPos.y+"%";
 rh.style.display=(R13.coverOpen&&!R13.wireOn)?"block":"none";
 drawShopWires();
}
function drawShopWires(){
 /* 面板座標 760x270：胡桃木＋黃銅的舊招牌背板——保險絲座、
    燈座、開關座與端子；三處故障各有長相。標籤放大。 */
 function px(x){return (x-7)/86*760}
 function py(y){return (y-33)/38*270}
 var s=cDefs("s13");
 s+=cCornerScrews("s13",760,270,24);
 s+=cWire("M14 226 C52 226 84 186 104 146","black",10);
 s+='<circle cx="16" cy="226" r="13" fill="#17171a" stroke="rgba(255,230,190,.35)"'
  +' stroke-width="2.4"/><circle cx="16" cy="226" r="6" fill="#0a0a0c"/>';
 [72,198].forEach(function(cx){
  s+='<rect x="'+(cx-15)+'" y="82" width="30" height="56" rx="9" fill="url(#s13brass)"'
   +' stroke="rgba(110,75,10,.65)" stroke-width="1.8"/>'
   +'<rect x="'+(cx-15)+'" y="82" width="30" height="15" rx="7"'
   +' fill="rgba(255,250,230,.5)"/>'+cScrew("s13",cx,148,7,30,"steel");
 });
 /* 燈座 */
 s+='<circle cx="383" cy="115" r="49" fill="rgba(30,16,6,.45)"/>'
  +'<circle cx="380" cy="110" r="48" fill="url(#s13brass)"'
  +' stroke="rgba(110,75,10,.65)" stroke-width="2.4"/>'
  +'<circle cx="380" cy="110" r="38" fill="#332612"/>'
  +'<circle cx="380" cy="110" r="31" fill="rgba(20,12,4,.72)"/>'
  +'<path d="M348 88 A38 38 0 0 1 396 76" fill="none"'
  +' stroke="rgba(255,250,230,.8)" stroke-width="4" stroke-linecap="round"/>'
  +cScrew("s13",344,76,7,24,"steel")+cScrew("s13",416,76,7,58,"steel")
  +cScrew("s13",344,144,7,70,"steel")+cScrew("s13",416,144,7,12,"steel");
 if(R13.bulbIn)
  s+='<circle cx="380" cy="110" r="42" fill="none" stroke="rgba(255,214,110,.65)" stroke-width="5"/>';
 s+=cSwitchBase("s13",640,110,92,64);
 s+='<rect x="616" y="162" width="48" height="44" rx="9" fill="url(#s13cream)"'
  +' stroke="rgba(140,100,45,.6)" stroke-width="1.8"/>'
  +'<rect x="622" y="167" width="36" height="13" rx="6" fill="rgba(255,255,255,.65)"/>';
 /* 接線：市電 -> 保險絲 -> 燈座 -> 開關 -> 端子 */
 s+=cWire("M212 100 C268 76 318 80 348 92","red",10);
 s+=cWire("M412 92 C478 74 560 80 606 96","red",10);
 s+=cWire("M640 142 C640 152 640 158 640 166","black",9);
 s+=cWire("M380 158 C440 216 560 224 624 196","black",9);
 s+=cClip(500,208,0,true);
 var ringPx=px(R13.ringPos.x),ringPy=py(R13.ringPos.y);
 s+=cWire("M560 196 C590 204 "+(ringPx-40).toFixed(0)+" "+(ringPy-16).toFixed(0)
  +" "+ringPx.toFixed(0)+" "+(ringPy-24).toFixed(0),"red",10);
 if(R13.wireOn)s+=cLug("s13",640,184,14,0,true);
 else{
  s+=cScrew("s13",640,184,11,14,"brass");
  s+=cLug("s13",ringPx,ringPy,14,-16,false);
 }
 s+=cLabel(135,192,"保險絲",26);
 s+=cLabel(380,192,"燈泡",26);
 s+=cLabel(640,62,"開關",25);
 s+=cLabel(640,240,"接線",25);
 $("#shopWireSvg").innerHTML=s;
}
function pressShopSwitch13(){
 if(S.transitioning||S.phase!=="bench13")return;
 ac();
 if(R13.fixed){
  if(R13.lit){R13.lit=false;snd.dead();refreshShop();
   think(R13.tested&&R13.coverOpen?"關掉了。合上外殼，或再按一次。":"嗯，關掉了。",{stay:true});
   scheduleTargetCheck();return}
  R13.lit=true;R13.tested=true;snd.on();refreshShop();
  clickTag("亮了！",50,18);
  if(R13.coverOpen){setStep("合上外殼");think("亮了。把外殼合回去。",{stay:true})}
  else{think("亮了。",{stay:true});setTimeout(pullBackToDeliver13,1000)}
 }else{
  R13.triedSwitch=true;snd.dead();refreshShop();
  addClue("按開關完全沒反應，招牌一點光都沒有。");
  think((R13.fuseIn||R13.bulbIn||R13.wireOn)?"嗯……還差一點。":"嗯，沒反應。",{stay:true});
 }
 scheduleTargetCheck();
}
function toggleCover13(){
 if(S.transitioning||S.phase!=="bench13")return;
 ac();
 if(!R13.coverOpen){
  if(!R13.triedSwitch){think("嗯，先看看。",{stay:true});return}
  R13.coverOpen=true;R13.closed=false;snd.unscrew();refreshShop();
  if(!R13.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……不只一處。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint13(),{stay:true});
 }else{
  R13.coverOpen=false;R13.closed=R13.fixed;snd.close();refreshShop();
  if(R13.fixed&&R13.tested){think("嗯，亮了。",{stay:true});setTimeout(pullBackToDeliver13,900)}
  else if(R13.fixed){setStep("試燈");think("合好了。按開關試試。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function shopFixedCheck(){
 if(R13.fuseIn&&R13.bulbIn&&R13.wireOn&&!R13.fixed){
  R13.fixed=true;setStep("試燈");
  if(window.__setManualStage&&window.__getManualStage()<13)window.__setManualStage(13);
  addClue("保險絲換新、燈泡換新、接線接牢，三處都修好了。");
  clickTag("三處都好了",50,36);
  think("三處都好了。按開關試試。",{stay:true});
 }
 refreshShop();scheduleTargetCheck();
}
function pullBackToDeliver13(){
 if(S.phase!=="bench13"||!(R13.fixed&&R13.tested&&!R13.coverOpen))return;
 S.phase="deliverReady13";setStep("交件");
 think("嗯，亮了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("guest");
   $("#shopSignBtn").classList.add("placed","lit");
   say("hero","修好了，招牌亮了。");
   clearChoices();
   addChoice("把招牌推回去給鈴伯看",deliver13,{primary:true});
  });
 },650);
}
function fillDiscovery13(){
 $("#discoveryTitle").textContent="傳承";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：傳承");
 $("#discoverySvg").innerHTML=
  '<rect x="46" y="26" width="228" height="84" rx="12" fill="#17524e" stroke="#a97c2c" stroke-width="4"/>'
  +'<g fill="#ffe98a" stroke="#e08a1e" stroke-width="2">'
  +'<circle cx="66" cy="42" r="8"/><circle cx="106" cy="42" r="8"/><circle cx="146" cy="42" r="8"/>'
  +'<circle cx="186" cy="42" r="8"/><circle cx="226" cy="42" r="8"/><circle cx="254" cy="42" r="8"/>'
  +'<circle cx="66" cy="94" r="8"/><circle cx="106" cy="94" r="8"/><circle cx="146" cy="94" r="8"/>'
  +'<circle cx="186" cy="94" r="8"/><circle cx="226" cy="94" r="8"/><circle cx="254" cy="94" r="8"/></g>'
  +'<text x="160" y="78" text-anchor="middle" font-size="24" font-weight="900" fill="#f4d98a" letter-spacing="6">修復小店</text>'
  +'<text x="160" y="136" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">招牌亮著，回到店裡了</text>';
 $("#discoveryBody").innerHTML="保險絲、接線、燈泡——沿著圈走完，三處都修好，招牌亮了。"
  +"爺爺的筆記、鈴伯還回來的招牌、客人的東西：<strong>傳承</strong>就是把慢慢修的手藝，一件一件接下去。";
 discPic(13);
}
function deliver13(){deliverNew(13)}
/* ---- 第十四天：阿哲的雙馬達車（電流） ---- */
var QUESTIONS14=[
 {id:"mod",q:"你自己改的？",
  a:"對！這次我先跟哥哥說好了，他點頭我才改。我找到一顆備用馬達，裝上去兩個一起推，跑超快！",
  clue:"這次先跟哥哥說好才改；他加了第二顆馬達，兩個馬達並聯一起推。"},
 {id:"drain",q:"電池多久沒電？",
  a:"換全新電池，跑兩圈就沒電了。以前一顆馬達，可以跑一下午。",
  clue:"全新電池跑兩圈就沒電——不是電池壞，是用電太兇。"},
 {id:"race",q:"下次比賽呢？",
  a:"下禮拜跟哥哥再比。這次要跑完全程，不能半路沒電停下來。",
  clue:"下禮拜比賽，要跑完全程。"}
];
function renderAsk14(){renderAskNew(14)}
function benchHint14(){
 if(R14.fixed&&R14.tested&&R14.coverOpen)return "跑過了。把外殼合回去。";
 if(R14.fixed)return "嗯，試試看。";
 if(R14.battState==="none")return "嗯，位子空了。";
 if(R14.coverOpen&&!R14.diagOk)return "嗯……兩個馬達。";
 if(R14.coverOpen)return "嗯，動手吧。";
 if(R14.triedSwitch)return "嗯……一下就沒電了。";
 return "嗯，先看看。";
}
var BAY14={x:18.4,y:51.3},MOTOR14_MOUNT={x:77.7,y:47.8};
var MOTOR14_PAD={x:28,y:84},SMALL14_PAD={x:50,y:84},BIG14_PAD={x:72,y:84};
var SWITCH14={x:40.4,y:65.7};
function refreshCar14(){
 var el=$("#benchCar14");
 el.classList.toggle("coverOpen",R14.coverOpen);
 el.classList.toggle("readyClose",R14.fixed&&R14.tested&&R14.coverOpen);
 el.classList.toggle("drained",R14.triedSwitch&&R14.battState==="small"&&!R14.motorOut);
 $("#car14CoverHit").setAttribute("aria-label",
  R14.coverOpen?"玩具車外殼，拖著合回去":"玩具車外殼，拖著拆開");
 var swPos=R14.coverOpen?SWITCH14:{x:33,y:55};
 var sw=$("#switch14");sw.style.left=swPos.x+"%";sw.style.top=swPos.y+"%";
 sw.classList.toggle("on",R14.running);
 var sh=$("#switch14Hit");sh.style.left=swPos.x+"%";sh.style.top=swPos.y+"%";
 var mo=$("#motor14");mo.style.left=R14.motorPos.x+"%";mo.style.top=R14.motorPos.y+"%";
 var bs=$("#battSmall14");bs.style.left=R14.smallPos.x+"%";bs.style.top=R14.smallPos.y+"%";
 bs.style.filter=R14.battState==="big"?"brightness(.55) saturate(.5)":"";
 var bb=$("#battBig14");bb.style.left=R14.bigPos.x+"%";bb.style.top=R14.bigPos.y+"%";
 var mh=$("#motor14Hit");mh.style.left=R14.motorPos.x+"%";mh.style.top=R14.motorPos.y+"%";
 mh.style.display=R14.coverOpen?"block":"none";
 var bsh=$("#battSmall14Hit");bsh.style.left=R14.smallPos.x+"%";bsh.style.top=R14.smallPos.y+"%";
 bsh.style.display=(R14.coverOpen&&R14.battState!=="big")?"block":"none";
 var bbh=$("#battBig14Hit");bbh.style.left=R14.bigPos.x+"%";bbh.style.top=R14.bigPos.y+"%";
 bbh.style.display=R14.coverOpen?"block":"none";
 drawCar14Wires();
}
function drawCar14Wires(){
 /* 面板座標 760x270：奶油底盤——電池倉、兩顆馬達並排、開關座；
    紅線從開關分兩路到兩顆馬達（並聯），黑線各自回電池。 */
 var s=cDefs("c14");
 for(var rx=150;rx<760;rx+=96)
  s+='<path d="M'+rx+' 14 V256" stroke="rgba(150,110,55,.1)" stroke-width="7"/>';
 s+=cCornerScrews("c14",760,270,24);
 /* 電池倉 */
 s+='<rect x="52" y="58" width="98" height="150" rx="13" fill="rgba(150,110,55,.28)"'
  +' stroke="rgba(150,110,55,.5)" stroke-width="2.4"/>'
  +'<rect x="60" y="66" width="82" height="134" rx="10" fill="rgba(90,60,25,.3)"/>'
  +cSpring(101,196,36,17,false)
  +'<rect x="82" y="54" width="38" height="11" rx="4" fill="url(#c14brass)"'
  +' stroke="rgba(110,75,10,.6)" stroke-width="1.6"/>';
 /* 第一顆馬達（原裝）與第二顆馬達座 */
 s+=cMotor("c14",430,105,104,66);
 s+=cGear("c14",504,105,20,10);
 s+='<rect x="562" y="64" width="126" height="82" rx="14" fill="rgba(150,110,55,.2)"'
  +' stroke="rgba(150,110,55,.55)" stroke-width="2.4" stroke-dasharray="7 6"/>'
  +cScrew("c14",578,80,7,24,"steel")+cScrew("c14",672,80,7,58,"steel")
  +cScrew("c14",578,130,7,70,"steel")+cScrew("c14",672,130,7,12,"steel");
 /* 開關座 */
 s+=cSwitchBase("c14",296,232,84,54);
 /* 接線：電池正極到開關，開關分兩路並聯到兩顆馬達，黑線回負極 */
 s+=cWire("M101 60 C170 34 244 96 262 206","red",10);
 s+=cSolder("c14",101,58,7);
 s+=cWire("M332 208 C366 168 388 150 399 140","red",10);
 s+=cWire("M352 186 C462 128 540 132 594 140","red",10);
 s+=cClip(468,146,0,false);
 s+=cWire("M447 140 C478 206 300 248 112 198","black",10);
 s+=cWire("M642 140 C656 222 430 258 120 204","black",10);
 s+=cSolder("c14",399,140,6.5)+cSolder("c14",447,140,6.5)
  +cSolder("c14",594,140,6.5)+cSolder("c14",642,140,6.5)
  +cSolder("c14",112,198,6.5);
 s+=cLabel(101,240,"電池",20,"middle","#6d4a2a");
 s+=cLabel(430,178,"馬達",20,"middle","#6d4a2a");
 s+=cLabel(625,178,"馬達座",20,"middle","#6d4a2a");
 s+=cLabel(296,196,"開關",20,"middle","#6d4a2a");
 $("#car14WireSvg").innerHTML=s;
}
function car14FixedCheck(){
 var was=R14.fixed;
 R14.fixed=(R14.battState==="big"||(R14.motorOut&&R14.battState==="small"));
 if(R14.fixed&&!was){
  setStep("試車");
  if(window.__setManualStage&&window.__getManualStage()<14)window.__setManualStage(14);
  addClue(R14.battState==="big"
   ?"換上大容量電池，兩個馬達都推得動，電也夠用。"
   :"拿掉第二顆馬達，一顆推，電池就夠用了。");
  clickTag("好了？",50,34);
  think("嗯，試試看。",{stay:true});
 }
 if(!R14.fixed&&was){R14.tested=false;R14.running=false;setStep("修理")}
 refreshCar14();scheduleTargetCheck();
}
function pressSwitch14(){
 if(S.transitioning||S.phase!=="bench14")return;
 ac();
 if(R14.running){
  R14.running=false;snd.dead();refreshCar14();
  think(R14.tested&&R14.coverOpen?"停了。合上外殼，或再按一次。":"嗯，停了。",{stay:true});
  scheduleTargetCheck();return;
 }
 R14.triedSwitch=true;
 if(R14.fixed){
  R14.running=true;R14.tested=true;snd.motor();
  clickTag(R14.battState==="big"?"又快又久！":"跑得久了！",62,16);
  if(R14.coverOpen){setStep("合上外殼");think("跑得久了。把外殼合回去。",{stay:true})}
  else{think("跑得久了。",{stay:true});setTimeout(pullBackToDeliver14,1100)}
 }else if(R14.battState==="none"){
  snd.dead();
  addClue("電池倉空著，按開關完全沒反應。");
  think("嗯，沒電。",{stay:true});
 }else{
  /* 兩個馬達並聯、小電池：衝很快，兩下就把電用完 */
  snd.motor();
  var el=$("#benchCar14");
  el.classList.remove("shaking");void el.offsetWidth;el.classList.add("shaking");
  setTimeout(function(){el.classList.remove("shaking")},950);
  clickTag("好快！",62,16);
  addClue("按開關車衝很快，兩下就沒電停了——兩個馬達一起用電。");
  think("嗯……一下就沒電了。",{stay:true});
 }
 refreshCar14();scheduleTargetCheck();
}
function toggleCover14(){
 if(S.transitioning||S.phase!=="bench14")return;
 ac();
 if(!R14.coverOpen){
  if(!R14.triedSwitch){think("嗯，先看看。",{stay:true});return}
  R14.coverOpen=true;R14.closed=false;snd.unscrew();refreshCar14();
  if(!R14.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……兩個馬達。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint14(),{stay:true});
 }else{
  R14.coverOpen=false;R14.closed=R14.fixed;snd.close();refreshCar14();
  if(R14.fixed&&R14.tested){think("嗯，跑得久了。",{stay:true});setTimeout(pullBackToDeliver14,900)}
  else if(R14.fixed){setStep("試車");think("合好了。按開關試車。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function pullBackToDeliver14(){
 if(S.phase!=="bench14"||!(R14.fixed&&R14.tested&&!R14.coverOpen))return;
 S.phase="deliverReady14";setStep("交件");
 think("嗯，跑得久了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("azhe");
   $("#carBtn").classList.add("placed","lit");
   say("hero",R14.battState==="big"
    ?"換上大電池了，兩個馬達都留著，跑得快也跑得久。"
    :"拿掉第二顆馬達了，跑慢一點，可是能跑完整場。");
   clearChoices();
   addChoice("把玩具車推回去給阿哲",deliver14,{primary:true});
  });
 },650);
}
function fillDiscovery14(){
 $("#discoveryTitle").textContent="電流";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：電流");
 $("#discoverySvg").innerHTML=
  '<rect x="30" y="44" width="42" height="72" rx="8" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3"/>'
  +'<rect x="42" y="34" width="18" height="11" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="51" y="72" text-anchor="middle" font-size="16" font-weight="900" fill="#7a5d14">＋</text>'
  +'<text x="51" y="132" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">電池</text>'
  +'<path d="M72 58 C120 40 150 44 176 52 M72 104 C120 118 150 112 176 104" fill="none" stroke="#b83224" stroke-width="7" stroke-linecap="round"/>'
  +'<circle cx="212" cy="52" r="30" fill="#c7ccd0" stroke="#7d8489" stroke-width="3.5"/>'
  +'<circle cx="212" cy="52" r="11" fill="#eef1f3" stroke="#7d8489" stroke-width="2.5"/>'
  +'<circle cx="212" cy="104" r="30" fill="#c7ccd0" stroke="#7d8489" stroke-width="3.5"/>'
  +'<circle cx="212" cy="104" r="11" fill="#eef1f3" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="212" y="144" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">兩個馬達</text>'
  +'<path d="M258 44 l14 8 l-14 8 M258 96 l14 8 l-14 8" fill="none" stroke="#e08a1e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
 $("#discoveryBody").innerHTML="電流就是電流動的量。<strong>東西接越多，電用越快</strong>："
  +"馬達多一顆，電就多分一份出去，電池一下就被用完。車沒壞，是用電用太兇。"
  +"想跑得久，少接一顆，或換大一點的電池。";
 discPic(14);
}
function deliver14(){deliverNew(14)}
/* ---- 第十五天：陳奶奶的收音機（電阻） ---- */
var QUESTIONS15=[
 {id:"when",q:"什麼時候開始小聲的？",
  a:"搬去廚房之後慢慢變小聲的。煮粥水氣大，我還擦過它外面，裡面沒擦。",
  clue:"搬去廚房後慢慢變小聲——廚房水氣大，接點可能氧化。"},
 {id:"battery",q:"電池換過嗎？",
  a:"換了新的，方向也照你教的。還是小小聲，轉到最大也一樣。",
  clue:"新電池還是小聲——不是沒電，是電過不順。"},
 {id:"kitchen",q:"廚房用得習慣嗎？",
  a:"習慣！邊煮粥邊聽晨間節目。孫女說廚房水氣大，叫我把收音機放遠一點。",
  clue:"她習慣廚房了；孫女提醒水氣大，要放遠一點。"}
];
function renderAsk15(){renderAskNew(15)}
function benchHint15(){
 if(R15.fixed&&R15.tested&&R15.coverOpen)return "大聲了。把外殼合回去。";
 if(R15.fixed)return "清好了。轉開關試聽。";
 if(R15.cleaned)return "嗯，亮一點了。還差一下。";
 if(R15.tight)return "嗯，緊了。還差一下。";
 if(R15.coverOpen&&!R15.diagOk)return "嗯……綠綠的。";
 if(R15.coverOpen)return "嗯，動手吧。";
 if(R15.triedKnob)return "嗯……小小聲。";
 return "嗯，先看看。";
}
var CONTACT15={x:35.3,y:44.3},CLOTH15_PAD={x:34,y:84},SCREW15_PAD={x:66,y:84};
function refreshRadio15(){
 var el=$("#benchRadio15");
 el.classList.toggle("coverOpen",R15.coverOpen);
 el.classList.toggle("readyClose",R15.fixed&&R15.tested&&R15.coverOpen);
 el.classList.toggle("playing",R15.playing);
 el.classList.toggle("quiet",R15.playing&&!R15.fixed);
 $("#radio15CoverHit").setAttribute("aria-label",
  R15.coverOpen?"收音機外殼，拖著合回去":"收音機外殼，拖著拆開");
 var cl=$("#cloth15");cl.style.left=R15.clothPos.x+"%";cl.style.top=R15.clothPos.y+"%";
 var sc=$("#screw15");sc.style.left=R15.screwPos.x+"%";sc.style.top=R15.screwPos.y+"%";
 var ch=$("#cloth15Hit");ch.style.left=R15.clothPos.x+"%";ch.style.top=R15.clothPos.y+"%";
 ch.style.display=(R15.coverOpen&&!R15.cleaned)?"block":"none";
 var sh=$("#screw15Hit");sh.style.left=R15.screwPos.x+"%";sh.style.top=R15.screwPos.y+"%";
 sh.style.display=(R15.coverOpen&&!R15.tight)?"block":"none";
 drawRadio15Wires();
}
function drawRadio15Wires(){
 /* 面板座標 760x270：綠色 PCB——喇叭、接點端子（氧化綠鏽／
    清乾淨的黃銅）、IC 與元件、電池座、旋轉開關。 */
 var s=cDefs("r15"),i;
 s+=cCornerScrews("r15",760,270,22);
 s+=cTrace("M104 192 L104 224 L300 224",7);
 s+=cTrace("M424 186 L424 224 L560 224",7);
 s+=cTrace("M500 176 L500 224",7);
 s+=cTrace("M586 196 L640 196 L640 150",7);
 [[104,224],[300,224],[424,224],[560,224],[640,196]].forEach(function(v){
  s+=cVia(v[0],v[1]);
 });
 [[330,124,104,68],[478,118,44,64],[268,188,96,34],[428,178,54,54]].forEach(function(b){
  s+='<rect x="'+b[0]+'" y="'+b[1]+'" width="'+b[2]+'" height="'+b[3]
   +'" rx="6" fill="none" stroke="rgba(255,246,224,.5)" stroke-width="2"/>';
 });
 s+=cLabel(382,114,"IC",19)+cLabel(500,110,"C1",19)
  +cLabel(316,180,"R1",19)+cLabel(455,170,"L1",19);
 s+=cIC("r15",382,158,92,54);
 s+=cCap("r15",500,150,17,46);
 s+=cCap("r15",548,166,13,36);
 s+=cResistor("r15",316,205,84,0);
 s+=cCoil("r15",455,205,23);
 s+=cResistor("r15",592,208,68,-10);
 s+=cSpeaker("r15",120,125,56);
 /* 電池座與旋轉開關 */
 s+='<rect x="610" y="62" width="82" height="140" rx="12" fill="rgba(8,36,24,.55)"'
  +' stroke="rgba(255,246,224,.4)" stroke-width="2.2"/>'
  +cSpring(651,194,36,16,false)
  +'<rect x="632" y="58" width="38" height="11" rx="4" fill="url(#r15brass)"'
  +' stroke="rgba(110,75,10,.6)" stroke-width="1.6"/>'
  +cBattery("r15",651,130,56,104);
 s+='<circle cx="720" cy="208" r="24" fill="url(#r15bake)"'
  +' stroke="rgba(70,25,12,.7)" stroke-width="2.2"/>';
 for(i=0;i<12;i++){
  var a=i/12*Math.PI*2;
  s+='<circle cx="'+(720+Math.cos(a)*21)+'" cy="'+(208+Math.sin(a)*21)
   +'" r="2.6" fill="rgba(255,220,190,.5)"/>';
 }
 s+='<circle cx="720" cy="208" r="14.5" fill="url(#r15brass)"'
  +' stroke="rgba(110,75,10,.65)" stroke-width="1.8"/>'
  +'<path d="M720 208 L731 197" stroke="#5d2013" stroke-width="5.4" stroke-linecap="round"/>'
  +cScrew("r15",720,208,6,40,"steel");
 /* 黑線：喇叭回電池負極 */
 s+=cWire("M104 184 C260 244 520 244 646 196","black",9);
 s+=cSolder("r15",104,184,6.5)+cSolder("r15",646,196,6.5);
 /* 紅線：喇叭到接點端子，再到電池正極 */
 s+=cWire("M162 86 C196 74 218 76 236 80","red",10);
 s+=cWire("M264 80 C420 48 560 52 646 66","red",10);
 s+=cSolder("r15",162,86,6.5)+cSolder("r15",646,66,6.5);
 /* 接點端子：底板、線耳、螺絲；氧化時綠鏽蓋住，鬆時線耳翹起 */
 s+='<rect x="222" y="56" width="56" height="48" rx="9" fill="url(#r15brass)"'
  +' stroke="rgba(110,75,10,.65)" stroke-width="2"/>'
  +'<rect x="226" y="60" width="48" height="13" rx="6" fill="rgba(255,250,230,.45)"/>';
 s+=cLug("r15",250,80,15,R15.tight?0:-26,R15.tight);
 if(!R15.tight)s+=cScrew("r15",272,58,8,64,"steel");
 if(!R15.cleaned){
  s+='<g fill="#3f9a6a" stroke="rgba(16,70,44,.65)" stroke-width="1.8">'
   +'<circle cx="236" cy="68" r="10" opacity=".88"/><circle cx="262" cy="92" r="9" opacity=".85"/>'
   +'<circle cx="248" cy="96" r="7.5" opacity=".9"/><circle cx="266" cy="70" r="6.5" opacity=".8"/>'
   +'<circle cx="232" cy="88" r="6" opacity=".82"/></g>'
   +'<g fill="#7fd0a4"><circle cx="233" cy="65" r="3"/><circle cx="259" cy="89" r="2.6"/>'
   +'<circle cx="246" cy="93" r="2.2"/></g>';
 }else{
  s+='<path d="M228 62 l3 8 l8 -3 l-6 6 l8 4 l-9 1 l2 8 l-6 -6 l-5 7 l-1 -9 l-8 2 l6 -6 l-7 -4 l9 -1 l-2 -8 l5 6 Z"'
   +' fill="#ffd34d" stroke="#e08a1e" stroke-width="2" stroke-linejoin="round"/>';
 }
 s+=cLabel(120,232,"喇叭",27);
 s+=cLabel(250,134,"接點",25);
 s+=cLabel(642,236,"電池",27);
 s+=cLabel(720,260,"開關",25);
 $("#radio15WireSvg").innerHTML=s;
}
function radio15FixedCheck(){
 var was=R15.fixed;
 R15.fixed=(R15.cleaned&&R15.tight);
 if(R15.fixed&&!was){
  setStep("試聽");
  if(window.__setManualStage&&window.__getManualStage()<15)window.__setManualStage(15);
  addClue("接點清乾淨又扭緊，電過得順了。");
  clickTag("接好了！",50,34);
  if(R15.playing){
   R15.tested=true;snd.radio();
   if(R15.coverOpen){setStep("合上外殼");think("大聲了。把外殼合回去。",{stay:true})}
   else{think("大聲了。",{stay:true});setTimeout(pullBackToDeliver15,1400)}
  }else think("清好了。轉開關試聽。",{stay:true});
 }
 refreshRadio15();scheduleTargetCheck();
}
function cleanContact15(){
 if(R15.cleaned)return;
 R15.cleaned=true;snd.tape();
 addClue("抹布把接點的綠鏽擦掉了，露出黃銅。");
 clickTag("擦乾淨了",50,40);
 if(!R15.fixed)think(R15.playing?"嗯，大聲一點，還是不穩。":"嗯，亮一點了。還差一下。",{stay:true});
 radio15FixedCheck();
}
function tightContact15(){
 if(R15.tight)return;
 R15.tight=true;snd.snap();
 addClue("接點螺絲扭緊，線耳壓牢了。");
 clickTag("扭緊了",50,40);
 if(!R15.fixed)think(R15.playing?"嗯，緊了，還是小聲。":"嗯，緊了。還差一下。",{stay:true});
 radio15FixedCheck();
}
function pressKnob15(){
 if(S.transitioning||S.phase!=="bench15")return;
 ac();
 if(R15.playing){
  R15.playing=false;snd.dead();refreshRadio15();
  think(R15.tested&&R15.coverOpen?"關掉了。合上外殼，或再轉一次。":"嗯，關掉了。",{stay:true});
  scheduleTargetCheck();return;
 }
 R15.triedKnob=true;R15.playing=true;
 if(R15.fixed){
  R15.tested=true;snd.radio();clickTag("大聲了！",50,16);
  if(R15.coverOpen){setStep("合上外殼");think("大聲了。把外殼合回去。",{stay:true})}
  else{think("大聲了。",{stay:true});setTimeout(pullBackToDeliver15,1400)}
 }else if(R15.cleaned&&!R15.tight){
  snd.crackle();clickTag("大聲一點",50,16);
  addClue("接點清乾淨後聲音大一點，可是螺絲還鬆，斷斷續續。");
  think("嗯，大聲一點，還是不穩。",{stay:true});
 }else if(R15.tight&&!R15.cleaned){
  snd.radioSoft();clickTag("還是小聲",50,16);
  addClue("螺絲扭緊了聲音還是小——氧化還擋著，電過不順。");
  think("嗯，緊了，還是小聲。",{stay:true});
 }else{
  snd.radioSoft();
  addClue("轉開關聲音小小的，轉到最大也一樣。");
  think("嗯……小小聲。",{stay:true});
 }
 refreshRadio15();scheduleTargetCheck();
}
function tapRadio15(){
 if(S.transitioning||S.phase!=="bench15")return;
 ac();snd.pop();
 var el=$("#benchRadio15");
 el.classList.remove("shaking");void el.offsetWidth;el.classList.add("shaking");
 if(R15.fixed)think("嗯，穩穩的。",{stay:true});
 else if(R15.triedKnob){
  R15.tapped=true;clickTag("大聲了一下",50,16);
  addClue("拍一下聲音大聲一下——接點接觸不穩的證據。");
  think("嗯，大聲了一下。",{stay:true});
 }else think("嗯。",{stay:true});
 scheduleTargetCheck();
}
function toggleCover15(){
 if(S.transitioning||S.phase!=="bench15")return;
 ac();
 if(!R15.coverOpen){
  if(!R15.triedKnob){think("嗯，先看看。",{stay:true});return}
  R15.coverOpen=true;R15.closed=false;snd.unscrew();refreshRadio15();
  if(!R15.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……綠綠的。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint15(),{stay:true});
 }else{
  R15.coverOpen=false;R15.closed=R15.fixed;snd.close();refreshRadio15();
  if(R15.fixed&&R15.tested){think("嗯，大聲了。",{stay:true});setTimeout(pullBackToDeliver15,900)}
  else if(R15.fixed){setStep("試聽");think("合好了。轉開關試聽。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function pullBackToDeliver15(){
 if(S.phase!=="bench15"||!(R15.fixed&&R15.tested&&!R15.coverOpen))return;
 S.phase="deliverReady15";setStep("交件");
 think("嗯，大聲了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("granny");
   $("#radioBtn").classList.add("placed","playing");
   say("hero","修好了，接點清乾淨又扭緊，聲音回來了。");
   clearChoices();
   addChoice("把收音機推回去給陳奶奶",deliver15,{primary:true});
  });
 },650);
}
function fillDiscovery15(){
 $("#discoveryTitle").textContent="電阻";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：電阻");
 $("#discoverySvg").innerHTML=
  '<path d="M26 60 H118 M202 60 H294" fill="none" stroke="#b83224" stroke-width="9" stroke-linecap="round"/>'
  +'<rect x="118" y="36" width="84" height="48" rx="10" fill="#d9a94e" stroke="#8a6420" stroke-width="3"/>'
  +'<g fill="#3f9a6a" stroke="rgba(16,70,44,.65)" stroke-width="2">'
  +'<circle cx="142" cy="52" r="13"/><circle cx="172" cy="70" r="11"/><circle cx="156" cy="76" r="9"/></g>'
  +'<circle cx="160" cy="60" r="10" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<path d="M153 60 H167" stroke="rgba(70,45,10,.85)" stroke-width="3.4" stroke-linecap="round"/>'
  +'<text x="160" y="116" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">接點氧化，電過不順</text>'
  +'<path d="M96 92 q10 10 22 4 M202 92 q10 10 22 4" fill="none" stroke="#7d9aa0" stroke-width="4" stroke-linecap="round"/>';
 $("#discoveryBody").innerHTML="接點氧化、變髒，電被擋住一部分，這叫<strong>電阻變大</strong>，"
  +"就像水管裡卡了東西，水變小。聲音變小不一定是沒電——先看接點乾不乾淨、緊不緊。"
  +"清乾淨、扭緊，電順了，聲音就回來了。";
 discPic(15);
}
function deliver15(){deliverNew(15)}
/* ---- 第十六天：老吳的旋轉木馬（分壓） ---- */
var QUESTIONS16=[
 {id:"sign",q:"這座旋轉木馬是你做的？",
  a:"對，做給孫子的，燈也自己接。左邊亮、右邊暗，他說像壞了一半。",
  clue:"老吳做給孫子的旋轉木馬，燈一邊亮一邊暗。"},
 {id:"strings",q:"兩串燈怎麼接的？",
  a:"好幾年前接的，那時我把兩串接成一條，省一條線。左邊三顆、右邊五顆，亮度就不一樣了。",
  clue:"燈是好幾年前接的：兩串串成一條，顆數不同——亮度被分得不均。"},
 {id:"shop",q:"孫子還玩嗎？",
  a:"他週末來店裡幫忙，說擺在櫥窗，路過的小孩會停下來看。我想讓兩邊一樣亮。",
  clue:"孫子想把它擺在鞋店櫥窗；老吳想讓兩邊一樣亮。"}
];
function renderAsk16(){renderAskNew(16)}
function benchHint16(){
 if(R16.fixed&&R16.tested&&R16.coverOpen)return "一樣亮了。把外殼合回去。";
 if(R16.fixed)return "嗯，試試看。";
 if(R16.plugs[0].mode!==R16.plugs[1].mode)return "嗯，一邊還串著。";
 if(R16.coverOpen&&!R16.diagOk)return "嗯……接成一串。";
 if(R16.coverOpen)return "嗯，動手吧。";
 if(R16.triedSwitch)return "嗯……一邊亮一邊暗。";
 return "嗯，先看看。";
}
var SERIES16=[{x:39.5,y:42.9},{x:62.5,y:42.9}];
var PAR16=[{x:39.5,y:57.6},{x:62.5,y:57.6}];
var SWITCH16={x:84.5,y:49.9};
function sign16Glow(i){
 /* 每串亮度：並聯拿到完整電壓全亮；兩串串聯互相分壓、顆數不同
    分得不均（左三顆較亮、右五顆較暗）；一串並聯一串串著時，
    串著的那串路斷了、不亮。 */
 if(!R16.lit)return 0;
 var a=R16.plugs[0].mode,b=R16.plugs[1].mode;
 if(a==="parallel"&&b==="parallel")return 1;
 if(a==="series"&&b==="series")return i===0?.8:.3;
 return R16.plugs[i].mode==="parallel"?1:0;
}
function refreshSign16(){
 var el=$("#benchSign16");
 el.classList.toggle("coverOpen",R16.coverOpen);
 el.classList.toggle("readyClose",R16.fixed&&R16.tested&&R16.coverOpen);
 $("#sign16CoverHit").setAttribute("aria-label",
  R16.coverOpen?"旋轉木馬外殼，拖著合回去":"旋轉木馬外殼，拖著拆開");
 var swPos=R16.coverOpen?SWITCH16:{x:82,y:64};
 var sw=$("#signSwitch16");sw.style.left=swPos.x+"%";sw.style.top=swPos.y+"%";
 sw.classList.toggle("on",R16.lit);
 var sh=$("#signSwitchHit16");sh.style.left=swPos.x+"%";sh.style.top=swPos.y+"%";
 $(".sign16GlowL").style.opacity=sign16Glow(0);
 $(".sign16GlowR").style.opacity=sign16Glow(1);
 R16.plugs.forEach(function(pl,i){
  var id="ab"[i];
  var elp=$("#plug16"+id);
  elp.style.left=pl.pos.x+"%";elp.style.top=pl.pos.y+"%";
  elp.classList.add("connected");
  var h=$("#plugHit16"+id);
  h.style.left=pl.pos.x+"%";h.style.top=pl.pos.y+"%";
  h.style.display=R16.coverOpen?"block":"none";
 });
 drawSign16Wires();
}
function drawSign16Wires(){
 /* 面板座標 760x270：深色金屬機箱、上排串聯插座、下排並聯
    插座、電源入口與開關座；燈串線從插頭往上，左串三顆、
    右串五顆，亮度依接法。 */
 function px(x){return (x-7)/86*760}
 function py(y){return (y-33)/38*270}
 var s=cDefs("t16");
 s+=cCornerScrews("t16",760,270,22);
 for(var vy=0;vy<3;vy++)for(var vx=0;vx<4;vx++)
  s+='<rect x="'+(58+vx*40)+'" y="'+(196+vy*17)+'" width="28" height="8" rx="4"'
   +' fill="rgba(0,0,0,.5)"/><rect x="'+(58+vx*40)+'" y="'+(202+vy*17)
   +'" width="28" height="2.4" rx="1.2" fill="rgba(220,240,235,.22)"/>';
 /* 電源入口到開關，開關到匯流排，匯流排分到兩排插座 */
 s+=cWire("M16 220 C90 220 150 190 196 150","black",10);
 s+='<circle cx="16" cy="220" r="13" fill="#17171a" stroke="rgba(220,240,235,.35)"'
  +' stroke-width="2.4"/><circle cx="16" cy="220" r="6" fill="#0a0a0c"/>';
 s+=cWire("M646 120 C560 120 420 96 210 84","red",9);
 s+='<rect x="196" y="58" width="13" height="138" rx="6" fill="url(#t16brass)"'
  +' stroke="rgba(110,75,10,.65)" stroke-width="1.8"/>';
 s+=cWire("M209 70 C240 66 262 68 287 70","red",9);
 s+=cWire("M209 175 C240 172 262 173 287 175","red",9);
 s+=cWire("M209 196 C340 222 560 210 660 150","black",9);
 s+=cSwitchBase("t16",686,120,80,58);
 /* 燈串單獨一層，畫在插座條上面：線從插頭往上，避開上排的插孔和字，
    在機箱上方掛成兩串，左串三顆、右串五顆，亮度依接法 */
 var top=cDefs("t16s")+'<defs><radialGradient id="t16glow"><stop offset="0" stop-color="#fff3bf"/><stop offset=".5" stop-color="#ffd467" stop-opacity=".6"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>'
  +'<image id="t16bulb" href="'+__I[84]+'" x="-19" y="-3" width="38" height="67"/></defs>';
 R16.plugs.forEach(function(pl,i){
  var x=px(pl.pos.x),y=py(pl.pos.y),n=i===0?3:5,g=sign16Glow(i);
  var a=i===0?250:478,b=i===0?440:748,m=y>110?x+40:x,k=Math.min(10,y-66);
  top+=cWire("M"+x.toFixed(0)+" "+(y-16).toFixed(0)+"C"+x.toFixed(0)+" "+(y-46).toFixed(0)+" "+m.toFixed(0)+" "+(y-34).toFixed(0)+" "+m.toFixed(0)+" "+(y-66).toFixed(0)
   +"L"+m.toFixed(0)+" "+k.toFixed(0)+"C"+m.toFixed(0)+" -50 "+a+" -70 "+a+" -146Q"+((a+b)/2)+" -86 "+b+" -146","black",8);
  top+='<circle cx="'+a+'" cy="-146" r="7" fill="#d9a94e" stroke="#7a5d14" stroke-width="2"/><circle cx="'+b+'" cy="-146" r="7" fill="#d9a94e" stroke="#7a5d14" stroke-width="2"/>';
  for(var j=0;j<n;j++){
   var t=(j+(i===0?.75:.7))/(n+(i===0?.5:.4)),bx=a+(b-a)*t,by=-146+120*t*(1-t);
   if(g>0)top+='<circle cx="'+bx.toFixed(0)+'" cy="'+(by+42).toFixed(0)+'" r="'+(g<.8?30:46)+'" fill="url(#t16glow)" opacity="'+(g<.8?.55:1)+'"/>';
   top+='<use href="#t16bulb" x="'+bx.toFixed(0)+'" y="'+by.toFixed(0)+'"/>';
   if(g>0)top+='<circle cx="'+bx.toFixed(0)+'" cy="'+(by+44).toFixed(0)+'" r="20" fill="url(#t16glow)" opacity="'+(g<.8?.5:1)+'"/>';
  }
 });
 s+=cLabel(70,254,"電源",25);
 s+=cLabel(686,188,"開關",25);
 $("#sign16WireSvg").innerHTML=s;$("#sign16StringSvg").innerHTML=top;
}
function sign16FixedCheck(){
 var was=R16.fixed;
 R16.fixed=(R16.plugs[0].mode==="parallel"&&R16.plugs[1].mode==="parallel");
 if(R16.fixed&&!was){
  setStep("試燈");
  if(window.__setManualStage&&window.__getManualStage()<16)window.__setManualStage(16);
  addClue("兩串燈各走各的路，每串都拿到完整的電；每串裡面的燈泡本來就是並聯。");
  clickTag("接好了？",50,34);
  if(R16.lit){
   R16.tested=true;snd.on();
   if(R16.coverOpen){setStep("合上外殼");think("一樣亮了。把外殼合回去。",{stay:true})}
   else{think("一樣亮了。",{stay:true});setTimeout(pullBackToDeliver16,900)}
  }else think("嗯，試試看。",{stay:true});
 }
 if(!R16.fixed&&was){R16.tested=false;setStep("修理")}
 refreshSign16();scheduleTargetCheck();
}
function pressSignSwitch16(){
 if(S.transitioning||S.phase!=="bench16")return;
 ac();
 if(R16.lit){
  R16.lit=false;snd.dead();refreshSign16();
  think(R16.tested&&R16.coverOpen?"關掉了。合上外殼，或再按一次。":"嗯，關掉了。",{stay:true});
  scheduleTargetCheck();return;
 }
 R16.triedSwitch=true;R16.lit=true;
 if(R16.fixed){
  R16.tested=true;snd.on();clickTag("一樣亮了！",50,20);
  if(R16.coverOpen){setStep("合上外殼");think("一樣亮了。把外殼合回去。",{stay:true})}
  else{think("一樣亮了。",{stay:true});setTimeout(pullBackToDeliver16,900)}
 }else if(R16.plugs[0].mode==="series"&&R16.plugs[1].mode==="series"){
  snd.on();
  addClue("按開關左邊亮、右邊暗——兩串串在一起，亮度被分掉。");
  think("嗯……一邊亮一邊暗。",{stay:true});
 }else{
  snd.on();
  addClue("一邊全亮、一邊不亮——串著的那串路斷了。");
  think("嗯，一邊亮一邊不亮。",{stay:true});
 }
 refreshSign16();scheduleTargetCheck();
}
function toggleCover16(){
 if(S.transitioning||S.phase!=="bench16")return;
 ac();
 if(!R16.coverOpen){
  if(!R16.triedSwitch){think("嗯，先看看。",{stay:true});return}
  R16.coverOpen=true;R16.closed=false;snd.unscrew();refreshSign16();
  if(!R16.diagOk){
   setStep("診斷");
   setTimeout(function(){if(inBench()){think("嗯……接成一串。",{stay:true});nudgeNotebook()}},900);
  }else think(benchHint16(),{stay:true});
 }else{
  R16.coverOpen=false;R16.closed=R16.fixed;snd.close();refreshSign16();
  if(R16.fixed&&R16.tested){think("嗯，一樣亮了。",{stay:true});setTimeout(pullBackToDeliver16,800)}
  else if(R16.fixed){setStep("試燈");think("合好了。按開關試試看。",{stay:true})}
  else think("合上了。還沒好，打開外殼繼續。",{stay:true});
 }
 scheduleTargetCheck();
}
function pullBackToDeliver16(){
 if(S.phase!=="bench16"||!(R16.fixed&&R16.tested&&!R16.coverOpen))return;
 S.phase="deliverReady16";setStep("交件");
 think("嗯，一樣亮了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("laowu");
   $("#signBtn").classList.add("placed","lit");
   say("hero","改好了，兩串各走各的路，兩邊一樣亮。");
   clearChoices();
   addChoice("把旋轉木馬推回去給老吳",deliver16,{primary:true});
  });
 },650);
}
function fillDiscovery16(){
 $("#discoveryTitle").textContent="分壓";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：分壓");
 $("#discoverySvg").innerHTML=
  '<text x="82" y="24" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">串聯</text>'
  +'<path d="M30 52 H134" stroke="#43301f" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="58" cy="52" r="17" fill="#ffe98a" stroke="#e08a1e" stroke-width="3"/>'
  +'<circle cx="112" cy="52" r="17" fill="#e8dcc0" stroke="#a97c2c" stroke-width="3"/>'
  +'<text x="82" y="92" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">一邊亮一邊暗</text>'
  +'<text x="238" y="24" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">並聯</text>'
  +'<path d="M186 44 H290 M186 76 H290 M186 44 V76" fill="none" stroke="#43301f" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="238" cy="44" r="17" fill="#ffe98a" stroke="#e08a1e" stroke-width="3"/>'
  +'<circle cx="238" cy="76" r="17" fill="#ffe98a" stroke="#e08a1e" stroke-width="3"/>'
  +'<text x="238" y="116" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">兩邊一樣亮</text>'
  +'<text x="160" y="142" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">串在一起，亮度會互相分</text>';
 $("#discoveryBody").innerHTML="兩串燈<strong>串在一起，亮度會互相分</strong>，"
  +"顆數不一樣分得更不均，一邊亮一邊暗。改成各走各的路，"
  +"每串都拿到完整的電，就一樣亮了。";
 discPic(16);
}
function deliver16(){deliverNew(16)}
/* ---- 新天數共用：問診、開店、進店、交件、睡覺 ---- */
/* ---- 第十七到十九天：設計階段 ----
   客人只給需求，學徒從空板開始：零件在托盤上，親手拖進座位，
   試燈看後果（太刺眼／兩盞一起暗／冒煙），自己拖出來改。
   用到的都是筆記學過的通則：串聯、並聯、分壓、保險絲、開關。 */
function benchHintDesign(day){
 var R=designState(day);
 if(!R.diagOk)return "嗯，先記需求。";
 if(R.closed)return "做好了。";
 if(R.fixed&&R.tested)return day===17?"剛剛好。把燈罩裝上。":day===20?"亮了。把慶典面裝上，看看幾顆星。":"試過了。把招牌面裝上。";
 if(R.fixed)return day===18&&(R.testA||R.testB)?"嗯，另一邊也試試看。":"嗯，試試看。";
 return "嗯，零件上板，點圓點接線，點電線拆線。";
}
/* 端點位置：以場景寬的比例計（零件寬也是場景寬比例），
   手機／桌面端點都貼在零件本體上，不會浮空。 */
function desTermOff(pc,idx){
 if(pc.kind==="battery")return pc.big?{x:0,y:idx?0.074:-0.074}:{x:0,y:idx?0.09:-0.09};
 if(pc.kind==="lamp")return{x:idx?0.048:-0.048,y:0.064};
 if(pc.kind==="fuse")return{x:idx?0.07:-0.07,y:0};
 return{x:idx?0.078:-0.078,y:0};
}
function desHalfH(pc){
 if(pc.kind==="battery")return pc.big?0.078:0.094;
 if(pc.kind==="lamp")return 0.077;
 if(pc.kind==="fuse")return 0.03;
 return 0.04;
}
function desSceneSize(day){
 var el=$(DES_CFG[day].scene);
 return{w:el.clientWidth||760,h:el.clientHeight||620};
}
function desTermPx(day,term,W,H){
 var k=term.split(":")[0],idx=+term.split(":")[1];
 var pc=DES_CFG[day].parts[k],st=designState(day).parts[k];
 var off=desTermOff(pc,idx),sc=st.inTray?0.58:1;
 return{x:st.pos.x/100*W+off.x*W*sc,y:st.pos.y/100*H+off.y*W*sc};
}
function desTermPct(day,term){
 var sz=desSceneSize(day),px=desTermPx(day,term,sz.w,sz.h);
 return{x:px.x/sz.w*100,y:px.y/sz.h*100};
}
/* 電路求解（節點電壓法）：電線／開關／保險絲是小電阻，
   燈泡是負載，電池是電壓源加內阻。串聯分壓、並聯各走各的、
   短路電流暴增，都從同一個求解長出來，不寫死座位。 */
function desEvaluate(day,override){
 var cfg=DES_CFG[day],R=designState(day);
 var seen={},list=[];
 function node(id){if(!(id in seen)){seen[id]=1;list.push(id)}}
 var edges=[],sources=[];
 Object.keys(cfg.parts).forEach(function(k){
  var pc=cfg.parts[k],st=R.parts[k];if(st.inTray)return;
  node(k+":0");node(k+":1");
  if(pc.kind==="lamp")edges.push({a:k+":0",b:k+":1",r:10,tag:"lamp:"+k});
  else if(pc.kind==="fuse")edges.push({a:k+":0",b:k+":1",r:0.01,tag:"fuse:"+k});
  else if(pc.kind==="switch"){
   var on=(override&&k in override)?override[k]:st.on;
   if(on)edges.push({a:k+":0",b:k+":1",r:0.01,tag:"switch:"+k});
  }else if(pc.kind==="battery"){
   node(k+":i");
   edges.push({a:k+":i",b:k+":1",r:0.2,tag:"battR:"+k});
   sources.push({a:k+":0",b:k+":i",v:pc.volt||1.5,key:k});
  }
 });
 R.wires.forEach(function(w,i){
  if(R.parts[w.a.split(":")[0]].inTray||R.parts[w.b.split(":")[0]].inTray)return;
  edges.push({a:w.a,b:w.b,r:0.01,tag:"wire:"+i});
 });
 var out={lampRatio:{},battI:{},fuseI:0,wireI:R.wires.map(function(){return 0}),
  short:false,conducting:0,totalBattI:0};
 Object.keys(cfg.parts).forEach(function(k){
  if(cfg.parts[k].kind==="lamp")out.lampRatio[k]=0;
  if(cfg.parts[k].kind==="battery")out.battI[k]=0;
 });
 if(!list.length||!sources.length)return out;
 var ground=sources[0].key+":1",idx={},n=0;
 list.forEach(function(id){if(id!==ground)idx[id]=n++});
 var m=n+sources.length,A=[],z=[],i,j;
 for(i=0;i<m;i++){A.push(new Array(m).fill(0));z.push(0)}
 function stamp(a,b,g){
  if(a!==ground)A[idx[a]][idx[a]]+=g;
  if(b!==ground)A[idx[b]][idx[b]]+=g;
  if(a!==ground&&b!==ground){A[idx[a]][idx[b]]-=g;A[idx[b]][idx[a]]-=g}
 }
 edges.forEach(function(e){stamp(e.a,e.b,1/e.r)});
 list.forEach(function(id){if(id!==ground)A[idx[id]][idx[id]]+=1e-7});
 sources.forEach(function(src,si){
  var row=n+si;
  if(src.a!==ground){A[idx[src.a]][row]+=1;A[row][idx[src.a]]+=1}
  if(src.b!==ground){A[idx[src.b]][row]-=1;A[row][idx[src.b]]-=1}
  z[row]=src.v;
 });
 for(i=0;i<m;i++){
  var piv=i;
  for(j=i+1;j<m;j++)if(Math.abs(A[j][i])>Math.abs(A[piv][i]))piv=j;
  if(Math.abs(A[piv][i])<1e-12)continue;
  if(piv!==i){var tA=A[i];A[i]=A[piv];A[piv]=tA;var tz=z[i];z[i]=z[piv];z[piv]=tz}
  for(j=i+1;j<m;j++){
   var f=A[j][i]/A[i][i];if(!f)continue;
   for(var c=i;c<m;c++)A[j][c]-=f*A[i][c];
   z[j]-=f*z[i];
  }
 }
 var x=new Array(m).fill(0);
 for(i=m-1;i>=0;i--){
  if(Math.abs(A[i][i])<1e-12){x[i]=0;continue}
  var sum=z[i];
  for(j=i+1;j<m;j++)sum-=A[i][j]*x[j];
  x[i]=sum/A[i][i];
 }
 function volt(id){return id===ground?0:x[idx[id]]}
 edges.forEach(function(e){
  var cur=(volt(e.a)-volt(e.b))/e.r,tag=e.tag.split(":");
  if(tag[0]==="wire")out.wireI[+tag[1]]=cur;
  else if(tag[0]==="fuse")out.fuseI=cur;
 });
 Object.keys(out.lampRatio).forEach(function(k){
  if(R.parts[k].inTray)return;
  var dv=volt(k+":0")-volt(k+":1");
  out.lampRatio[k]=(dv/cfg.rated)*(dv/cfg.rated);
 });
 sources.forEach(function(src,si){
  var cur=Math.abs(x[n+si]);
  out.battI[src.key]=cur;out.totalBattI+=cur;
  if(cur>0.03)out.conducting++;
  if(cur>1.4)out.short=true;
 });
 return out;
}

/* 第二十天慶典燈評分五項：每項一顆星，從電路求解判定，不看接法長相。
   完成門檻只要「亮得起來＋開關管得到＋不短路」；其餘三項是加分，
   設計得越完整星越多，結算與分享卡都讀這一份判定。 */
function townScore20(){
 var both=desEvaluate(20,{swA:true,swB:true});
 var off=desEvaluate(20,{swA:false,swB:false});
 var aOff=desEvaluate(20,{swA:false,swB:true});
 var bOff=desEvaluate(20,{swA:true,swB:false});
 var bright=Math.max(both.lampRatio.lampA,both.lampRatio.lampB);
 var straight=aOff.lampRatio.lampA<0.03&&aOff.lampRatio.lampB>0.65
  &&bOff.lampRatio.lampB<0.03&&bOff.lampRatio.lampA>0.65;
 var cross=aOff.lampRatio.lampB<0.03&&aOff.lampRatio.lampA>0.65
  &&bOff.lampRatio.lampA<0.03&&bOff.lampRatio.lampB>0.65;
 var fuseMain=!R20.parts.fuse.inTray&&Math.abs(both.fuseI)>0.05
  &&Math.abs(both.fuseI)>=0.75*both.totalBattI;
 var crit=[
  {name:"通路完整，亮得起來",ok:bright>0.65&&bright<1.8&&!both.short},
  {name:"開關管得到，關得掉",ok:bright>0.65&&off.lampRatio.lampA<0.03&&off.lampRatio.lampB<0.03},
  {name:"兩盞各開各的，互不影響",ok:both.lampRatio.lampA>0.65&&both.lampRatio.lampB>0.65&&(straight||cross)},
  {name:"保險絲守在入口",ok:fuseMain&&bright>0.65},
  {name:"亮度剛剛好，不刺眼不暗",ok:both.lampRatio.lampA>0.65&&both.lampRatio.lampA<1.45&&both.lampRatio.lampB>0.65&&both.lampRatio.lampB<1.45}];
 var stars=crit.filter(function(c){return c.ok}).length;
 return{crit:crit,stars:stars,both:both,off:off,fuseMain:fuseMain,
  fixed:crit[0].ok&&crit[1].ok&&!both.short};
}
window.__townScore20=townScore20;
function desFixedEval(day){
 var R=designState(day),fx={fixed:false,fuseMain:false};
 if(day===17){
  var on=desEvaluate(17,{sw:true}),off=desEvaluate(17,{sw:false});
  fx.on=on;fx.off=off;
  fx.fixed=on.lampRatio.lamp>0.65&&on.lampRatio.lamp<1.45
   &&on.conducting===1&&off.lampRatio.lamp<0.03&&!on.short;
 }else if(day===18){
  var both=desEvaluate(18,{swA:true,swB:true});
  var aOff=desEvaluate(18,{swA:false,swB:true});
  var bOff=desEvaluate(18,{swA:true,swB:false});
  fx.on=both;
  /* 各開各的就好：左開關管左燈、右開關管右燈，或交叉管
     （左開關管右燈、右開關管左燈）都算獨立，需求沒指定哪邊管哪盞 */
  var straight=aOff.lampRatio.lampA<0.03&&aOff.lampRatio.lampB>0.65
   &&bOff.lampRatio.lampB<0.03&&bOff.lampRatio.lampA>0.65;
  var cross=aOff.lampRatio.lampB<0.03&&aOff.lampRatio.lampA>0.65
   &&bOff.lampRatio.lampA<0.03&&bOff.lampRatio.lampB>0.65;
  fx.cross=cross&&!straight;
  fx.ctrl=fx.cross?{swA:"lampB",swB:"lampA"}:{swA:"lampA",swB:"lampB"};
  fx.fixed=both.lampRatio.lampA>0.65&&both.lampRatio.lampB>0.65
   &&(straight||cross)&&!both.short;
 }else if(day===20){
  var sc=townScore20();fx.on=sc.both;fx.off=sc.off;fx.fuseMain=sc.fuseMain;
  fx.score=sc;fx.fixed=sc.fixed;
 }else{
  var on19=desEvaluate(19,{sw:true}),off19=desEvaluate(19,{sw:false});
  fx.on=on19;fx.off=off19;
  fx.fuseMain=!R.parts.fuse.inTray&&Math.abs(on19.fuseI)>0.05
   &&Math.abs(on19.fuseI)>=0.75*on19.totalBattI;
  fx.fixed=on19.lampRatio.lampA>0.65&&on19.lampRatio.lampB>0.65
   &&off19.lampRatio.lampA<0.03&&off19.lampRatio.lampB<0.03
   &&fx.fuseMain&&!on19.short;
 }
 return fx;
}
/* 試燈認的是「燈真的亮給你看」，不是按開關的時機：開關先開著、
   後接線把圈接通，燈一亮就算試過，不必關掉再按一次。 */
function desLatchTested(day,fx){
 var R=designState(day),ev=desEvaluate(day);
 if(day===17){
  if(R.parts.sw.on&&ev.lampRatio.lamp>0.65&&ev.lampRatio.lamp<1.45)
   R.tested=true;
 }else if(day===18){
  ["swA","swB"].forEach(function(sw){
   var mine=fx.ctrl[sw],other=mine==="lampA"?"lampB":"lampA";
   var otherSw=sw==="swA"?"swB":"swA";
   if(R.parts[sw].on&&ev.lampRatio[mine]>0.65
    &&(R.parts[otherSw].on?ev.lampRatio[other]>0.65
      :ev.lampRatio[other]<0.03)){
    if(sw==="swA")R.testA=true;else R.testB=true;
   }
  });
  R.tested=R.testA&&R.testB;
 }else if(day===20){
  if((R.parts.swA.on||R.parts.swB.on)
   &&Math.max(ev.lampRatio.lampA,ev.lampRatio.lampB)>0.65)R.tested=true;
 }else if(R.parts.sw.on&&ev.lampRatio.lampA>0.65&&ev.lampRatio.lampB>0.65){
  R.tested=true;
 }
}
function designFixedCheck(day,opts){
 opts=opts||{};
 var R=designState(day),was=R.fixed,fx=desFixedEval(day);
 R.fixed=fx.fixed;
 if(!R.fixed){R.tested=false;R.testA=false;R.testB=false}
 else desLatchTested(day,fx);
 if(S.phase==="bench"+day&&!opts.quiet){
  if(R.fixed&&!was){
   setStep(R.tested?(day===17?"裝上燈罩":day===20?"裝上慶典面":"裝上招牌面"):"試燈");
   think(R.tested?(day===17?"剛剛好。把燈罩裝上。":day===20?"亮了，開關也管得到。把慶典面裝上。":"試過了。把招牌面裝上。")
    :(day===18?(R.testA||R.testB?"嗯，另一邊也試試看。":"嗯，兩邊開關都試試看。")
      :"嗯，試試看。"),{stay:true});
  }else if(R.fixed&&R.tested)setStep(day===17?"裝上燈罩":day===20?"裝上慶典面":"裝上招牌面");
 }
 refreshDesign(day);scheduleTargetCheck();
 return fx;
}
function desSmokeCond(day,ev,fx){
 return (day===19||day===20)&&ev.lampRatio.lampA>0.65&&ev.lampRatio.lampB>0.65&&!fx.fuseMain;
}
function desTriggerSmoke(day){
 day=day||19;
 var R=designState(day);if(R.smoking)return;
 R.smoking=true;snd.spark();clickTag("冒煙了！",45,24);
 addClue("兩盞一起用大電池，沒裝保險絲守入口，線發熱冒煙了。");
 think("嗯……冒煙了！先關掉。",{stay:true});
 refreshDesign(day);
 setTimeout(function(){
  if(designState(day)!==R)return;
  R.smoking=false;
  Object.keys(R.parts).forEach(function(k){
   if(DES_CFG[day].parts[k].kind==="switch")R.parts[k].on=false});
  refreshDesign(day);
  think("嗯，線還熱熱的。",{stay:true});scheduleTargetCheck();
 },1700);
 scheduleTargetCheck();
}
function desHazardCheck(day){
 var R=designState(day),ev=desEvaluate(day);
 if(ev.short){
  var now=Date.now();
  if(now-(R._hazardAt||0)>2500){
   R._hazardAt=now;snd.spark();
   var bk=Object.keys(DES_CFG[day].parts).filter(function(k){
    return DES_CFG[day].parts[k].kind==="battery"&&!R.parts[k].inTray})[0];
   if(bk)clickTag("線發燙了！",R.parts[bk].pos.x,Math.max(14,R.parts[bk].pos.y-16));
   addClue("電線直接把電池正負極接在一起，短路了，線發燙。");
   think("嗯……短路了，先拆開一條線。",{stay:true});
  }
  return true;
 }
 var anySwOn=Object.keys(DES_CFG[day].parts).some(function(k){
  return DES_CFG[day].parts[k].kind==="switch"&&R.parts[k].on});
 if((day===19||day===20)&&anySwOn&&desSmokeCond(day,ev,desFixedEval(day))){
  desTriggerSmoke(day);return true;
 }
 return false;
}
function desAfterChange(day){
 designFixedCheck(day);
 desHazardCheck(day);
}
function desConnect(day,a,b){
 var R=designState(day);
 if(a===b)return false;
 var dup=R.wires.some(function(w){
  return (w.a===a&&w.b===b)||(w.a===b&&w.b===a)});
 if(dup){think("嗯，這兩個點已經接上了。",{stay:true});return false}
 function isBatt(t,idx){
  var k=t.split(":")[0];
  return DES_CFG[day].parts[k].kind==="battery"&&+t.split(":")[1]===idx;
 }
 var color=(isBatt(a,0)||isBatt(b,0))?"red"
  :(isBatt(a,1)||isBatt(b,1))?"black"
  :["red","black","blue","yellow"][R.wires.length%4];
 R.wires.push({a:a,b:b,color:color});
 DES_CFG[day]._selWire=null;
 snd.snap();think("嗯，接上了。點電線可以拆。",{stay:true});
 desAfterChange(day);
 return true;
}
function desRemoveWiresOf(day,key){
 var R=designState(day);
 R.wires=R.wires.filter(function(w){
  return w.a.split(":")[0]!==key&&w.b.split(":")[0]!==key});
}
function desReturnTray(day,key){
 var R=designState(day),st=R.parts[key];
 DES_CFG[day]._trayOpen=false;
 if(DES_CFG[day]._selTerm
  &&DES_CFG[day]._selTerm.split(":")[0]===key)DES_CFG[day]._selTerm=null;
 desRemoveWiresOf(day,key);
 st.inTray=true;st.on=false;
 animatePosTo(st.pos,st.trayPos,320,function(){desAfterChange(day)},
  function(){refreshDesign(day)});
}
function desPlaceBoard(day,key){
 var R=designState(day),st=R.parts[key],pc=DES_CFG[day].parts[key];
 DES_CFG[day]._trayOpen=false;
 st.inTray=false;
 st.pos={x:pc.board.x,y:pc.board.y};
 snd.snap();desAfterChange(day);
}
/* 試燈：開關輕點才試，後果從求解結果說，不命名解法。 */
function desPress(day,key){
 var R=designState(day);
 if(S.transitioning||S.phase!=="bench"+day||R.smoking)return;
 ac();
 var st=R.parts[key];
 if(st.inTray){tapStill();return}
 DES_CFG[day]._selTerm=null;DES_CFG[day]._selWire=null;
 st.on=!st.on;
 if(!st.on){
  snd.dead();refreshDesign(day);
  think(R.tested?(day===17?"關掉了。把燈罩裝上，或再按一次。":day===20?"關掉了。把慶典面裝上，或再按一次。":"關掉了。把招牌面裝上，或再按一次。")
   :"嗯，關掉了。",{stay:true});
  scheduleTargetCheck();return;
 }
 var ev=desEvaluate(day),fx=desFixedEval(day);
 if(ev.short){refreshDesign(day);desHazardCheck(day);scheduleTargetCheck();return}
 if(desSmokeCond(day,ev,fx)){desTriggerSmoke(day);return}
 if(day===17){
  var r=ev.lampRatio.lamp;
  if(R.parts.lamp.inTray){snd.dead();think("嗯，燈還在托盤上。",{stay:true})}
  else if(r>1.8){
   snd.on();clickTag("太刺眼了！",R.parts.lamp.pos.x,Math.max(14,R.parts.lamp.pos.y-16));
   addClue("兩顆電池串聯，夜燈亮得刺眼——串聯力氣相加，對夜燈太多了。");
   think("嗯……太刺眼了。",{stay:true});
  }else if(r>0.65&&fx.fixed){
   R.tested=true;snd.on();
   clickTag("剛剛好！",R.parts.lamp.pos.x,Math.max(14,R.parts.lamp.pos.y-16));
   addClue("一顆電池，亮度剛剛好，不刺眼。");
   setStep("裝上燈罩");think("剛剛好。把燈罩裝上。",{stay:true});
  }else if(r>0.65&&fx.off.lampRatio.lamp>=0.03){
   snd.on();think("嗯，關開關也亮——開關被繞過去了。",{stay:true});
  }else if(r>0.65){
   snd.on();think("嗯，亮是亮。兩顆電池一起用，太浪費了。",{stay:true});
  }else if(r>0.03){
   snd.on();think("嗯，暗暗的。電好像被分掉了。",{stay:true});
  }else{
   snd.dead();addClue("按開關沒反應——圈還沒接成，或電池還沒接上。");
   think("嗯，沒亮。圈還沒接成。",{stay:true});
  }
 }else if(day===18){
  /* 哪盞亮就報哪盞：交叉接法（左開關管右燈）也是各開各的，
     不能假設開關和燈同邊，更不能把亮著的另一盞說成串聯分壓 */
  var rA=ev.lampRatio.lampA,rB=ev.lampRatio.lampB;
  var litKey=rA>0.65&&rB<=0.65?"lampA":rB>0.65&&rA<=0.65?"lampB":null;
  if(litKey){
   snd.on();
   clickTag(litKey==="lampA"?"左邊亮了！":"右邊亮了！",
    R.parts[litKey].pos.x,Math.max(14,R.parts[litKey].pos.y-16));
   if(fx.fixed&&fx.ctrl[key]===litKey){
    if(key==="swA")R.testA=true;else R.testB=true;
    R.tested=R.testA&&R.testB;
    addClue("這一盞自己一條路，亮度完整，另一盞不受影響。");
    think(R.tested?"兩邊都試過了。把招牌面裝上。":"嗯，另一邊也試試看。",{stay:true});
    if(R.tested)setStep("裝上招牌面");
   }else think("嗯，亮了。另一盞呢？",{stay:true});
  }else if(rA>0.65&&rB>0.65){
   snd.on();clickTag("兩盞都亮了！",57,16);
   think(fx.fixed?"兩盞都亮了。把招牌面裝上。"
    :"嗯，一個開關兩盞都亮——還不是各開各的。",{stay:true});
   if(fx.fixed){R.testA=R.testB=R.tested=true;setStep("裝上招牌面")}
  }else if(rA>0.03&&rB>0.03){
   snd.on();clickTag("兩盞都暗暗的",57,16);
   addClue("兩盞串在一起，亮度被分掉，兩盞都暗——而且一個開關就管兩盞。");
   think("嗯……兩盞一起暗。",{stay:true});
  }else if(rA>0.03||rB>0.03){
   snd.on();think("嗯，暗暗的。電好像被分掉了。",{stay:true});
  }else{
   snd.dead();addClue("這一邊沒亮——它的路還沒接通。");
   think("嗯，這邊沒亮。",{stay:true});
  }
 }else if(day===20){
  var sc20=fx.score||townScore20();
  var lit20=Math.max(ev.lampRatio.lampA,ev.lampRatio.lampB);
  if(lit20>0.65&&fx.fixed){
   R.tested=true;snd.on();
   clickTag("慶典燈評分 "+sc20.stars+" / 5",57,16);
   addClue("自己設計的燈亮了，開關管得到——慶典燈評分 "+sc20.stars+" / 5。");
   setStep("裝上慶典面");
   think("亮了！慶典燈評分 "+sc20.stars+" / 5。把慶典面裝上，或再改得更好。",{stay:true});
  }else if(lit20>0.65){
   snd.on();think("嗯，亮是亮。關掉開關還亮的話，開關被繞過去了。",{stay:true});
  }else if(lit20>0.03){
   snd.on();clickTag("暗暗的",57,16);
   addClue("燈暗暗的——電被分掉了，或電池推不動。");
   think("嗯，暗暗的。電好像被分掉了。",{stay:true});
  }else{
   snd.dead();addClue("按開關沒亮——圈還沒接成。");
   think("嗯，沒亮。圈還沒接成。",{stay:true});
  }
 }else{
  var ra=ev.lampRatio.lampA,rb=ev.lampRatio.lampB;
  if(ra>0.65&&rb>0.65&&fx.fixed){
   R.tested=true;snd.on();clickTag("兩盞都亮了！",70,16);
   addClue("保險絲守在入口，兩盞各走各的路，亮度完整。");
   setStep("裝上招牌面");think("兩盞都亮了。把招牌面裝上。",{stay:true});
  }else if(ra>0.65&&rb>0.65){
   snd.on();think("嗯，亮是亮。開關好像管不到它們。",{stay:true});
  }else if(ra>0.03&&rb>0.03){
   snd.on();clickTag("兩盞都暗暗的",70,16);
   addClue("招牌和工作燈串在一起，亮度被分掉，兩盞都暗。");
   think("嗯……兩盞一起暗。",{stay:true});
  }else if(ra>0.03||rb>0.03){
   snd.on();addClue("一邊亮一邊不亮——沒亮的那盞路還沒接通。");
   think("嗯，一邊沒亮。",{stay:true});
  }else{
   snd.dead();think("嗯，沒亮。圈還沒接成。",{stay:true});
  }
 }
 designFixedCheck(day,{quiet:true});
 scheduleTargetCheck();
}
function pressSwitch17(){desPress(17,"sw")}
function pressSwitch18(i){desPress(18,i===0?"swA":"swB")}
function pressSwitch19(){desPress(19,"sw")}
function pressSwitch20(i){desPress(20,i===0?"swA":"swB")}
function desLampLevel(day,key){
 var r=desEvaluate(day).lampRatio[key]||0;
 return r<=0?0:Math.min(1,Math.pow(r,0.65));
}
function night17Level(){return desLampLevel(17,"lamp")}
/* 跳關／順序檢查用：直接擺出接好的設計（真實電線清單，不是假旗標） */
function designSetup(day,positions,wires,opts){
 opts=opts||{};
 var R=designState(day);
 DES_CFG[day]._selTerm=null;DES_CFG[day]._selWire=null;DES_CFG[day]._trayOpen=false;
 R.diagOk=true;R.closed=!!opts.closed;R.coverOpen=!opts.closed;
 R.tested=!!opts.tested;R.testA=!!opts.tested;R.testB=!!opts.tested;
 R.smoking=false;
 R.coverPos=opts.closed?{x:50,y:42}:{x:12.5,y:9};
 Object.keys(R.parts).forEach(function(k){
  var st=R.parts[k],pc=DES_CFG[day].parts[k];
  if(positions[k]){st.inTray=false;st.pos={x:pc.board.x,y:pc.board.y}}
  else{st.inTray=true;st.pos={x:st.trayPos.x,y:st.trayPos.y}}
  st.on=!!opts.on;
 });
 R.wires=wires.map(function(w){return{a:w[0],b:w[1],color:w[2]||"red"}});
 designFixedCheck(day,{quiet:true});
 if(opts.tested)R.tested=true;
 refreshDesign(day);
}
function desEl(tag,cls,parent,html){
 var e=document.createElement(tag);
 if(cls)e.className=cls;
 if(html)e.innerHTML=html;
 if(parent)parent.appendChild(e);
 return e;
}
function desLampSvg(p){
 return '<svg viewBox="0 0 90 110" aria-hidden="true"><defs><radialGradient id="'+p
  +'G" cx=".42" cy=".38" r=".9"><stop offset="0" stop-color="#fffbe8"/>'
  +'<stop offset=".55" stop-color="#fdf0c0"/><stop offset="1" stop-color="#e8cf8a"/>'
  +'</radialGradient></defs><ellipse cx="45" cy="104" rx="24" ry="5" fill="rgba(35,18,4,.35)"/>'
  +'<circle cx="45" cy="40" r="34" fill="url(#'+p+'G)" stroke="#a97c2c" stroke-width="2.6"/>'
  +'<path d="M34 66 L38 44 L45 56 L52 44 L56 66" fill="none" stroke="#e08a1e" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<path d="M24 22 A27 27 0 0 1 40 13" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="4" stroke-linecap="round"/>'
  +'<path d="M33 70 L35 98 Q45 104 55 98 L57 70 Z" fill="#d9a94e" stroke="rgba(110,75,10,.6)" stroke-width="2"/>'
  +'<path d="M33.6 78 L56.4 74 M34.2 86 L55.8 82 M34.8 94 L55.2 90" stroke="rgba(70,75,80,.65)" stroke-width="3" stroke-linecap="round"/></svg>';
}
function buildDesign(day){
 var cfg=DES_CFG[day],scene=$(cfg.scene);
 scene.innerHTML="";
 scene.classList.toggle("desDark",cfg.panel==="dark");
 var els={scene:scene,parts:{}};
 els.panel=desEl("div","desPanel "+cfg.panel,scene);
 els.tray=desEl("div","desTray",scene);
 els.trayTab=desEl("button","desTrayTab",scene,"托盤 ▾");
 els.trayTab.type="button";
 els.trayTab.setAttribute("aria-label","展開或收起零件托盤");
 els.trayTab.setAttribute("aria-expanded","true");
 els.svg=desEl("div","",scene).appendChild(
  document.createElementNS("http://www.w3.org/2000/svg","svg"));
 els.svg.setAttribute("class","desWireSvg");
 els.svg.setAttribute("aria-hidden","true");
 els.beadLayer=desEl("div","desBeadLayer",scene);
 els.removeBtn=desEl("button","desRemoveBtn",scene,"✕ 拆掉這條線");
 els.removeBtn.type="button";
 els.removeBtn.setAttribute("aria-label","拆掉選中的這條電線");
 if(day===19||day===20){
  els.smoke=desEl("span","smoke19",scene,"<i></i><i></i><i></i>");
  els.smoke.style.left="45%";els.smoke.style.top="36%";
 }
 Object.keys(cfg.parts).forEach(function(k){
  var pc=cfg.parts[k],pe={};
  var tp=desTrayPos(day,k);
  var ghost=desEl("span","desSlotGhost",scene);
  ghost.style.left=tp.x+"%";ghost.style.top=tp.y+"%";
  var tl=desEl("span","desTrayLabel",scene,pc.short||pc.label);
  tl.style.left=tp.x+"%";tl.style.top="93.8%";pe.trayLabel=tl;
  pe.slot=desEl("span","desSlot",scene);
  pe.slotLabel=desEl("span","desSlotLabel",scene,pc.slotLabel||pc.short||pc.label);
  if(pc.kind==="lamp")pe.glow=desEl("span","desGlow",scene);
  var cls="desPart "+(pc.kind==="battery"?(pc.big?"desBigBatt":"desBatt")
   :pc.kind==="lamp"?"desLamp":pc.kind==="fuse"?"desFuse":"desSwitch rocker");
  var html=pc.kind==="battery"
   ?(pc.big?'<img src="'+__I[53]+'" alt=""><img src="'+__I[53]+'" alt="">'
     :'<img src="'+__I[53]+'" alt="">')
   :pc.icon?'<span class="desIcon"><img src="'+__I[pc.icon]+'" alt="">'+(pc.text?"<i>"+pc.text+"</i>":"")+"<b></b></span>"
   :pc.kind==="lamp"?desLampSvg("des"+day+k)
   :pc.kind==="fuse"?'<img src="'+__I[59]+'" alt="" style="width:100%;display:block">':"";
  pe.el=desEl(pc.kind==="battery"&&!pc.big?"img":"div",cls,scene,
   pc.kind==="battery"&&!pc.big?"":html);
  if(pc.kind==="battery"&&!pc.big)pe.el.src=assetUrl(__I[53]);
  pe.el.setAttribute("aria-hidden","true");
  pe.label=desEl("span","desLabel",scene,pc.label);
  pe.hit=desEl("button","hit desHit",scene);
  pe.hit.type="button";
  pe.hit.setAttribute("aria-label",pc.label+(pc.kind==="switch"
   ?"，拖到虛線位裝上，裝好後輕點試燈；拖回托盤拆下"
   :"，拖到虛線位裝上或拖回托盤"));
  pe.terms=[0,1].map(function(idx){
   var t=desEl("button","desTerm",scene,
    pc.kind==="battery"?"<span>"+(idx?"−":"＋")+"</span>":"");
   t.type="button";
   t.setAttribute("aria-label",pc.label+(pc.kind==="battery"
    ?(idx?"負極":"正極"):"端點")+"，輕點選它，再點另一個圓點接電線");
   return t;
  });
  els.parts[k]=pe;
 });
 els.cover=desEl("div","designCover"+(cfg.coverKind==="star"?" desCoverStar":""),scene,
  cfg.coverKind==="star"
   ?'<svg viewBox="0 0 240 240"><defs><linearGradient id="cover'+day+'G" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf0c0"/><stop offset=".55" stop-color="#f2cd5e"/><stop offset="1" stop-color="#cf9426"/></linearGradient></defs><polygon points="120,8 150,82 228,86 166,134 188,210 120,166 52,210 74,134 12,86 90,82" fill="url(#cover'+day+'G)" stroke="#a97c2c" stroke-width="6" stroke-linejoin="round"/><polygon points="120,42 138,88 188,90 148,120 162,168 120,140 78,168 92,120 52,90 102,88" fill="#fff6d8" opacity=".88"/><circle cx="120" cy="112" r="19" fill="#ffe98a" stroke="#e08a1e" stroke-width="4"/></svg>'
   :'<img src="'+__I[44]+'" alt=""><span class="shopSignText">'+cfg.coverText+"</span>"+(day===19?'<img class="coverLamp" src="'+__I[42]+'" alt="">':""));
 els.cover.setAttribute("aria-hidden","true");
 els.coverHit=desEl("button","hit desCoverHit",scene);
 els.coverHit.type="button";
 els.coverHit.setAttribute("aria-label",
  (day===17?"星星燈罩":"招牌面")+"，試燈成功後拖著裝上");
 cfg.els=els;
 refreshDesign(day);
}
/* 電路圖排線：電線只走水平／垂直段（轉角圓角），不直拉穿過物品。
   端點先沿固定方向出線一小段（stub，不壓標籤），
   再用 A* 在格線上繞開零件本體、標籤、提示牌、燈罩與其他電線
   （重疊／貼近其他線加罰分，自動分道）；零件歸位、改接、拖曳中
   都整批重排，所以線永遠避開當下的障礙。 */
function desExitDir(pc,idx,otherX,termX){
 if(pc.kind==="battery"){
  if(idx===0)return{x:0,y:-1};
  /* 負極在底部：水平出線，從標籤上方繞出去，不穿標籤 */
  return{x:otherX>=termX?1:-1,y:0};
 }
 return{x:idx?1:-1,y:0};
}
function desPartBoxes(pc,cx,cy,W){
 if(pc.kind==="lamp")return[
  [cx-0.048*W,cy-0.07*W,cx+0.048*W,cy+0.028*W],
  [cx-0.021*W,cy+0.02*W,cx+0.021*W,cy+0.08*W]];
 var hw=(pc.kind==="battery"?(pc.big?0.068:0.04)
  :pc.kind==="fuse"?0.066:0.066)*W,hh=desHalfH(pc)*W;
 return[[cx-hw,cy-hh,cx+hw,cy+hh]];
}
function desLabelBox(day,key,W,H){
 var pc=DES_CFG[day].parts[key],st=designState(day).parts[key];
 var cx=st.pos.x/100*W;
 var cy=Math.min(0.765*H,st.pos.y/100*H+(desHalfH(pc)+0.048)*W);
 var hw=(pc.label.length*12.5+18)/2;
 return[cx-hw,cy-11,cx+hw,cy+11];
}
function desObstacles(day,W,H){
 var cfg=DES_CFG[day],R=designState(day),boxes=[];
 Object.keys(cfg.parts).forEach(function(k){
  if(R.parts[k].inTray)return;
  var pc=cfg.parts[k],cx=R.parts[k].pos.x/100*W,cy=R.parts[k].pos.y/100*H;
  desPartBoxes(pc,cx,cy,W).forEach(function(b){b.push(k,'part');boxes.push(b)});
  var lb=desLabelBox(day,k,W,H);lb.push(k,'label');boxes.push(lb);
 });
 if(!R.closed){
  boxes.push([0.845*W,0.025*H,0.985*W,0.145*H,null,'ui']);
  var cw=(cfg.coverKind==="star"?0.075:0.105)*W;
  var ch=(cfg.coverKind==="star"?0.075:0.07)*W;
  boxes.push([R.coverPos.x/100*W-cw,R.coverPos.y/100*H-ch,
   R.coverPos.x/100*W+cw,R.coverPos.y/100*H+ch,null,'ui']);
 }
 return boxes;
}
function desEndResolve(day,end,W,H,otherPx,boxes,forceDirX){
 if(end.free)return{px:end.free,stub:end.free,dir:null};
 var k=end.term.split(":")[0],idx=+end.term.split(":")[1];
 var pc=DES_CFG[day].parts[k],px=desTermPx(day,end.term,W,H);
 var dir=desExitDir(pc,idx,otherPx?otherPx.x:px.x,px.x);
 if(forceDirX&&pc.kind==="battery"&&idx===1)dir={x:forceDirX,y:0};
 var want=(pc.kind==="battery"&&idx===1)
  ?Math.max(30,(pc.big?0.068:0.04)*W+12):Math.max(18,0.026*W);
 function tryDir(d){
  var len=want;
  function clear(){
   var sx=px.x+d.x*len,sy=px.y+d.y*len;
   return !(boxes||[]).some(function(b){
    return b[4]!==k&&sx>b[0]&&sx<b[2]&&sy>b[1]&&sy<b[3]});
  }
  while(len>16&&!clear())len-=4;
  return{dir:d,len:len,clear:clear()};
 }
 var got=tryDir(dir);
 if(!got.clear&&pc.kind==="battery"&&idx===1&&!forceDirX){
  var flipped=tryDir({x:-dir.x,y:0});
  if(flipped.clear)got=flipped;
 }
 return{px:px,dir:got.dir,
  stub:{x:px.x+got.dir.x*got.len,y:px.y+got.dir.y*got.len}};
}
function desRawPx(day,end,W,H){
 return end.free?end.free:desTermPx(day,end.term,W,H);
}
function desSimplifyPts(pts){
 var out=[];
 pts.forEach(function(p){
  var q=out[out.length-1];
  if(!q||Math.hypot(p.x-q.x,p.y-q.y)>0.05)out.push({x:p.x,y:p.y});
 });
 var changed=true;
 while(changed&&out.length>2){
  changed=false;
  for(var i=1;i<out.length-1;i++){
   var a=out[i-1],b=out[i],c=out[i+1];
   var cross=(b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x);
   var dot=(b.x-a.x)*(c.x-b.x)+(b.y-a.y)*(c.y-b.y);
   if(Math.abs(cross)<0.01&&dot>=0){out.splice(i,1);changed=true;break}
  }
 }
 return out;
}
function desRoundedPath(pts){
 function f(p){return p.x.toFixed(1)+" "+p.y.toFixed(1)}
 if(pts.length<2)return"";
 var d="M"+f(pts[0]);
 for(var i=1;i<pts.length-1;i++){
  var prev=pts[i-1],p=pts[i],next=pts[i+1];
  var l1=Math.hypot(p.x-prev.x,p.y-prev.y),l2=Math.hypot(next.x-p.x,next.y-p.y);
  if(l1<0.6||l2<0.6)continue;
  var r=Math.min(9,l1/2,l2/2);
  var a={x:p.x-(p.x-prev.x)/l1*r,y:p.y-(p.y-prev.y)/l1*r};
  var b={x:p.x+(next.x-p.x)/l2*r,y:p.y+(next.y-p.y)/l2*r};
  d+=" L"+f(a)+" Q"+f(p)+" "+f(b);
 }
 return d+" L"+f(pts[pts.length-1]);
}
function desRouteAll(day,W,H){
 var cfg=DES_CFG[day],R=designState(day);
 var items=R.wires.map(function(w){
  return{a:{term:w.a},b:{term:w.b}};
 });
 var boxes=desObstacles(day,W,H);
 var g=W>=600?10:8,x0=0.03*W,y0=0.055*H;
 var nx=Math.floor((0.97*W-x0)/g)+1,ny=Math.floor((0.785*H-y0)/g)+1;
 var blocked=new Uint8Array(nx*ny),nearPen=new Float32Array(nx*ny),
  wirePen=new Float32Array(nx*ny);
 var i,j;
 for(j=0;j<ny;j++)for(i=0;i<nx;i++){
  var cx=x0+i*g,cy=y0+j*g;
  for(var bi=0;bi<boxes.length;bi++){
   var bx=boxes[bi];
   if(cx>bx[0]-7&&cx<bx[2]+7&&cy>bx[1]-7&&cy<bx[3]+7){
    blocked[j*nx+i]=1;break;
   }
  }
 }
 for(j=0;j<ny;j++)for(i=0;i<nx;i++){
  if(!blocked[j*nx+i])continue;
  for(var dj=-1;dj<=1;dj++)for(var di=-1;di<=1;di++){
   var ii=i+di,jj=j+dj;
   if(ii<0||jj<0||ii>=nx||jj>=ny)continue;
   if(!blocked[jj*nx+ii])nearPen[jj*nx+ii]=Math.max(nearPen[jj*nx+ii],0.1);
  }
 }
 function snap(p){
  var ci=clamp(Math.round((p.x-x0)/g),0,nx-1),
   cj=clamp(Math.round((p.y-y0)/g),0,ny-1);
  if(!blocked[cj*nx+ci])return{i:ci,j:cj};
  var best=null,bd=1e9;
  for(var dj=-3;dj<=3;dj++)for(var di=-3;di<=3;di++){
   var ii=ci+di,jj=cj+dj;
   if(ii<0||jj<0||ii>=nx||jj>=ny||blocked[jj*nx+ii])continue;
   var dd=Math.hypot(x0+ii*g-p.x,y0+jj*g-p.y);
   if(dd<bd){bd=dd;best={i:ii,j:jj}}
  }
  return best||{i:ci,j:cj};
 }
 var DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
 function dirIdx(dir){
  if(!dir)return-1;
  return dir.x===1?0:dir.x===-1?1:dir.y===1?2:3;
 }
 function astar(sa,sb,startDir,exemptPts){
  var total=nx*ny*4,dist=new Float32Array(total),
   came=new Int32Array(total),done=new Uint8Array(total);
  for(var n=0;n<total;n++){dist[n]=Infinity;came[n]=-1}
  var hf=[],hs=[];
  function push(f,s){
   hf.push(f);hs.push(s);var c=hf.length-1;
   while(c>0){var par=(c-1)>>1;
    if(hf[par]<=hf[c])break;
    var tf=hf[par];hf[par]=hf[c];hf[c]=tf;
    var ts=hs[par];hs[par]=hs[c];hs[c]=ts;c=par}
  }
  function pop(){
   var top=hs[0],lf=hf.pop(),ls=hs.pop();
   if(hf.length){hf[0]=lf;hs[0]=ls;var c=0;
    for(;;){var l=2*c+1,r=l+1,m=c;
     if(l<hf.length&&hf[l]<hf[m])m=l;
     if(r<hf.length&&hf[r]<hf[m])m=r;
     if(m===c)break;
     var tf=hf[m];hf[m]=hf[c];hf[c]=tf;
     var ts=hs[m];hs[m]=hs[c];hs[c]=ts;c=m}}
   return top;
  }
  function heur(i2,j2){return Math.abs(i2-sb.i)+Math.abs(j2-sb.j)}
  var startDirs=startDir>=0?[startDir]:[0,1,2,3];
  startDirs.forEach(function(d){
   var s=(sa.j*nx+sa.i)*4+d;
   dist[s]=0;push(heur(sa.i,sa.j),s);
  });
  var goalState=-1;
  while(hf.length){
   var s=pop();
   if(done[s])continue;
   done[s]=1;
   var cell=(s/4)|0,d=s%4,ci=cell%nx,cj=(cell/nx)|0;
   if(ci===sb.i&&cj===sb.j){goalState=s;break}
   for(var nd=0;nd<4;nd++){
    var ni=ci+DIRS[nd][0],nj=cj+DIRS[nd][1];
    if(ni<0||nj<0||ni>=nx||nj>=ny)continue;
    var ncell=nj*nx+ni;
    if(blocked[ncell]&&!(ni===sb.i&&nj===sb.j))continue;
    var px=x0+ni*g,py=y0+nj*g,exempt=false;
    for(var e=0;e<exemptPts.length;e++)
     if(Math.hypot(px-exemptPts[e].x,py-exemptPts[e].y)<36){exempt=true;break}
    var cost=1+(nd!==d?0.9:0)+nearPen[ncell]+(exempt?0:wirePen[ncell]);
    var ns=ncell*4+nd,ndist=dist[s]+cost;
    if(ndist<dist[ns]-1e-9){
     dist[ns]=ndist;came[ns]=s;push(ndist+heur(ni,nj),ns);
    }
   }
  }
  if(goalState<0)return null;
  var cells=[],cur=goalState;
  while(cur>=0){
   var cc=(cur/4)|0;
   cells.push({i:cc%nx,j:(cc/nx)|0});
   cur=came[cur];
  }
  return cells.reverse();
 }
 function markWire(pts){
  for(var s2=0;s2<pts.length-1;s2++){
   var a=pts[s2],b=pts[s2+1],pad=g*1.7;
   var i1=clamp(Math.floor((Math.min(a.x,b.x)-pad-x0)/g),0,nx-1);
   var i2=clamp(Math.ceil((Math.max(a.x,b.x)+pad-x0)/g),0,nx-1);
   var j1=clamp(Math.floor((Math.min(a.y,b.y)-pad-y0)/g),0,ny-1);
   var j2=clamp(Math.ceil((Math.max(a.y,b.y)+pad-y0)/g),0,ny-1);
   var vx=b.x-a.x,vy=b.y-a.y,len2=vx*vx+vy*vy||1;
   for(var jj=j1;jj<=j2;jj++)for(var ii=i1;ii<=i2;ii++){
    var px=x0+ii*g,py=y0+jj*g;
    var t=clamp(((px-a.x)*vx+(py-a.y)*vy)/len2,0,1);
    var dd=Math.hypot(px-(a.x+vx*t),py-(a.y+vy*t));
    var pen=dd<g*0.62?9:dd<g*1.55?1.4:0;
    if(pen>wirePen[jj*nx+ii])wirePen[jj*nx+ii]=pen;
   }
  }
 }
 function route(item){
  var rawA=desRawPx(day,item.a,W,H),rawB=desRawPx(day,item.b,W,H);
  function battBottom(end){
   if(!end.term)return false;
   var k=end.term.split(":")[0];
   return DES_CFG[day].parts[k].kind==="battery"
    &&+end.term.split(":")[1]===1;
  }
  var attempts=[[null,null]];
  if(battBottom(item.b))attempts.push([null,rawA.x>=rawB.x?-1:1]);
  if(battBottom(item.a))attempts.push([rawB.x>=rawA.x?-1:1,null]);
  if(battBottom(item.a)&&battBottom(item.b))
   attempts.push([rawB.x>=rawA.x?-1:1,rawA.x>=rawB.x?-1:1]);
  var ea=null,eb=null,cells=null;
  for(var ai=0;ai<attempts.length&&!cells;ai++){
   ea=desEndResolve(day,item.a,W,H,rawB,boxes,attempts[ai][0]);
   eb=desEndResolve(day,item.b,W,H,rawA,boxes,attempts[ai][1]);
   cells=astar(snap(ea.stub),snap(eb.stub),dirIdx(ea.dir),[ea.px,eb.px]);
  }
  var pts;
  if(!cells){
   var midY=(ea.stub.y+eb.stub.y)/2;
   pts=[ea.px,ea.stub,{x:ea.stub.x,y:midY},{x:eb.stub.x,y:midY},eb.stub,eb.px];
  }else{
   pts=[ea.px,ea.stub];
   cells.forEach(function(c,idx){
    var p={x:x0+c.i*g,y:y0+c.j*g};
    if(idx===0){
     if(ea.dir&&ea.dir.y!==0)pts.push({x:ea.stub.x,y:p.y});
     else pts.push({x:p.x,y:ea.stub.y});
    }
    pts.push(p);
   });
   var last=pts[pts.length-1];
   if(eb.dir&&eb.dir.y!==0)pts.push({x:eb.stub.x,y:last.y});
   else pts.push({x:last.x,y:eb.stub.y});
   pts.push(eb.stub,eb.px);
  }
  pts=desSimplifyPts(pts);
  return{points:pts,d:desRoundedPath(pts)};
 }
 var routes=items.map(function(it){
  var r=route(it);markWire(r.points);return r;
 });
 return{routes:routes,boxes:boxes};
}
/* 拆線珠停在電線中段：沿線找離中點近、又不壓零件／標籤／
   端點／其他拆線珠的位置，點它（或點電線本身）拆掉這條線。 */
function desMidPoint(pts,boxes,placed,terms){
 var total=0,i;
 for(i=0;i<pts.length-1;i++)
  total+=Math.hypot(pts[i+1].x-pts[i].x,pts[i+1].y-pts[i].y);
 function at(d){
  var acc=0;
  for(var i2=0;i2<pts.length-1;i2++){
   var a=pts[i2],b=pts[i2+1],len=Math.hypot(b.x-a.x,b.y-a.y);
   if(acc+len>=d){
    var t=len?(d-acc)/len:0;
    return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
   }
   acc+=len;
  }
  return pts[pts.length-1];
 }
 var best=at(total/2),bestScore=1e9;
 for(var d=total*0.3;d<=total*0.7;d+=5){
  var p=at(d),score=Math.abs(d-total/2)*0.06;
  for(var bi=0;bi<boxes.length;bi++){
   var bx=boxes[bi];
   if(p.x>bx[0]-2&&p.x<bx[2]+2&&p.y>bx[1]-2&&p.y<bx[3]+2)
    score+=bx[5]==="label"?120:bx[5]==="ui"?70:38;
  }
  for(var ti=0;ti<terms.length;ti++){
   var td=Math.hypot(p.x-terms[ti].x,p.y-terms[ti].y);
   if(td<27)score+=(27-td)*3;
  }
  for(var pi=0;pi<placed.length;pi++){
   var pd=Math.hypot(p.x-placed[pi].x,p.y-placed[pi].y);
   if(pd<32)score+=(32-pd)*2;
  }
  if(score<bestScore){bestScore=score;best=p}
 }
 return best;
}
function refreshDesign(day){
 var cfg=DES_CFG[day],R=designState(day),els=cfg.els;
 if(!els)return;
 var scene=els.scene,sz=desSceneSize(day),W=sz.w,H=sz.h;
 scene.classList.toggle("coverOpen",R.coverOpen);
 scene.classList.toggle("closed",R.closed);
 scene.classList.toggle("readyClose",R.fixed&&R.tested&&!R.closed);
 scene.classList.toggle("smoking",!!R.smoking);
 if(R.parts.sw)R.on=R.parts.sw.on;
 if(R.parts.swA){R.onA=R.parts.swA.on;R.onB=R.parts.swB.on}
 var ev=desEvaluate(day);
 var keys=Object.keys(cfg.parts);
 var anyTray=keys.some(function(k){return R.parts[k].inTray});
 var trayCollapsed=!anyTray&&!cfg._trayOpen&&!cfg._dragPart;
 scene.classList.toggle("trayCollapsed",trayCollapsed);
 els.trayTab.textContent=trayCollapsed?"零件托盤 ▴ 展開":"托盤 ▾ 收起";
 els.trayTab.setAttribute("aria-expanded",trayCollapsed?"false":"true");
 els.trayTab.style.display=R.closed?"none":"block";
 keys.forEach(function(k){
  var pc=cfg.parts[k],st=R.parts[k],pe=els.parts[k];
  pe.el.style.left=st.pos.x+"%";pe.el.style.top=st.pos.y+"%";
  pe.el.classList.toggle("inTray",st.inTray);
  if(pc.kind==="switch")pe.el.classList.toggle("on",st.on);
  pe.hit.style.left=st.pos.x+"%";pe.hit.style.top=st.pos.y+"%";
  var swBoard=pc.kind==="switch"&&!st.inTray;
  pe.hit.classList.toggle("desSwitchHit",swBoard);
  /* 開關點擊區跟板寬一起縮放：接點在中心外 7.8% 板寬處，
     固定 46px 在窄手機只離接點中心 2–5px，會吃掉接點；
     寬 10.5% 板寬（30–64px）讓間距維持約 8px 以上，
     高度補足觸控面積，開關本體仍點得到 */
  pe.hit.style.width=(swBoard?clamp(W*0.105,30,64):st.inTray?(day===20?clamp(W*0.128-2,44,56):63):64)+"px";
  pe.hit.style.height=(swBoard?clamp(W*0.17,48,84):st.inTray?64:76)+"px";
  pe.hit.style.display=R.closed?"none":"block";
  var labelY=Math.min(76.5,st.pos.y+(desHalfH(pc)+0.048)*W/H*100);
  pe.label.style.left=st.pos.x+"%";pe.label.style.top=labelY+"%";
  pe.label.style.display=(!st.inTray&&!R.closed)?"block":"none";
  var slotFrac=pc.kind==="lamp"?0.125:pc.kind==="battery"?(pc.big?0.135:0.076)
   :pc.kind==="fuse"?0.13:0.13;
  pe.slot.style.width=(slotFrac*100)+"%";
  pe.slot.style.aspectRatio=String(slotFrac/(2*desHalfH(pc)));
  pe.slot.style.left=pc.board.x+"%";pe.slot.style.top=pc.board.y+"%";
  pe.slot.style.display=(!R.closed&&(st.inTray||cfg._dragPart===k))?"block":"none";
  pe.slotLabel.style.left=pc.board.x+"%";pe.slotLabel.style.top=pc.board.y+"%";
  pe.slotLabel.style.display=pe.slot.style.display;
  pe.slot.classList.toggle("hot",cfg._dragPart===k);
  if(pe.glow){
   var r=ev.lampRatio[k]||0;
   pe.glow.style.left=st.pos.x+"%";pe.glow.style.top=(st.pos.y-2)+"%";
   pe.glow.style.opacity=R.closed?0:(r<=0?0:Math.min(1,Math.pow(r,0.65)));
   pe.glow.classList.toggle("glaring",r>1.8);
  }
  pe.terms.forEach(function(t,idx){
   var tp=desTermPx(day,k+":"+idx,W,H);
   t.style.left=tp.x+"px";t.style.top=tp.y+"px";
   t.style.display=(st.inTray||R.closed)?"none":"block";
   t.classList.toggle("sel",cfg._selTerm===k+":"+idx);
   t.classList.toggle("candidate",
    !!cfg._selTerm&&cfg._selTerm!==k+":"+idx);
  });
 });
 els.cover.style.left=R.coverPos.x+"%";els.cover.style.top=R.coverPos.y+"%";
 els.coverHit.style.left=R.coverPos.x+"%";els.coverHit.style.top=R.coverPos.y+"%";
 els.coverHit.style.display=R.closed?"none":"block";
 /* 電線：自己接的才畫，電路圖直角排線自動避開零件／標籤／其他線 */
 var s=cDefs("des"+day);
 els.svg.setAttribute("viewBox","0 0 "+W+" "+H);
 var routed=desRouteAll(day,W,H);
 cfg._routes=routed.routes;
 R.wires.forEach(function(w,i){
  var d=routed.routes[i].d;
  if(cfg._selWire===i&&!R.closed)s+='<path class="desWireSel" d="'+d+'"/>';
  s+=cWire(d,w.color,7);
  if(Math.abs(ev.wireI[i]||0)>0.03&&!R.closed)
   s+='<path class="desFlow'+(ev.wireI[i]<0?" rev":"")+'" d="'+d+'"/>';
  if(!R.closed)
   s+='<path class="desWireHit" data-wire="'+i+'" d="'+d+'"/>';
 });
 els.svg.innerHTML=s;
 els.svg.querySelectorAll(".desWireHit").forEach(function(path){
  var wi=+path.getAttribute("data-wire"),dx=0,dy=0;
  path.addEventListener("pointerdown",function(e){dx=e.clientX;dy=e.clientY});
  /* 用 pointerup 判定輕點，不靠 click：手機上點細線最可靠 */
  path.addEventListener("pointerup",function(e){
   if(Math.hypot(e.clientX-dx,e.clientY-dy)>16)return;
   if(cfg._selWire===wi){desRemoveWire(day,wi);return}
   cfg._selWire=wi;cfg._selTerm=null;snd.pop();refreshDesign(day);
   think("嗯，點「拆掉這條線」，或再點一次電線。",{stay:true});
  });
 });
 /* 拆線珠：一條線一顆常駐中段避開標籤，輕點直接拆線；
    選中的線珠子放大，旁邊跳出大拆線鈕 */
 els.beadLayer.innerHTML="";
 els.beadLayer.style.display=R.closed?"none":"block";
 var selBeadPos=null;
 if(!R.closed){
  var termPts=[],placedBeads=[];
  keys.forEach(function(k){
   if(R.parts[k].inTray)return;
   [0,1].forEach(function(idx){termPts.push(desTermPx(day,k+":"+idx,W,H))});
  });
  R.wires.forEach(function(w,i){
   var bp=desMidPoint(routed.routes[i].points,routed.boxes,
    placedBeads,termPts);
   placedBeads.push(bp);
   if(cfg._selWire===i)selBeadPos=bp;
   var bead=desEl("button","desBead"+(cfg._selWire===i?" show":""),els.beadLayer);
   bead.type="button";
   bead.style.left=bp.x+"px";bead.style.top=bp.y+"px";
   bead.style.setProperty("--beadCol",(WIRE_COL[w.color]||WIRE_COL.red).body);
   bead.setAttribute("aria-label","拆線珠，輕點拆掉這條電線");
   bindDesignWireTap(day,bead,i);
  });
 }
 if(selBeadPos&&!R.closed){
  els.removeBtn.classList.add("show");
  els.removeBtn.style.left=clamp(selBeadPos.x,92,Math.max(92,W-92))+"px";
  els.removeBtn.style.top=(selBeadPos.y>110
   ?selBeadPos.y-58:selBeadPos.y+58)+"px";
 }else els.removeBtn.classList.remove("show");
}
function refreshNight17(){refreshDesign(17)}
function refreshStall18(){refreshDesign(18)}
function refreshShop19(){refreshDesign(19)}
function refreshTown20(){refreshDesign(20)}
function closeDesignCover(day){
 var cfg=DES_CFG[day],R=designState(day);
 if(S.transitioning||S.phase!=="bench"+day||R.closed)return;
 ac();
 if(!(R.fixed&&R.tested)){
  think(R.fixed?"嗯，先試燈。":"嗯，還沒設計好。",{stay:true});
  animatePosTo(R.coverPos,{x:12.5,y:9},340,function(){cfg.refresh()},cfg.refresh);
  return;
 }
 R.closed=true;R.coverOpen=false;snd.close();
 animatePosTo(R.coverPos,{x:50,y:42},420,function(){
  cfg.refresh();scheduleTargetCheck();
  setTimeout(cfg.pullBack,750);
 },cfg.refresh);
 scheduleTargetCheck();
}
function stall18Level(i){return desLampLevel(18,i===0?"lampA":"lampB")}
function shop19Level(){return desLampLevel(19,"lampA")}
/* ---- 第十七天：小滿妹妹的夜燈 ---- */
var QUESTIONS17=[
 {id:"who",q:"夜燈給誰用？",
  a:"給妹妹。她已經敢自己睡了，可是星星燈太亮，她睡不著；全暗又不安心。燈罩我帶來了，裡面是空的。",
  clue:"妹妹敢自己睡了，但星星燈太亮睡不著——夜燈要剛剛好；燈罩裡是空的。"},
 {id:"switch",q:"開關放哪裡？",
  a:"床邊。她躺著伸手就按得到，不用下床摸黑。",
  clue:"開關要在床邊，躺著伸手就按得到。"},
 {id:"bright",q:"要多亮？",
  a:"看得到房間就好，像月亮那樣。不要像手電筒那樣刺眼。",
  clue:"夠亮就好，不能刺眼，像月亮那樣。"}
];
function renderAsk17(){renderAskNew(17)}
function pullBackToDeliver17(){
 /* 合上後從工作檯或櫃檯問診階段都能交件；已在交件階段不重複觸發 */
 if((S.phase!=="bench17"&&S.phase!=="ask17")||!R17.closed)return;
 S.phase="deliverReady17";setStep("交件");
 think("做好了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("xiaoman");
   $("#starBtn").classList.add("placed","lit");
   say("hero","設計好了，一顆電池剛剛好，開關在床邊。");
   clearChoices();
   addChoice("把夜燈推回去給小滿",deliver17,{primary:true});
  });
 },650);
}
function fillDiscovery17(){
 $("#discoveryTitle").textContent="剛剛好";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：剛剛好");
 $("#discoverySvg").innerHTML=
  '<rect x="34" y="44" width="42" height="72" rx="8" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3"/>'
  +'<rect x="46" y="34" width="18" height="11" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2.5"/>'
  +'<text x="55" y="132" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">一顆電池</text>'
  +'<path d="M76 60 H150 M76 100 H150" fill="none" stroke="#b83224" stroke-width="7" stroke-linecap="round"/>'
  +'<circle cx="196" cy="80" r="34" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<path d="M184 100 L190 66 L196 84 L202 66 L208 100" fill="none" stroke="#e08a1e" stroke-width="3" stroke-linecap="round"/>'
  +'<text x="196" y="134" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">夠亮不刺眼</text>'
  +'<rect x="258" y="56" width="36" height="48" rx="9" fill="#a8321f" stroke="#6d1a0e" stroke-width="3"/>'
  +'<text x="276" y="132" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">床邊開關</text>';
 $("#discoveryBody").innerHTML="設計不是越亮越好，是<strong>剛剛好</strong>。"
  +"兩顆電池串聯力氣相加，對夜燈太刺眼；一顆就夠。"
  +"先聽需求，再選零件——這就是自己設計。";
 discPic(17);
}
function deliver17(){deliverNew(17)}
/* ---- 第十八天：阿國攤位雙燈 ---- */
var QUESTIONS18=[
 {id:"why",q:"為什麼要兩盞？",
  a:"攤子兩邊都要照到。以前跟人借的舊燈架，兩盞接同一條路，一盞壞了，整攤全黑。",
  clue:"攤子兩邊都要照到；以前借的燈架接同一條路，一盞壞了整攤全黑。"},
 {id:"each",q:"開關怎麼管？",
  a:"各開各的。收攤先關一邊整理，另一邊還要亮著。",
  clue:"各自能開關；收攤先關一邊，另一邊還要亮。"},
 {id:"fail",q:"一盞壞了呢？",
  a:"另一盞不能跟著滅，至少還有一邊能做生意。",
  clue:"一盞壞了，另一盞不能跟著滅。"}
];
function renderAsk18(){renderAskNew(18)}
function pullBackToDeliver18(){
 /* 合上後從工作檯或櫃檯問診階段都能交件；已在交件階段不重複觸發 */
 if((S.phase!=="bench18"&&S.phase!=="ask18")||!R18.closed)return;
 S.phase="deliverReady18";setStep("交件");
 think("做好了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("aguo");
   $("#signBtn").classList.add("placed","lit");
   say("hero","設計好了，兩盞各走各的路，各開各的。");
   clearChoices();
   addChoice("把攤位燈推回去給阿國",deliver18,{primary:true});
  });
 },650);
}
function fillDiscovery18(){
 $("#discoveryTitle").textContent="互不影響";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：互不影響");
 $("#discoverySvg").innerHTML=
  '<path d="M40 40 H280 M40 110 H280 M40 40 V110" fill="none" stroke="#43301f" stroke-width="6" stroke-linecap="round"/>'
  +'<circle cx="130" cy="40" r="26" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<circle cx="130" cy="110" r="26" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<text x="130" y="86" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">左燈</text>'
  +'<text x="220" y="48" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">右燈各一條路</text>'
  +'<text x="160" y="146" text-anchor="middle" font-size="15" font-weight="900" fill="#43301f">一盞壞了，另一盞還亮</text>';
 $("#discoveryBody").innerHTML="兩盞燈<strong>各走各的路</strong>，每盞都拿到完整的電，"
  +"各自有開關。一盞壞了，另一盞還亮——這是並聯用在設計裡的樣子。";
 discPic(18);
}
function deliver18(){deliverNew(18)}
/* ---- 第十九天：老吳招牌加工作燈 ---- */
var QUESTIONS19=[
 {id:"both",q:"兩盞一起用？",
  a:"招牌燈照門口，工作燈照櫃檯補鞋。共用一顆大電池，開關放櫃檯，我一按兩盞都亮。",
  clue:"招牌加工作燈共用大電池；櫃檯一個開關管兩盞。"},
 {id:"smoke",q:"線冒過煙？",
  a:"上次我自己接，兩盞一起開，線熱得冒煙，嚇得我拔掉。這次要保護好。",
  clue:"兩盞一起開線冒過煙——這次要保護線路。"},
 {id:"shop",q:"鞋店晚上也開？",
  a:"孫子週末會來店裡寫功課，亮一點他看得清楚。晚上補鞋，我也不傷眼睛。",
  clue:"孫子來店裡寫功課，晚上也要補鞋，都要看得清楚。"}
];
function renderAsk19(){renderAskNew(19)}
function pullBackToDeliver19(){
 /* 合上後從工作檯或櫃檯問診階段都能交件；已在交件階段不重複觸發 */
 if((S.phase!=="bench19"&&S.phase!=="ask19")||!R19.closed)return;
 S.phase="deliverReady19";setStep("交件");
 think("做好了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("laowu");
   $("#lampBtn").classList.add("placed","lit");
   say("hero","設計好了，櫃檯一按兩盞都亮，保險絲守在入口。");
   clearChoices();
   addChoice("把招牌推回去給老吳",deliver19,{primary:true});
  });
 },650);
}
function fillDiscovery19(){
 $("#discoveryTitle").textContent="先保護，再通電";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：先保護，再通電");
 $("#discoverySvg").innerHTML=
  '<rect x="26" y="48" width="40" height="64" rx="8" fill="#f2cd5e" stroke="#7a5d14" stroke-width="3"/>'
  +'<text x="46" y="132" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">大電池</text>'
  +'<path d="M66 66 H108 M168 66 H220 M66 96 H280" fill="none" stroke="#b83224" stroke-width="7" stroke-linecap="round"/>'
  +'<rect x="108" y="52" width="60" height="28" rx="14" fill="#f6eed8" stroke="#a97c2c" stroke-width="3"/>'
  +'<path d="M116 66 H160" stroke="#8a6420" stroke-width="4" stroke-linecap="round"/>'
  +'<text x="138" y="104" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">保險絲</text>'
  +'<circle cx="248" cy="52" r="24" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<circle cx="248" cy="104" r="24" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<text x="248" y="146" text-anchor="middle" font-size="14" font-weight="900" fill="#43301f">兩盞都亮</text>';
 $("#discoveryBody").innerHTML="大電池推兩盞燈，電流大，<strong>保險絲要守在入口</strong>。"
  +"沒裝就通電，線會發熱冒煙；裝好了，兩盞各走各的路，安心亮。";
 discPic(19);
}
function deliver19(){deliverNew(19)}

/* ---- 第二十天：小鎮慶典，自己設計 ---- */
var QUESTIONS20=[
 {id:"where",q:"燈要掛在哪裡？",
  a:"店門口，以前的老位置。小鎮慶典那晚，整條巷子的人都會經過。",
  clue:"慶典燈掛店門口，整條巷子的人都看得到。"},
 {id:"how",q:"要做成什麼樣？",
  a:"不用照我們以前的樣子。幾盞、怎麼開關，你自己決定。",
  clue:"沒有範本：幾盞燈、怎麼開關，自己決定。"},
 {id:"care",q:"最重要的是什麼？",
  a:"亮、安全、好開關，你爺爺每年都唸這三樣。做到多少，小鎮就給你幾顆星。",
  clue:"亮、安全、好開關——慶典燈評分五項給星。"}
];
function renderAsk20(){renderAskNew(20)}
function pullBackToDeliver20(){
 if((S.phase!=="bench20"&&S.phase!=="ask20")||!R20.closed)return;
 S.phase="deliverReady20";setStep("交件");
 think("做好了。",{stay:true});
 setTimeout(function(){
  transitionToDialogue(function(){
   assertGuestAtCounter("guest");
   $("#shopSignBtn").classList.add("placed","lit");
   var sc=townScore20();
   say("hero","設計好了。這是我自己的設計，慶典燈評分 "+sc.stars+" / 5。");
   clearChoices();
   addChoice("把慶典燈推回去給鈴伯看",deliver20,{primary:true});
  });
 },650);
}
function fillDiscovery20(){
 var sc=townScore20();
 $("#discoveryTitle").textContent="換你設計了";
 $("#discoveryOverlay").setAttribute("aria-label","發現卡：換你設計了");
 $("#discoverySvg").innerHTML=
  '<path d="M46 42 H274 M46 104 H274 M46 42 V104" fill="none" stroke="#43301f" stroke-width="6" stroke-linecap="round"/>'
  +'<circle cx="140" cy="42" r="25" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<circle cx="140" cy="104" r="25" fill="#ffe98a" stroke="#e08a1e" stroke-width="3.5"/>'
  +'<text x="160" y="146" text-anchor="middle" font-size="16" font-weight="900" fill="#43301f">慶典燈評分 '+sc.stars+" / 5</text>";
 $("#discoveryBody").innerHTML="<strong>慶典燈評分 "+sc.stars+" / 5。</strong>修是找毛病，設計是先想好。這盞燈從零件到接線，"
  +"都是<strong>你自己的決定</strong>——通路、並聯、保險絲、開關，全用上了。"
  +"星星是小鎮給的，設計卡存下來，分享給朋友看。";
 discPic(20);
}
function deliver20(){deliverNew(20)}
var QUESTIONS_NEW={5:QUESTIONS5,6:QUESTIONS6,7:QUESTIONS7,8:QUESTIONS8,9:QUESTIONS9,10:QUESTIONS10,11:QUESTIONS11,12:QUESTIONS12,13:QUESTIONS13,14:QUESTIONS14,15:QUESTIONS15,16:QUESTIONS16,17:QUESTIONS17,18:QUESTIONS18,19:QUESTIONS19,20:QUESTIONS20};
var DAY_NEW={
 5:{who:"xiaoman",item:"#torchBtn",itemCls:"placed dim",askKey:"asked5",
    morning:"第五天早上。小滿露營，應該回來了吧？搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著東西，從左邊快步走進店裡。",
    pauseLine:"我回來了！露營好好玩，可是手電筒變暗了……",
    askLine:"你看，我貼了貼紙。可是它變暗了，我換了一顆新電池也一樣。",
    benchLabel:"拿起手電筒檢查",deliverChoice:"把手電筒推回去給小滿",
    thanks:"亮了！跟露營那晚一樣亮。妹妹說她不怕黑了，我……我也不怕了。謝謝你！",
    farewell:"那我回家了。記住了：電池要兩顆一起換，新舊不要混用！",
    doorLine:"風鈴輕輕響——小滿抱著亮亮的手電筒，走出店門。",
    jumpMs:2400,pauseMs:1250,doorMs:2400,outMs:2200,walkDur:"1.6s",jumpDur:"1.28s"},
 6:{who:"laowu",item:"#houseBtn",itemCls:"placed",askKey:"asked6",
    morning:"第六天早上。爺爺說過：有人捨不得丟的，都算玩具。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著東西，從右邊慢慢走進店裡。",
    pauseLine:"嗯……是我。帶了個東西來，你看看。",
    askLine:"我做給孫子的玩具屋。裡面兩間小房間，燈一按就一起亮、一起滅，我想讓它們各開各的。",
    benchLabel:"拿起玩具屋檢查",deliverChoice:"把玩具屋推回去給老吳",
    thanks:"……亮了，各開各的。這接法，我補了一輩子鞋，沒想過。電路這事，你比我懂。",
    farewell:"那我回去了。孫子週末來，我教他……不，我陪他玩就好。",
    doorLine:"風鈴輕輕響——老吳抱著玩具屋，慢慢走出店門。",
    jumpMs:2800,pauseMs:1400,doorMs:2700,outMs:2400,walkDur:"1.7s",jumpDur:"1.45s"},
 7:{who:"aguo",item:"#signBtn",itemCls:"placed",askKey:"asked7",
    morning:"第七天早上。一個禮拜了，比我想的還快。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著招牌，從左邊搖搖擺擺走進店裡。",
    pauseLine:"早啊！我是夜市的阿國，這招牌昨天跳電了。",
    askLine:"我加了兩串燈，昨晚一開就跳，線還熱熱的。拜託你看看。",
    benchLabel:"拿起招牌檢查",deliverChoice:"把招牌推回去給阿國",
    thanks:"亮了！四串都亮，線也不熱了。今晚生意一定好，來夜市我請你吃蚵仔煎！",
    farewell:"這招牌的線，當年是你爺爺接的，今天換你了。記得來夜市找我！",
    doorLine:"風鈴輕輕響——阿國抱著招牌，搖搖擺擺走出店門。",
    jumpMs:2600,pauseMs:1350,doorMs:2500,outMs:2300,walkDur:"1.55s",jumpDur:"1.4s"},
 8:{who:"granny",item:"#radioBtn",itemCls:"placed",askKey:"asked8",
    morning:"第八天早上。還有十三天，過完就好……吧。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著收音機，從右邊慢慢走進店裡。",
    pauseLine:"是我，又來了。這次它聲音斷斷續續的。",
    askLine:"聽一聽就沒聲，拍一下又好。電池我照你教的裝了，還是這樣。",
    benchLabel:"拿起收音機檢查",deliverChoice:"把收音機推回去給陳奶奶",
    thanks:"聲音穩了，不用拍了。別放在心上，東西老了，再修一次就好。謝謝你啊。",
    farewell:"那我回去了。收音機搬去廚房，邊煮粥邊聽。孫女晚上還要跟我視訊呢。",
    doorLine:"風鈴輕輕響——陳奶奶抱著收音機，慢慢走出店門。",
    jumpMs:2800,pauseMs:1400,doorMs:2700,outMs:2400,walkDur:"1.8s",jumpDur:"1.5s"},
 9:{who:"azhe",item:"#carBtn",itemCls:"placed brother",askKey:"asked9",
    morning:"第九天早上。奶奶的收音機，今天應該好好響著吧。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著玩具車，從左邊快步走進店裡。",
    pauseLine:"是我。我跟哥哥說實話了，他沒生氣。……這次帶他的車來。",
    askLine:"哥哥的車燈不亮。馬達還會跑，只有燈不亮。下次比賽，我要公平。",
    benchLabel:"拿起玩具車檢查",deliverChoice:"把玩具車推回去給阿哲",
    thanks:"亮了！這樣下次比賽就公平了。輸了……輸了也沒關係，我再練。",
    farewell:"那我回去了。先跟哥哥說，他的車修好了。",
    doorLine:"風鈴輕輕響——阿哲抱著哥哥的車，快步走出店門。",
    jumpMs:2400,pauseMs:1250,doorMs:2400,outMs:2200,walkDur:"1.45s",jumpDur:"1.35s"},
 10:{who:"guest",item:"#musicboxBtn",itemCls:"placed",askKey:"asked10",
    morning:"第十天早上。剛好一半。風鈴的聲音，今天特別清楚。搖一下，開店。",
    enterLine:"鈴響了——有人抱著木盒，從右邊慢慢走進店裡。",
    pauseLine:"……打擾了。這間店，還是老樣子。你爺爺，在嗎？",
    askLine:"……不在了啊。我來晚了。這音樂盒是很多年前在這裡做的，沒聲音了。",
    benchLabel:"拿起音樂盒檢查",deliverChoice:"把音樂盒推回去給客人",
    thanks:"……是這個聲音。跟很多年前一樣。謝謝你，孩子。",
    farewell:"那我回去了。……門口那串風鈴，還掛著啊。",
    doorLine:"客人抱著音樂盒，在風鈴底下站了好久，才慢慢走出店門。",
    jumpMs:3000,pauseMs:1600,doorMs:2800,outMs:2600,walkDur:"1.9s",jumpDur:"1.6s"},
 11:{who:"xiaoman",item:"#starBtn",itemCls:"placed",askKey:"asked11",
    morning:"第十一天早上。昨天那位客人，看了風鈴好久。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著星星燈，從左邊快步走進店裡。",
    pauseLine:"我回來了！這次不是壞掉，是想做一盞燈送妹妹。",
    askLine:"星星燈我做了一半。門口和床邊都要能開關，兩條線我不知道接去哪。",
    benchLabel:"拿起星星燈檢查",deliverChoice:"把星星燈推回去給小滿",
    thanks:"亮了！門口開、床邊關，妹妹一定喜歡。以前都是你幫我，這次換我幫她。",
    farewell:"那我回家了。今晚就把星星燈掛在妹妹床邊！",
    doorLine:"風鈴輕輕響——小滿抱著星星燈，走出店門。",
    jumpMs:2400,pauseMs:1250,doorMs:2400,outMs:2200,walkDur:"1.6s",jumpDur:"1.28s"},
 12:{who:"aguo",item:"#signBtn",itemCls:"placed",askKey:"asked12",
    morning:"第十二天早上。爺爺，原來大家都記得你。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著彈珠台，從左邊搖搖擺擺走進店裡。",
    pauseLine:"早啊！新攤今晚開張，這台彈珠台的燈，我自己設計的。",
    askLine:"六串燈我全插在同一排，保險絲還沒裝。你幫我看看設計得對不對。",
    benchLabel:"拿起彈珠台檢查",deliverChoice:"把彈珠台推回去給阿國",
    thanks:"亮了！三串一路、三串二路，線也不熱。今晚新攤開張，來喝甜湯，我請客！",
    farewell:"那我先回去擺好它。兩攤一起亮，夜市最亮就是我！",
    doorLine:"風鈴輕輕響——阿國抱著彈珠台，搖搖擺擺走出店門。",
    jumpMs:2600,pauseMs:1350,doorMs:2500,outMs:2300,walkDur:"1.55s",jumpDur:"1.4s"},
 13:{who:"guest",item:"#shopSignBtn",itemCls:"placed",askKey:"asked13",
    morning:"第十三天早上。門口有兩根舊釘子，不知道以前掛什麼。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著店招牌，從右邊慢慢走進店裡。",
    pauseLine:"……孩子，我又來了。上次，我話沒說完。",
    askLine:"我是鈴伯，和你爺爺一起開店的人。這塊招牌是我當年帶走的，它不亮了。",
    benchLabel:"拿起店招牌檢查",deliverChoice:"把招牌推回去給鈴伯看",
    thanks:"亮了，跟開店那年一樣亮。……老朋友，招牌還你了。孩子，我扶著，你來掛。",
    farewell:"那我回去了。你修東西的樣子，跟他好像。",
    doorLine:"風鈴輕輕響——我和鈴伯把招牌掛回舊釘子上，他慢慢走遠了。",
    jumpMs:3000,pauseMs:1600,doorMs:2800,outMs:2600,walkDur:"1.9s",jumpDur:"1.6s"},
 14:{who:"azhe",item:"#carBtn",itemCls:"placed",askKey:"asked14",
    morning:"第十四天早上。招牌掛回去了，從巷口就看得見。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著玩具車，從左邊快步走進店裡。",
    pauseLine:"是我！這次我的車變超快了，可是……",
    askLine:"我的車跑超快！可是電池一下就沒電，跑兩圈就停了。拜託你看看。",
    benchLabel:"拿起玩具車檢查",deliverChoice:"把玩具車推回去給阿哲",
    thanks:"跑完整場沒問題了！下禮拜跟哥哥比賽，這次我要跑到最後。謝謝你！",
    farewell:"那我回去練車了。跑得快也要跑得久，我記住了！",
    doorLine:"風鈴輕輕響——阿哲抱著玩具車，快步走出店門。",
    jumpMs:2400,pauseMs:1250,doorMs:2400,outMs:2200,walkDur:"1.45s",jumpDur:"1.35s"},
 15:{who:"granny",item:"#radioBtn",itemCls:"placed",askKey:"asked15",
    morning:"第十五天早上。今天醒得比鬧鐘還早。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著收音機，從右邊慢慢走進店裡。",
    pauseLine:"是我，又來了。這次它聲音變小了。",
    askLine:"收音機聲音變小了，轉到最大還是小小聲。電池換新的也一樣。",
    benchLabel:"拿起收音機檢查",deliverChoice:"把收音機推回去給陳奶奶",
    thanks:"大聲了！跟以前一樣。回去放廚房邊一點，離鍋子遠一點。謝謝你啊。",
    farewell:"那我回去了。回去再煮粥，邊煮邊聽晨間節目，剛剛好。",
    doorLine:"風鈴輕輕響——陳奶奶抱著收音機，慢慢走出店門。",
    jumpMs:2800,pauseMs:1400,doorMs:2700,outMs:2400,walkDur:"1.8s",jumpDur:"1.5s"},
 16:{who:"laowu",item:"#signBtn",itemCls:"placed",askKey:"asked16",
    morning:"第十六天早上。不用翻筆記，我也知道要先看哪裡了。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著旋轉木馬，從右邊慢慢走進店裡。",
    pauseLine:"嗯……是我。帶了做給孫子的東西，你看看。",
    askLine:"這旋轉木馬，燈一邊亮一邊暗。好幾年前我自己接的，兩串接成一條，省了一條線。",
    benchLabel:"拿起旋轉木馬檢查",deliverChoice:"把旋轉木馬推回去給老吳",
    thanks:"兩邊一樣亮了。原來串在一起會互相分……這次我記住了。謝謝你。",
    farewell:"那我回去擺進櫥窗。兩邊一樣亮，看了心裡就舒服。",
    doorLine:"風鈴輕輕響——老吳抱著旋轉木馬，慢慢走出店門。",
    jumpMs:2800,pauseMs:1400,doorMs:2700,outMs:2400,walkDur:"1.7s",jumpDur:"1.45s"},
 17:{who:"xiaoman",item:"#starBtn",itemCls:"placed",askKey:"asked17",
    morning:"第十七天早上。剩下四天。以前覺得好久，現在覺得好快。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著星星燈罩，從左邊快步走進店裡。",
    pauseLine:"是我！這次不是壞掉，是想請你做一個新的。",
    askLine:"妹妹房間要一盞夜燈，星星燈太亮她睡不著。燈罩我帶來了，裡面是空的，電路要從零設計。",
    benchLabel:"拿起燈罩，開始設計",deliverChoice:"把夜燈推回去給小滿",
    thanks:"亮了，像月亮一樣，不刺眼！妹妹伸手就按得到。原來你不只會修，還會設計！",
    farewell:"那我回家裝在妹妹床邊。……慶典以後，我還可以來找你嗎？",
    doorLine:"風鈴輕輕響——小滿抱著亮亮的夜燈，快步走出店門。",
    jumpMs:2400,pauseMs:1250,doorMs:2400,outMs:2200,walkDur:"1.6s",jumpDur:"1.28s"},
 18:{who:"aguo",item:"#signBtn",itemCls:"placed",askKey:"asked18",
    morning:"第十八天早上。門縫塞了一張紙條：「慶典以後還開嗎？」搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著攤位燈架，從左邊走進店裡。",
    pauseLine:"是我。這次攤位要加燈，想請你設計。",
    askLine:"攤位要兩盞燈，一盞壞了另一盞不能跟著滅，各自能開關。燈架帶來了，線還沒接。",
    benchLabel:"拿起燈架，開始設計",deliverChoice:"把攤位燈推回去給阿國",
    thanks:"兩盞各開各的！一盞壞了另一盞還亮，今晚開攤安心了。謝謝你！",
    farewell:"那我回夜市裝燈。慶典以後也要開店喔，我的招牌都靠你了！",
    doorLine:"風鈴輕輕響——阿國抱著攤位燈，走出店門。",
    jumpMs:2600,pauseMs:1350,doorMs:2500,outMs:2300,walkDur:"1.55s",jumpDur:"1.4s"},
 19:{who:"laowu",item:"#lampBtn",itemCls:"placed",askKey:"asked19",
    morning:"第十九天早上。慶典以後，店還開嗎？……我還沒想好。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著招牌和工作燈，從右邊慢慢走進店裡。",
    pauseLine:"嗯……是我。這次想請你設計，不是修理。",
    askLine:"鞋店門口招牌燈，加店內工作燈，共用一顆大電池，開關在櫃檯。線要保護好，上次冒過煙。",
    benchLabel:"拿起工作燈，開始設計",deliverChoice:"把招牌和工作燈推回去給老吳",
    thanks:"櫃檯一按，兩盞都亮，線也不熱了。設計這事，你真的學會了。謝謝你。",
    farewell:"那我回去了。慶典以後……你還在吧？說好的鞋底，我還沒幫你補呢。",
    doorLine:"風鈴輕輕響——老吳抱著招牌和工作燈，慢慢走出店門。",
    jumpMs:2800,pauseMs:1400,doorMs:2700,outMs:2400,walkDur:"1.7s",jumpDur:"1.45s"},
 20:{who:"guest",item:"#shopSignBtn",itemCls:"placed",askKey:"asked20",
    morning:"第二十天早上。答應爺爺的最後一天。搖風鈴，開店。",
    enterLine:"鈴響了——有人抱著空燈架，從右邊慢慢走進店裡。",
    pauseLine:"……孩子，我來了。明天就是小鎮慶典。",
    askLine:"以前慶典，店門口的燈是我和你爺爺一起掛的。今年，你願意自己設計一盞嗎？",
    benchLabel:"拿起燈架，開始設計",deliverChoice:"把慶典燈推回去給鈴伯看",
    thanks:"亮了……這盞燈，不是你爺爺的，也不是我的。是你的。",
    farewell:"來，我們一起掛上去。以前你爺爺扶的那一邊，今年換你扶。",
    doorLine:"風鈴輕輕響——我和鈴伯，一起把慶典燈掛上了店門口。",
    jumpMs:3000,pauseMs:1600,doorMs:2800,outMs:2600,walkDur:"1.9s",jumpDur:"1.6s"}
};
function renderAskNew(day){
 var cfg=DAY_NEW[day],asked=S[cfg.askKey];
 clearChoices();
 QUESTIONS_NEW[day].forEach(function(it){
  addChoice((asked[it.id]?"✓ ":"")+it.q,function(){
   asked[it.id]=true;addClue(it.clue);
   say(cfg.who,it.a);renderAskNew(day);
  },{disabled:!!asked[it.id],done:!!asked[it.id]});
 });
 var n=Object.keys(asked).length;
 var started=day===5?(R5.triedSwitch||R5.capOpen):day===6?(R6.triedA||R6.coverOpen):
  day===7?(R7.triedSwitch||R7.coverOpen):day===8?(R8.triedKnob||R8.coverOpen):
  day===9?(R9.triedSwitch||R9.coverOpen):day===10?(R10.triedSwitch||R10.coverOpen):
  day===11?(R11.triedA||R11.triedB||R11.coverOpen):
  day===12?(R12.triedSwitch||R12.coverOpen):
  day===13?(R13.triedSwitch||R13.coverOpen):
  day===14?(R14.triedSwitch||R14.coverOpen):
  day===15?(R15.triedKnob||R15.coverOpen):day===16?(R16.triedSwitch||R16.coverOpen):
  designState(day).diagOk;
 var designDone=day>=17&&designState(day).closed;
 addChoice(n<2?"先問兩個問題（"+n+"/2）"
  :(designDone?"把成品交給客人":started?"回到工作檯繼續":cfg.benchLabel),
  function(){if(n>=2)enterBench()},{primary:true,disabled:n<2});
}
function startDayNew(day){
 if(S.transitioning)return;
 if(previewStop(day))return;
 setClosing(false);
 S.day=day;S.phase="chime"+day;S[DAY_NEW[day].askKey]={};S.clues=[];
 if(day===5)R5={triedSwitch:false,shook:false,capOpen:false,diagOk:false,
  battState:"oldIn",battFlipped:false,battPos:{x:24.3,y:51.8},lit:"off",closed:false};
 if(day===6)R6={triedA:false,coverOpen:false,diagOk:false,plugMoved:false,switchBIn:false,
  fixed:false,onA:false,onB:false,testA:false,testB:false,closed:false,
  plugPos:{x:PLUG6_HOME.x,y:PLUG6_HOME.y},switchBPos:{x:SWITCH_B6_PAD.x,y:SWITCH_B6_PAD.y}};
 if(day===7)R7={triedSwitch:false,coverOpen:false,diagOk:false,plugCMoved:false,plugDMoved:false,
  fuseIn:false,fixed:false,tested:false,lit:false,closed:false,
  plugCPos:{x:PLUG7.cHome.x,y:PLUG7.cHome.y},plugDPos:{x:PLUG7.dHome.x,y:PLUG7.dHome.y},
  fusePos:{x:FUSE7_PAD.x,y:FUSE7_PAD.y}};
 if(day===8)R8={triedKnob:false,tapped:false,coverOpen:false,diagOk:false,revealed:false,
  cut:false,joined:false,fixed:false,tested:false,playing:false,closed:false,wiggle:0,
  wirePos:{x:BREAK8.x,y:BREAK8.y},scissorsPos:{x:SCISSORS8_PAD.x,y:SCISSORS8_PAD.y},
  tapePos:{x:TAPE8_PAD.x,y:TAPE8_PAD.y}};
 if(day===9)R9={triedSwitch:false,coverOpen:false,diagOk:false,bulbOut:false,bulbIn:false,
  fixed:false,tested:false,lit:false,closed:false,
  burntPos:{x:SOCKET9.x,y:SOCKET9.y},sparePos:{x:SPARE9_PAD.x,y:SPARE9_PAD.y}};
 if(day===10)R10={triedSwitch:false,coverOpen:false,diagOk:false,battOut:false,battIn:false,
  wireOn:false,tight:false,fixed:false,tested:false,playing:false,closed:false,
  oldBattPos:{x:BAY10.x,y:BAY10.y},newBattPos:{x:NEW10_PAD.x,y:NEW10_PAD.y},
  ringPos:{x:RING10_HOME.x,y:RING10_HOME.y},screwPos:{x:SCREW10_PAD.x,y:SCREW10_PAD.y}};
 if(day===11)R11={triedA:false,triedB:false,coverOpen:false,diagOk:false,lugA:false,lugB:false,
  fixed:false,onA:false,onB:false,testA:false,testB:false,closed:false,
  lugAPos:{x:LUG11.aHome.x,y:LUG11.aHome.y},lugBPos:{x:LUG11.bHome.x,y:LUG11.bHome.y}};
 if(day===12)R12={triedSwitch:false,coverOpen:false,diagOk:false,fuseIn:false,fuseBurnt:false,
  fixed:false,tested:false,lit:false,closed:false,fusePos:{x:FUSE12_PAD.x,y:FUSE12_PAD.y},
  plugs:PLUG12_A.map(function(p,i){return{circuit:"A",slot:i,pos:{x:p.x,y:p.y}}})};
 if(day===13)R13={triedSwitch:false,coverOpen:false,diagOk:false,fuseIn:false,
  bulbOut:false,bulbIn:false,wireOn:false,fixed:false,tested:false,lit:false,closed:false,
  burntPos:{x:SOCKET13.x,y:SOCKET13.y},sparePos:{x:SPARE13_PAD.x,y:SPARE13_PAD.y},
  ringPos:{x:RING13_HOME.x,y:RING13_HOME.y},fusePos:{x:FUSE13_PAD.x,y:FUSE13_PAD.y}};
 if(day===14)R14={triedSwitch:false,coverOpen:false,diagOk:false,motorOut:false,
  battState:"small",fixed:false,tested:false,running:false,closed:false,
  motorPos:{x:MOTOR14_MOUNT.x,y:MOTOR14_MOUNT.y},
  smallPos:{x:BAY14.x,y:BAY14.y},bigPos:{x:BIG14_PAD.x,y:BIG14_PAD.y}};
 if(day===15)R15={triedKnob:false,tapped:false,coverOpen:false,diagOk:false,
  cleaned:false,tight:false,fixed:false,tested:false,playing:false,closed:false,
  clothPos:{x:CLOTH15_PAD.x,y:CLOTH15_PAD.y},screwPos:{x:SCREW15_PAD.x,y:SCREW15_PAD.y}};
 if(day===16)R16={triedSwitch:false,coverOpen:false,diagOk:false,fixed:false,
  tested:false,lit:false,closed:false,
  plugs:SERIES16.map(function(p){return{mode:"series",pos:{x:p.x,y:p.y}}})};
 if(day===17)R17=freshDesign(17);
 if(day===18)R18=freshDesign(18);
 if(day===19)R19=freshDesign(19);
 if(day===20)R20=freshDesign(20);
 NAMES.guest=(day===13||day===20)?"鈴伯":"客人";
 setCounterProp(day);$("#dayTag").textContent=DAY_LABEL[day]+" · 修復小店";setStep("開店");
 frame.classList.remove("evening","night");
 var sign=$("#shopSign");sign.textContent="準備中";sign.classList.remove("open","closed");
 ["xiaoman","granny","azhe","laowu","aguo","guest"].forEach(function(who){
  var wrap=$("#"+who+"Wrap");wrap.className="charWrap";guestT[who]=0;
  var img=$("#"+who+"SpriteImg");img.src=assetUrl("assets/"+who+"-walk-16f-v1.webp");
  spriteScale(who,"walk");
  $("#"+who+"Sprite").classList.remove("play","once");
  $("#"+who+"Sprite").style.opacity="";
  $("#"+who+"Mount").style.opacity="";
  mood(A[who],"worry");
 });
 applyGuestTransforms();
 ["#torchBtn","#radioBtn","#carBtn","#lampBtn","#houseBtn","#signBtn","#musicboxBtn","#starBtn","#shopSignBtn"].forEach(function(sel){
  $(sel).classList.remove("placed","lit","playing","dim","brother");
  $(sel).style.opacity="";$(sel).style.transition="";
 });
 if(day===5)$("#torchBtn img").src=assetUrl(__I[77]);
 refreshNewBench(day);
 snd.chime();
 say("hero",DAY_NEW[day].morning);
 clearChoices();
}
function startDay5(){if(S.day===4)startDayNew(5)}
function startDay6(){if(S.day===5)startDayNew(6)}
function startDay7(){if(S.day===6)startDayNew(7)}
function startDay8(){if(S.day===7)startDayNew(8)}
function startDay9(){if(S.day===8)startDayNew(9)}
function startDay10(){if(S.day===9)startDayNew(10)}
function startDay11(){if(S.day===10)startDayNew(11)}
function startDay12(){if(S.day===11)startDayNew(12)}
function startDay13(){if(S.day===12)startDayNew(13)}
function startDay14(){if(S.day===13)startDayNew(14)}
function startDay15(){if(S.day===14)startDayNew(15)}
function startDay16(){if(S.day===15)startDayNew(16)}
function startDay17(){if(S.day===16)startDayNew(17)}
function startDay18(){if(S.day===17)startDayNew(18)}
function startDay19(){if(S.day===18)startDayNew(19)}
function startDay20(){if(S.day===19)startDayNew(20)}
function enterGuestNew(day){
 var cfg=DAY_NEW[day],who=cfg.who;
 S.phase="entering"+day;snd.bell();setStep("接待");
 say("hero",cfg.enterLine);
 var sprite=$("#"+who+"Sprite"),mount=$("#"+who+"Mount");
 mood(A[who],"worry");
 spriteIn(sprite,mount);
 animateGuest(who,.5,2600,function(){
  spriteOut(sprite,mount);
  mood(A[who],"wait");
  A[who].gazeTX=who==="laowu"?-0.9:0.9;A[who].gazeTY=-0.05;
  A[who].gazeAt=performance.now()+1100;
  say(who,cfg.pauseLine);
  setTimeout(function(){
   A[who].gazeTX=0.3;A[who].gazeAt=performance.now()+800;
   mood(A[who],"worry");
   spriteIn(sprite,mount);
   animateGuest(who,1,2400,function(){
    spriteOut(sprite,mount);
    mood(A[who],"worry");
    setTimeout(function(){
     cfg.itemCls.split(" ").forEach(function(c){$(cfg.item).classList.add(c)});
     snd.pop();
     S.phase="ask"+day;
     say(who,cfg.askLine);
     renderAskNew(day);
    },650);
   });
  },1500);
 });
}
function xiaomanEnter5(){enterGuestNew(5)}
function laowuEnter6(){enterGuestNew(6)}
function aguoEnter(){enterGuestNew(7)}
function grannyEnter8(){enterGuestNew(8)}
function azheEnter9(){enterGuestNew(9)}
function guestEnter(){enterGuestNew(10)}
function xiaomanEnter11(){enterGuestNew(11)}
function aguoEnter12(){enterGuestNew(12)}
function masterEnter(){enterGuestNew(13)}
function azheEnter14(){enterGuestNew(14)}
function grannyEnter15(){enterGuestNew(15)}
function laowuEnter16(){enterGuestNew(16)}
function xiaomanEnter17(){enterGuestNew(17)}
function aguoEnter18(){enterGuestNew(18)}
function laowuEnter19(){enterGuestNew(19)}
function masterEnter20(){enterGuestNew(20)}
function deliverNew(day){
 var cfg=DAY_NEW[day],who=cfg.who;
 if(S["done"+day])return;
 assertGuestAtCounter(who);
 S["done"+day]=true;if(day===20&&!PREVIEW)SHOP.stars20=Math.max(SHOP.stars20||0,townScore20().stars);S.phase="leaving"+day;setStep("交件");snd.good();
 var item=$(cfg.item);
 item.classList.add("placed","lit","playing");item.classList.remove("dim");
 mood(A[who],"happy");
 var sprite=$("#"+who+"Sprite"),img=$("#"+who+"SpriteImg");
 img.src=assetUrl("assets/"+who+"-jump-16f-v1.webp");spriteScale(who,"jump");
 sprite.style.setProperty("--dur",cfg.jumpDur);
 sprite.classList.add("once");
 spriteIn(sprite,$("#"+who+"Mount"));
 say(who,cfg.thanks);
 clearChoices();
 guestLeaves({who:who,wrap:$("#"+who+"Wrap"),sprite:sprite,img:img,
  mount:$("#"+who+"Mount"),item:day===13?null:item,walkSrc:assetUrl("assets/"+who+"-walk-16f-v1.webp"),
  walkDur:cfg.walkDur,jumpMs:cfg.jumpMs,pauseMs:cfg.pauseMs,doorMs:cfg.doorMs,
  outMs:cfg.outMs,farewell:cfg.farewell,doorLine:cfg.doorLine,
  onGone:function(){closeShopEvening(day)}});
}
function offerSleep5(){
 S.phase="sleepReady5";setStep("收工");setClosing(true);
 say("hero","結算好了。小滿說，她不怕黑了。真好。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay6,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep6(){
 S.phase="sleepReady6";setStep("收工");setClosing(true);
 say("hero","結算好了。孫子的玩具屋，老吳比孫子還緊張。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay7,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep7(){
 S.phase="sleepReady7";setStep("收工");setClosing(true);
 say("hero","結算好了。原來這塊招牌，爺爺也接過。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay8,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep8(){
 S.phase="sleepReady8";setStep("收工");setClosing(true);
 say("hero","結算好了。我不想讓奶奶聽不到。……是真的不想。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay9,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep9(){
 S.phase="sleepReady9";setStep("收工");setClosing(true);
 say("hero","結算好了。阿哲跟哥哥說實話了，真勇敢。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay10,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep10(){
 S.phase="sleepReady10";setStep("收工");setClosing(true);
 say("hero","結算好了。那個人認識爺爺。我還有好多事想問他。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay11,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep11(){
 S.phase="sleepReady11";setStep("收工");setClosing(true);
 say("hero","結算好了。以前我幫小滿，現在換她幫妹妹。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay12,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep12(){
 S.phase="sleepReady12";setStep("收工");setClosing(true);
 say("hero","結算好了。原來爺爺修的，不只是燈。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay13,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep13(){
 S.phase="sleepReady13";setStep("收工");setClosing(true);
 say("hero","結算好了。招牌回家了。爺爺，你看見了嗎？");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay14,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep14(){
 S.phase="sleepReady14";setStep("收工");setClosing(true);
 say("hero","結算好了。想跑快，還是跑完？我想好好跑完。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay15,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep15(){
 S.phase="sleepReady15";setStep("收工");setClosing(true);
 say("hero","結算好了。再修一次也沒關係，我現在知道了。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay16,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep16(){
 S.phase="sleepReady16";setStep("收工");setClosing(true);
 say("hero","結算好了。今天的藍字，我寫得比爺爺還多。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay17,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep17(){
 S.phase="sleepReady17";setStep("收工");setClosing(true);
 say("hero","結算好了。我做了一盞，以前沒有人做過的燈。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay18,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerSleep18(){
 S.phase="sleepReady18";setStep("收工");setClosing(true);
 say("hero","結算好了。慶典以後開不開店？我答不出來。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay19,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
function offerEnd19(){
 S.phase="sleepReady19";setStep("收工");setClosing(true);
 say("hero","結算好了。慶典快到了，答應的日子也快到了。");
 clearChoices();
 addChoice("睡一覺，明天開店",startDay20,{primary:true});
 addChoice("再翻一次記事本",openNotebook);
 fitClosingText();
}
/* ---- 正式結局：慶典那晚，全員回店 ----
   玩家一步步推進（不自動播完）：走到店門口 → 大家回來逐一說話 →
   點亮慶典燈 → 讀爺爺的信 → 玩家自己選要不要繼續開店 →
   翻記事本看大家的感謝 → 合照 →
   存合照／設計卡／記事本／再玩一次。任何一步都不卡關。 */
var ENDING_CAST=[
 {who:"granny",x:-.44,h:.52,z:6,y:-18},
 {who:"azhe",x:-.27,h:.62,z:7,y:-30},
 {who:"xiaoman",x:-.09,h:.48,z:8,y:8},
 {who:"guest",x:.09,h:.56,z:8,y:2},
 {who:"laowu",x:.27,h:.53,z:7,y:-16},
 {who:"aguo",x:.44,h:.55,z:6,y:-24}];
function endingTransform(cfg,entered){
 var stageH=stageEl.clientHeight||520,stageW=stageEl.clientWidth||390;
 var wrap=$("#"+cfg.who+"Wrap");
 var fit=sceneFit(stageW,stageH,.28),sceneScale0=fit.s;
 var targetH=Math.min(Math.min(stageH*cfg.h,400)*clamp(785*sceneScale0/520,.68,1),785*sceneScale0*cfg.h*1.04);
 var deskSide=frame.classList.contains("side")&&!frame.classList.contains("phone");
 var scale=targetH/Math.max(1,wrap.offsetHeight);
 var counterTop=parseFloat(stageEl.style.getPropertyValue("--counterTop"))||stageH*.72;
 var bottomEdge=wrap.offsetTop+wrap.offsetHeight;
 var dy=(counterTop+targetH*.10+(cfg.y||0)*(deskSide?2.6:1))-bottomEdge+(entered?0:30);
 var apHalf=(1285-500)/2*fit.sx;
 var dx=cfg.x*2*apHalf*.80+(entered?0:(cfg.x<0?-110:110));
 return "translateX(calc(-50% + "+dx.toFixed(1)+"px)) translateY("+dy.toFixed(1)+"px) scale("+scale.toFixed(3)+")";
}
function layoutEnding(entered){
 ENDING_CAST.forEach(function(cfg,i){
  var wrap=$("#"+cfg.who+"Wrap");
  wrap.style.zIndex=cfg.z;
  wrap.style.transitionDelay=entered?(i*170)+"ms":"0ms";
  wrap.style.transform=endingTransform(cfg,entered);
  wrap.style.opacity=entered?"1":"0";
 });
}
function offerEnd20(){startEnding()}
function startEnding(){
 if(S.phase==="ending"||S.phase==="end20")return;
 S.phase="ending";S.endingStep="door";setStep("慶典");
 setClosing(false);
 window.__endingActive=true;window.__endingGathered=false;
 NAMES.guest="鈴伯";
 frame.classList.add("ending","evening","night");musicSync();
 $("#shopSignBtn").classList.remove("placed","lit");
 ENDING_CAST.forEach(function(cfg){
  var who=cfg.who;
  cancelAnimationFrame(guestAnim[who]);guestT[who]=1;
  var wrap=$("#"+who+"Wrap");wrap.className="charWrap";
  var img=$("#"+who+"SpriteImg");img.src=assetUrl("assets/"+who+"-walk-16f-v1.webp");
  spriteScale(who,"walk");
  var sp=$("#"+who+"Sprite");sp.classList.remove("play","once");sp.style.opacity="0";
  $("#"+who+"Mount").style.opacity="1";
  mood(A[who],"happy");
 });
 layoutEnding(false);
 var sc=townScore20();
 say("hero","結算好了，慶典燈評分 "+sc.stars+" / 5。慶典那晚，巷子的燈一盞盞亮起來，風鈴響了——");
 clearChoices();
 addChoice("走到店門口看看",endingGather,{primary:true});
}
var ENDING_LINES=[
 ["xiaoman","我們回來啦！妹妹的夜燈亮著，她說要謝謝你。"],
 ["azhe","我跟哥哥比賽，輸了半圈！可是我跑完了，下次一定贏。"],
 ["granny","收音機在廚房響著。修好以後，晨間節目一天都沒漏聽。"],
 ["laowu","旋轉木馬兩邊一樣亮，孫子看了好久。鞋底我帶來了，說好要幫你補的。"],
 ["aguo","兩攤都亮著！蚵仔煎和甜湯都帶來了，今晚我請客。"],
 ["guest","這條巷子，好久沒這麼亮了。孩子——"]];
function endingGather(){
 if(S.phase!=="ending"||S.endingStep!=="door")return;
 S.endingStep="gather";snd.chime();ringChime();
 window.__endingGathered=true;
 requestAnimationFrame(function(){layoutEnding(true)});
 endingLine(0);
}
function endingLine(i){
 if(i>=ENDING_LINES.length){
  S.endingStep="sign";
  say("guest","把你的燈點亮吧。讓整條巷子都看見。");
  clearChoices();
  addChoice("點亮慶典燈",endingLightSign,{primary:true});
  return;
 }
 say(ENDING_LINES[i][0],ENDING_LINES[i][1]);
 clearChoices();
 addChoice(i===0?"大家都回來了":"繼續",function(){endingLine(i+1)},{primary:true});
}
function endingLightSign(){
 if(S.phase!=="ending"||S.endingStep!=="sign")return;
 S.endingStep="letter";
 frame.classList.add("festival");
 var sign=$("#shopSign");
 sign.textContent="修復小店";
 sign.classList.remove("closed");sign.classList.add("open","ending-lit");
 snd.chime();ringChime();snd.good();
 ENDING_CAST.forEach(function(cfg){mood(A[cfg.who],"happy")});
 say("hero","修理筆記的封底裡，夾著一封信。上面寫著：「慶典那晚再看。」");
 clearChoices();
 addChoice("打開爺爺的信",function(){endingLetter(0)},{primary:true});
}
/* 爺爺的信：早就寫好，夾在筆記封底。不要求接店，讓玩家自己決定 */
var ENDING_LETTER=[
 ["letter","孩子：看到這封信，就是慶典到了。答應我的，你做到了。"],
 ["letter","我修了一輩子，修的其實是大家捨不得的心。現在，你應該也懂了。"],
 ["letter","要是有個做風鈴的老朋友回來，跟他說：風鈴，我一直沒拿下來。"],
 ["guest","……風鈴是我做的。吵完架這麼多年，他每天都還搖著它開店啊。"],
 ["letter","店要不要開下去，你自己決定，不用為了我。你選的，我都高興。——爺爺"]];
function endingLetter(i){
 if(S.phase!=="ending"||S.endingStep!=="letter")return;
 clearChoices();
 if(i>=ENDING_LETTER.length){endingChoose();return}
 say(ENDING_LETTER[i][0],ENDING_LETTER[i][1]);
 addChoice(i<ENDING_LETTER.length-1?"繼續讀":"把信收好",function(){endingLetter(i+1)},{primary:true});
}
/* 玩家自己選：兩個選項一樣大、一樣的樣式，沒有哪個比較對 */
var ENDING_ROADS={
 open:{pick:"明天，繼續開店",sign:"修復小店",
  lines:[["hero","爺爺，我答應你的做完了。明天開店，是我自己想開的。"],
   ["guest","那……明天早上，我可以來幫忙嗎？那串風鈴，該換條新繩子了。"]],
  last:"合照拍好了。明天早上，搖風鈴，開店。這次，是我自己的店了。",
  back:"慶典辦完了，店還開著。"},
 close:{pick:"就開到今天",sign:"謝謝光臨",
  lines:[["hero","謝謝大家，店就開到今天。爺爺的筆記，我想留給想學的人。"],
   ["xiaoman","那我可以學嗎？以後妹妹的燈，我自己修！"],
   ["guest","好。燈亮過，大家都會記得。哪天想開，風鈴還在這裡等你。"]],
  last:"合照拍好了。我搖了最後一次風鈴。爺爺，我做到了。",
  back:"慶典辦完了，店收起來了，燈還留著。"}};
function endingChoose(){
 S.endingStep="choose";setStep("決定");
 say("hero","二十天到了。明天以後，這間店……我想怎麼做呢？");
 clearChoices();
 ["open","close"].forEach(function(k){
  addChoice(ENDING_ROADS[k].pick,function(){endingRoad(k,0)});
 });
}
function endingRoad(k,i){
 if(S.phase!=="ending"||(S.endingStep!=="choose"&&S.endingStep!=="road"))return;
 var road=ENDING_ROADS[k];
 if(i===0){S.endingStep="road";S.endingChoice=k;setStep("慶典");snd.good();}
 clearChoices();
 if(i>=road.lines.length){S.endingStep="handover";endingThanks();return}
 say(road.lines[i][0],road.lines[i][1]);
 addChoice("繼續",function(){endingRoad(k,i+1)},{primary:true});
}
/* 看看另一個選擇：從做決定那一刻重來，不用重玩 */
function endingRechoose(){
 if(S.phase!=="end20")return;
 S.phase="ending";$("#shopSign").textContent="修復小店";
 endingChoose();
}
function endingThanks(){
 if(S.phase!=="ending"||S.endingStep!=="handover")return;
 S.endingStep="thanks";S.endingSeen=true;
 say("hero","記事本變重了。翻開最後幾頁——大家都寫了話。");
 clearChoices();
 addChoice("翻開記事本",function(){openNotebook("大家的感謝")},{primary:true});
}
function endingPhotoBeat(){
 S.endingStep="photo";setStep("合照");
 say("hero","來，站到燈下面。一、二、三——");
 clearChoices();
 addChoice("拍合照",endingTakePhoto,{primary:true});
}
function endingTakePhoto(){
 if(S.phase!=="ending"||S.endingStep!=="photo")return;
 S.endingStep="flash";
 var flash=$("#endingFlash");
 flash.classList.remove("go");void flash.offsetWidth;flash.classList.add("go");
 snd.pop();snd.good();
 ENDING_CAST.forEach(function(cfg){
  var who=cfg.who;
  mood(A[who],"happy");
  var sprite=$("#"+who+"Sprite"),img=$("#"+who+"SpriteImg");
  img.src=assetUrl("assets/"+who+"-jump-16f-v1.webp");spriteScale(who,"jump");
  sprite.classList.add("once");
  spriteIn(sprite,$("#"+who+"Mount"));
  setTimeout(function(){
   spriteOut(sprite,$("#"+who+"Mount"));
   img.src=assetUrl("assets/"+who+"-walk-16f-v1.webp");spriteScale(who,"walk");
   sprite.classList.remove("once");
  },1900);
 });
 clearChoices();
 setTimeout(endingFinal,reduceMotion?150:850);
}
function renderEndingFinalChoices(){
 clearChoices();
 addChoice("存合照",function(){saveEndingPhoto()},{primary:true});
 addChoice("看我的設計卡",openShareCard);
 addChoice("看看另一個選擇",endingRechoose);
 addChoice("再玩一次",restartStory);
}
function endingFinal(){
 S.phase="end20";S.endingStep="final";setStep("結局");
 var road=ENDING_ROADS[S.endingChoice]||ENDING_ROADS.open;
 $("#shopSign").textContent=road.sign;
 say("hero",road.last);
 renderEndingFinalChoices();
}
/* 合照存圖：場景三層＋六隻角色跳躍幀＋亮招牌，canvas 重畫下載 PNG */
function loadImg(src){
 return new Promise(function(res,rej){
  var im=new Image();im.onload=function(){res(im)};im.onerror=rej;im.src=assetUrl(src);
 });
}
function endingPhotoCanvas(){
 var cast=[["granny",345,372],["azhe",455,440],["xiaoman",555,340],
  ["guest",655,402],["laowu",775,395,-38],["aguo",868,390]];
 var names={azhe:"阿哲",granny:"陳奶奶",xiaoman:"小滿",guest:"鈴伯",laowu:"老吳",aguo:"阿國"};
 var srcs=[__I[26],__I[27],
  __I[37],__I[46]].concat(
  cast.map(function(c){return assetUrl("assets/"+c[0]+"-jump-16f-v1.webp")}),
  [".decorBgStars",".decorLights"].map(function(sel){
   return getComputedStyle($(sel)).backgroundImage.replace(/^url\(["']?|["']?\)$/g,"")}));
 var town={};
 return Promise.all(TOWN_REWARDS.filter(function(r){return SHOP.applied[r.id]||r.id==="flags"}).map(function(r){
  return loadImg(__I[r.img]).then(function(im){town[r.id]=im});
 })).then(function(){return Promise.all(srcs.map(loadImg))}).then(function(imgs){
  var cv=document.createElement("canvas");cv.width=1200;cv.height=900;
  var g=cv.getContext("2d");
  g.drawImage(imgs[imgs.length-2],-165,0,1536,900);
  if(town.flags)g.drawImage(town.flags,264,150,672,672*town.flags.height/town.flags.width);
  /* 角色：跳躍逐幀第 5 幀（手舉高、臉清楚），站在櫃檯後 */
  cast.forEach(function(c,i){
   var sheet=imgs[4+i],fw=sheet.width/16;
   g.drawImage(sheet,fw*4,0,fw,sheet.height,
    c[1]-c[2]/2,712-c[2]+(c[3]||0),c[2],c[2]);
  });
  g.drawImage(imgs[1],-165,0,1536,900);
  if(town.counter)g.drawImage(town.counter,-165,0,1536,900);
  g.drawImage(imgs[2],-165,0,1536,900);
  if(town.wframe)g.drawImage(town.wframe,-165,0,1536,900);
  if(town.awning)g.drawImage(town.awning,240,18,720,720*town.awning.height/town.awning.width);
  var lights=imgs[imgs.length-1];
  g.drawImage(lights,250,30,700,700*lights.height/lights.width);
  /* 亮招牌 */
  g.save();
  g.shadowColor="rgba(255,205,105,.95)";g.shadowBlur=42;
  g.drawImage(imgs[3],480,8,240,223);
  g.restore();
  g.textAlign="center";g.fillStyle="#ffe9c4";
  g.font="900 44px 'Noto Serif TC',serif";
  g.fillText("修復小店",600,112);
  /* 底部題字 */
  g.fillStyle="#fdf0d2";g.fillRect(0,792,1200,108);
  g.fillStyle="#a97c2c";g.fillRect(0,792,1200,5);
  g.fillStyle="#43301f";g.font="900 40px 'Noto Serif TC',serif";
  var sc=townScore20();
  g.fillText("玩具修復師・小鎮慶典合照　"+townStarsText(sc.stars),600,842);
  g.font="700 27px 'Noto Sans TC',sans-serif";g.fillStyle="#6d5a40";
  g.fillText(cast.map(function(c){return names[c[0]]}).join("　"),600,880);
  return cv;
 });
}
function saveEndingPhoto(fromNotebook){
 endingPhotoCanvas().then(function(cv){
  function save(url){
   var a=document.createElement("a");
   a.href=url;a.download="玩具修復師-慶典合照.png";
   document.body.appendChild(a);a.click();document.body.removeChild(a);
   if(fromNotebook)$("#photoMsg").textContent="合照存好了，分享給朋友看吧。";
   else if(S.phase==="end20"){
    say("hero","合照存好了。謝謝你們，陪我把燈一盞盞修回來。");
    renderEndingFinalChoices();
   }
  }
  if(cv.toBlob)cv.toBlob(function(blob){
   if(blob)save(URL.createObjectURL(blob));else save(cv.toDataURL("image/png"));
  },"image/png");
  else save(cv.toDataURL("image/png"));
 }).catch(function(){
  if(fromNotebook)$("#photoMsg").textContent="存不了圖，長按合照截圖也可以。";
 });
}
$("#photoSaveBtn").addEventListener("click",function(){saveEndingPhoto(true)});
window.__endingPhoto=function(){
 return endingPhotoCanvas().then(function(cv){return cv.toDataURL("image/png")});
};
/* ---- 新工作檯操作綁定 ---- */
$("#t5SwitchHit").addEventListener("click",pressSwitch5);
$("#t5BodyHit").addEventListener("click",shakeTorch5);
$("#t5CapHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-(window.__capDragAt||0)>400)think("嗯，拖著尾蓋轉。",{stay:true});return}toggleCap5()});
/* 尾蓋親手拖：拖過門檻才轉開/合上，輕點只提示；鍵盤 Enter 同等操作 */
(function(){
 var hit=$("#t5CapHit"),sx=0,sy=0,moved=0,down=false;
 hit.addEventListener("pointerdown",function(e){down=true;moved=0;sx=e.clientX;sy=e.clientY;
  try{hit.setPointerCapture(e.pointerId)}catch(err){}});
 hit.addEventListener("pointermove",function(e){if(!down)return;
  moved=Math.max(moved,Math.hypot(e.clientX-sx,e.clientY-sy))});
 function capEnd(){if(!down)return;down=false;if(moved>36){window.__capDragAt=Date.now();toggleCap5()}}
 hit.addEventListener("pointerup",capEnd);
 hit.addEventListener("pointercancel",capEnd);
})();
makeDraggable($("#battSpareHit"),$("#benchTorch5"),{
 canDrag:function(){return R5.capOpen&&R5.diagOk&&R5.battState!=="inOk"},
 onBlocked:function(){if(R5.capOpen&&!R5.diagOk){think("嗯……",{stay:true});nudgeNotebook()}},
 getPos:function(){return R5.battState==="oldIn"?{x:BATT5_SLOT.x,y:BATT5_SLOT.y}
  :R5.battState==="inWrong"?{x:BATT5_SLOT.x,y:BATT5_SLOT.y}:R5.battPos},
 setPos:function(p){R5.battPos=p;if(R5.battState==="inWrong")R5.battState="oldOut";refreshTorch5()},
 onTap:function(){
  if(R5.battState==="oldIn"){think("嗯，灰灰的那顆。拖出來看看。",{stay:true});return}
  if(R5.battState==="inWrong"){think("嗯，拖出來看看。",{stay:true});return}
  R5.battFlipped=!R5.battFlipped;snd.pop();refreshTorch5();
  think(R5.battFlipped?"嗯，這樣呢？":"嗯，轉個方向看看？",{stay:true});
 },
 onDrop:function(p){
  if(R5.battState==="oldIn"){
   p=R5.battPos;
   if(Math.hypot(p.x-BATT5_PAD.x,p.y-BATT5_PAD.y)<22)removeOldBatt5();
   else{R5.battPos={x:BATT5_SLOT.x,y:BATT5_SLOT.y};refreshTorch5();
    think("嗯，舊的那顆拖到木墊上。",{stay:true})}
   return;
  }
  if(Math.hypot(p.x-BATT5_SLOT.x,p.y-BATT5_SLOT.y)<16)insertBatt5();
  else returnBatt5();
 }
});
$("#battSpareHit").addEventListener("keydown",function(e){
 if(e.key!=="Enter"&&e.key!==" ")return;
 e.preventDefault();
 if(!R5.diagOk){think("嗯……",{stay:true});nudgeNotebook();return}
 if(R5.battState==="oldIn")removeOldBatt5();
 else if(R5.battState==="inWrong")returnBatt5();
 else if(!R5.battFlipped){R5.battFlipped=true;snd.pop();refreshTorch5();think("嗯，這樣呢？",{stay:true})}
 else insertBatt5();
});
$("#houseCoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleHouseCover()});
$("#switchAHit6").addEventListener("click",pressSwitchA6);
$("#switchBHit6").addEventListener("click",pressSwitchB6);
makeDraggable($("#plugHit6"),$("#benchHouse"),{
 canDrag:function(){return R6.coverOpen&&R6.diagOk&&!R6.plugMoved},
 onBlocked:function(){if(R6.coverOpen&&!R6.diagOk){think("嗯……",{stay:true});nudgeNotebook()}},
 getPos:function(){return R6.plugPos},
 setPos:function(p){R6.plugPos=p;refreshHouse()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-PLUG6_TARGET.x,p.y-PLUG6_TARGET.y)<15){
   R6.plugMoved=true;
   animatePosTo(R6.plugPos,PLUG6_TARGET,300,function(){
    snd.snap();addClue("臥房電線改接到電池正極那排。");
    think(R6.switchBIn?"試試看。":"嗯，還差一下。",{stay:true});
    houseFixedCheck();
   },refreshHouse);
  }else{
   animatePosTo(R6.plugPos,PLUG6_HOME,340,function(){refreshHouse()},refreshHouse);
  }
 }
});
makeDraggable($("#switchBDragHit6"),$("#benchHouse"),{
 canDrag:function(){return R6.coverOpen&&R6.diagOk&&!R6.switchBIn},
 onBlocked:function(){if(R6.coverOpen&&!R6.diagOk){think("嗯……",{stay:true});nudgeNotebook()}},
 getPos:function(){return R6.switchBPos},
 setPos:function(p){R6.switchBPos=p;refreshHouse()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-SWITCH_B6_SLOT.x,p.y-SWITCH_B6_SLOT.y)<15){
   R6.switchBIn=true;
   animatePosTo(R6.switchBPos,SWITCH_B6_SLOT,300,function(){
    snd.snap();addClue("臥房裝上自己的開關。");
    think(R6.plugMoved?"試試看。":"嗯，還差一下。",{stay:true});
    houseFixedCheck();
   },refreshHouse);
  }else{
   animatePosTo(R6.switchBPos,SWITCH_B6_PAD,340,function(){refreshHouse()},refreshHouse);
  }
 }
});
$("#signSwitchHit7").addEventListener("click",pressSignSwitch7);
$("#fuseCoverHit7").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleFuseCover7()});
function plugDrag7(which){
 var posKey=which==="c"?"plugCPos":"plugDPos";
 var movedKey=which==="c"?"plugCMoved":"plugDMoved";
 var home=which==="c"?PLUG7.cHome:PLUG7.dHome;
 var target=which==="c"?PLUG7.cTarget:PLUG7.dTarget;
 return{
  canDrag:function(){return R7.coverOpen&&R7.diagOk&&!R7[movedKey]},
  onBlocked:function(){if(R7.coverOpen&&!R7.diagOk){think("嗯……",{stay:true});nudgeNotebook()}},
  getPos:function(){return R7[posKey]},
  setPos:function(p){R7[posKey]=p;refreshSign()},
  onTap:tapStill,
  onDrop:function(p){
   if(Math.hypot(p.x-target.x,p.y-target.y)<15){
    R7[movedKey]=true;
    animatePosTo(R7[posKey],target,300,function(){
     snd.snap();addClue("一串燈分到第二路了。");
     think(R7.fixed?"試試看。":"嗯，還差一下。",{stay:true});
     signFixedCheck();
    },refreshSign);
   }else{
    animatePosTo(R7[posKey],home,340,function(){refreshSign()},refreshSign);
   }
  }
 };
}
makeDraggable($("#plugHit7c"),$("#benchSign"),plugDrag7("c"));
makeDraggable($("#plugHit7d"),$("#benchSign"),plugDrag7("d"));
makeDraggable($("#fuseSpareHit7"),$("#benchSign"),{
 canDrag:function(){return R7.coverOpen&&R7.diagOk&&!R7.fuseIn},
 onBlocked:function(){if(R7.coverOpen&&!R7.diagOk){think("嗯……",{stay:true});nudgeNotebook()}},
 getPos:function(){return R7.fusePos},
 setPos:function(p){R7.fusePos=p;refreshSign()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-FUSE7_HOLDER.x,p.y-FUSE7_HOLDER.y)<17){
   R7.fuseIn=true;
   animatePosTo(R7.fusePos,FUSE7_HOLDER,300,function(){
    snd.snap();R7.fusePos={x:FUSE7_PAD.x,y:FUSE7_PAD.y};
    addClue("換上新保險絲，燒斷的拿出來了。");
    think(R7.fixed?"試試看。":"嗯，還差一下。",{stay:true});
    signFixedCheck();
   },refreshSign);
  }else{
   animatePosTo(R7.fusePos,FUSE7_PAD,340,function(){refreshSign()},refreshSign);
  }
 }
});
[["#plugHit6",function(){var h=$("#plugHit6");h.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}))}],
 ["#switchBDragHit6",null],["#plugHit7c",null],["#plugHit7d",null],["#fuseSpareHit7",null]
].forEach(function(cfg){
 $(cfg[0]).addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();
  /* 鍵盤操作等同輕點：直接完成該零件的移動 */
  var id=cfg[0];
  if(!diagOkOf(S.day)){think("嗯……",{stay:true});nudgeNotebook();return}
  if(id==="#plugHit6"&&!R6.plugMoved){
   R6.plugMoved=true;
   animatePosTo(R6.plugPos,PLUG6_TARGET,380,function(){snd.snap();houseFixedCheck()},refreshHouse);
  }else if(id==="#switchBDragHit6"&&!R6.switchBIn){
   R6.switchBIn=true;
   animatePosTo(R6.switchBPos,SWITCH_B6_SLOT,380,function(){snd.snap();houseFixedCheck()},refreshHouse);
  }else if(id==="#plugHit7c"&&!R7.plugCMoved){
   R7.plugCMoved=true;
   animatePosTo(R7.plugCPos,PLUG7.cTarget,380,function(){snd.snap();signFixedCheck()},refreshSign);
  }else if(id==="#plugHit7d"&&!R7.plugDMoved){
   R7.plugDMoved=true;
   animatePosTo(R7.plugDPos,PLUG7.dTarget,380,function(){snd.snap();signFixedCheck()},refreshSign);
  }else if(id==="#fuseSpareHit7"&&!R7.fuseIn){
   R7.fuseIn=true;
   animatePosTo(R7.fusePos,FUSE7_HOLDER,380,function(){
    snd.snap();R7.fusePos={x:FUSE7_PAD.x,y:FUSE7_PAD.y};signFixedCheck();
   },refreshSign);
  }
 });
});
$("#houseBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady6")deliver6();
 else if(S.phase==="ask6"&&Object.keys(S.asked6).length>=2)enterBench();
 else if(S.phase==="ask6")say("hero","先問清楚症狀，再拿起來看。");
});
$("#signBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady7")deliver7();
 else if(S.phase==="ask7"&&Object.keys(S.asked7).length>=2)enterBench();
 else if(S.phase==="ask7")say("hero","先問清楚症狀，再拿起來看。");
 else if(S.phase==="deliverReady12")deliver12();
 else if(S.phase==="ask12"&&Object.keys(S.asked12).length>=2)enterBench();
 else if(S.phase==="ask12")say("hero","先問清楚症狀，再拿起來看。");
 else if(S.phase==="deliverReady16")deliver16();
 else if(S.phase==="ask16"&&Object.keys(S.asked16).length>=2)enterBench();
 else if(S.phase==="ask16")say("hero","先問清楚症狀，再拿起來看。");
 else if(S.phase==="deliverReady18")deliver18();
 else if(S.phase==="ask18"&&Object.keys(S.asked18).length>=2)enterBench();
 else if(S.phase==="ask18")say("hero","先問清楚需求，再開始設計。");
});
$("#starBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady11")deliver11();
 else if(S.phase==="ask11"&&Object.keys(S.asked11).length>=2)enterBench();
 else if(S.phase==="ask11")say("hero","先問清楚症狀，再拿起來看。");
 else if(S.phase==="deliverReady17")deliver17();
 else if(S.phase==="ask17"&&Object.keys(S.asked17).length>=2)enterBench();
 else if(S.phase==="ask17")say("hero","先問清楚需求，再開始設計。");
});
$("#shopSignBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady13")deliver13();
 else if(S.phase==="ask13"&&Object.keys(S.asked13).length>=2)enterBench();
 else if(S.phase==="ask13")say("hero","先問清楚症狀，再拿起來看。");
 else if(S.phase==="deliverReady20")deliver20();
 else if(S.phase==="ask20"&&Object.keys(S.asked20).length>=2)enterBench();
 else if(S.phase==="ask20")say("hero","先問清楚需求，再開始設計。");
});
$("#musicboxBtn").addEventListener("click",function(){
 if(S.phase==="deliverReady10")deliver10();
 else if(S.phase==="ask10"&&Object.keys(S.asked10).length>=2)enterBench();
 else if(S.phase==="ask10")say("hero","先問清楚症狀，再拿起來看。");
});
/* ---- 第八到十天工作檯操作綁定 ---- */
function diagBlocked(){think("嗯……",{stay:true});nudgeNotebook()}
$("#radio8KnobHit").addEventListener("click",pressKnob8);
$("#radio8BodyHit").addEventListener("click",tapRadio8);
$("#radio8CoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover8()});
makeDraggable($("#wire8Hit"),$("#benchRadio8"),{
 canDrag:function(){return R8.coverOpen&&R8.diagOk&&!R8.joined},
 onBlocked:function(){if(R8.coverOpen&&!R8.diagOk)diagBlocked()},
 getPos:function(){return R8.wirePos},
 setPos:function(p){
  if(!R8.cut){
   var nx=clamp(p.x,42,58);
   R8.wiggle+=Math.abs(nx-R8.wirePos.x);
   R8.wirePos={x:nx,y:BREAK8.y};
   var el=$("#benchRadio8");
   if(R8.wiggle>7)el.classList.add("crackle");
   if(R8.wiggle>26&&!R8.revealed)revealWire8();
  }else R8.wirePos=p;
  refreshRadio8();
 },
 onTap:function(){
  /* 輕點只是碰一下：聽得到沙沙聲，但找斷點要親手拖著晃 */
  if(R8.cut){tapStill();return}
  snd.crackle();
  var el=$("#benchRadio8");el.classList.add("crackle");
  setTimeout(function(){el.classList.remove("crackle")},700);
  think("嗯……",{stay:true});
 },
 onDrop:function(p){
  $("#benchRadio8").classList.remove("crackle");
  if(!R8.cut){
   animatePosTo(R8.wirePos,BREAK8,300,function(){refreshRadio8()},refreshRadio8);
  }else if(Math.hypot(p.x-END8_TARGET.x,p.y-END8_TARGET.y)<15)joinWire8();
  else animatePosTo(R8.wirePos,END8_HOME,340,function(){refreshRadio8()},refreshRadio8);
 }
});
makeDraggable($("#scissors8Hit"),$("#benchRadio8"),{
 canDrag:function(){return R8.coverOpen&&R8.diagOk&&R8.revealed&&!R8.cut},
 onBlocked:function(){
  if(R8.coverOpen&&!R8.diagOk)diagBlocked();
  else if(R8.coverOpen&&!R8.revealed)think("嗯，先找找。",{stay:true});
 },
 getPos:function(){return R8.scissorsPos},
 setPos:function(p){R8.scissorsPos=p;refreshRadio8()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-BREAK8.x,p.y-BREAK8.y)<16)cutWire8();
  animatePosTo(R8.scissorsPos,SCISSORS8_PAD,340,function(){refreshRadio8()},refreshRadio8);
 }
});
makeDraggable($("#tape8Hit"),$("#benchRadio8"),{
 canDrag:function(){return R8.coverOpen&&R8.diagOk&&R8.joined&&!R8.fixed},
 onBlocked:function(){
  if(R8.coverOpen&&!R8.diagOk)diagBlocked();
  else if(R8.coverOpen&&!R8.joined)think("嗯，還差一下。",{stay:true});
 },
 getPos:function(){return R8.tapePos},
 setPos:function(p){R8.tapePos=p;refreshRadio8()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-BREAK8.x,p.y-BREAK8.y)<16)tapeWire8();
  animatePosTo(R8.tapePos,TAPE8_PAD,340,function(){refreshRadio8()},refreshRadio8);
 }
});
$("#car9CoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover9()});
$("#switch9Hit").addEventListener("click",pressSwitch9);
makeDraggable($("#bulbBurnt9Hit"),$("#benchCar9"),{
 canDrag:function(){return R9.coverOpen&&R9.diagOk&&!R9.bulbOut},
 onBlocked:function(){if(R9.coverOpen&&!R9.diagOk)diagBlocked()},
 getPos:function(){return R9.burntPos},
 setPos:function(p){R9.burntPos=p;refreshCar9()},
 onTap:tapStill,
 onDrop:function(p){
  if(p.y>74||Math.hypot(p.x-BURNT9_PAD.x,p.y-BURNT9_PAD.y)<18)bulbOut9();
  else animatePosTo(R9.burntPos,SOCKET9,340,function(){refreshCar9()},refreshCar9);
 }
});
makeDraggable($("#bulbSpare9Hit"),$("#benchCar9"),{
 canDrag:function(){return R9.coverOpen&&R9.diagOk&&R9.bulbOut&&!R9.bulbIn},
 onBlocked:function(){
  if(R9.coverOpen&&!R9.diagOk)diagBlocked();
  else if(R9.coverOpen&&!R9.bulbOut)think("嗯，位子還佔著。",{stay:true});
 },
 getPos:function(){return R9.sparePos},
 setPos:function(p){R9.sparePos=p;refreshCar9()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-SOCKET9.x,p.y-SOCKET9.y)<16)bulbIn9();
  else animatePosTo(R9.sparePos,SPARE9_PAD,340,function(){refreshCar9()},refreshCar9);
 }
});
$("#musicSwitchHit").addEventListener("click",pressSwitch10);
$("#musicCoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover10()});
makeDraggable($("#battOld10Hit"),$("#benchMusic"),{
 canDrag:function(){return R10.coverOpen&&R10.diagOk&&!R10.battOut},
 onBlocked:function(){if(R10.coverOpen&&!R10.diagOk)diagBlocked()},
 getPos:function(){return R10.oldBattPos},
 setPos:function(p){R10.oldBattPos=p;refreshMusic()},
 onTap:tapStill,
 onDrop:function(p){
  if(p.y>74||Math.hypot(p.x-OLD10_PAD.x,p.y-OLD10_PAD.y)<18){
   R10.battOut=true;snd.pop();
   animatePosTo(R10.oldBattPos,OLD10_PAD,300,function(){
    addClue("舊電池拿出來了，完全沒電了。");
    think(R10.tight?"嗯，還差一下。":"嗯，空了。",{stay:true});
    refreshMusic();scheduleTargetCheck();
   },refreshMusic);
  }else animatePosTo(R10.oldBattPos,BAY10,340,function(){refreshMusic()},refreshMusic);
 }
});
makeDraggable($("#battNew10Hit"),$("#benchMusic"),{
 canDrag:function(){return R10.coverOpen&&R10.diagOk&&R10.battOut&&!R10.battIn},
 onBlocked:function(){
  if(R10.coverOpen&&!R10.diagOk)diagBlocked();
  else if(R10.coverOpen&&!R10.battOut)think("嗯，位子還佔著。",{stay:true});
 },
 getPos:function(){return R10.newBattPos},
 setPos:function(p){R10.newBattPos=p;refreshMusic()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-BAY10.x,p.y-BAY10.y)<16){
   R10.battIn=true;
   animatePosTo(R10.newBattPos,BAY10,300,function(){
    snd.snap();addClue("新電池裝進電池倉。");
    if(!R10.fixed)think("嗯，還差一處。",{stay:true});
    musicFixedCheck();
   },refreshMusic);
  }else animatePosTo(R10.newBattPos,NEW10_PAD,340,function(){refreshMusic()},refreshMusic);
 }
});
makeDraggable($("#ring10Hit"),$("#benchMusic"),{
 canDrag:function(){return R10.coverOpen&&R10.diagOk&&!R10.wireOn},
 onBlocked:function(){if(R10.coverOpen&&!R10.diagOk)diagBlocked()},
 getPos:function(){return R10.ringPos},
 setPos:function(p){R10.ringPos=p;refreshMusic()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-TERM10.x,p.y-TERM10.y)<15){
   R10.wireOn=true;
   animatePosTo(R10.ringPos,TERM10,300,function(){
    snd.snap();addClue("電線圈環套上開關端子了。");
    think("套上了。還差一下。",{stay:true});
    refreshMusic();scheduleTargetCheck();
   },refreshMusic);
  }else animatePosTo(R10.ringPos,RING10_HOME,340,function(){refreshMusic()},refreshMusic);
 }
});
makeDraggable($("#screw10Hit"),$("#benchMusic"),{
 canDrag:function(){return R10.coverOpen&&R10.diagOk&&R10.wireOn&&!R10.tight},
 onBlocked:function(){
  if(R10.coverOpen&&!R10.diagOk)diagBlocked();
  else if(R10.coverOpen&&!R10.wireOn)think("嗯，先接上線。",{stay:true});
 },
 getPos:function(){return R10.screwPos},
 setPos:function(p){R10.screwPos=p;refreshMusic()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-TERM10.x,p.y-TERM10.y)<16){
   R10.tight=true;snd.snap();addClue("端子螺絲擰緊，線接牢了。");
   if(!R10.fixed)think("嗯，還差一處。",{stay:true});
   musicFixedCheck();
  }
  animatePosTo(R10.screwPos,SCREW10_PAD,340,function(){refreshMusic()},refreshMusic);
 }
});
/* 鍵盤操作等同輕點：直接完成該零件的移動 */
[["#wire8Hit",function(){if(!diagOkOf(8)){diagBlocked();return}
   if(R8.cut)joinWire8();else{R8.wiggle+=30;revealWire8()}}],
 ["#scissors8Hit",function(){if(!diagOkOf(8)){diagBlocked();return}cutWire8()}],
 ["#tape8Hit",function(){if(!diagOkOf(8)){diagBlocked();return}tapeWire8()}],
 ["#bulbBurnt9Hit",function(){if(!diagOkOf(9)){diagBlocked();return}bulbOut9()}],
 ["#bulbSpare9Hit",function(){if(!diagOkOf(9)){diagBlocked();return}bulbIn9()}],
 ["#battOld10Hit",function(){if(!diagOkOf(10)){diagBlocked();return}
   if(!R10.battOut){R10.battOut=true;
    animatePosTo(R10.oldBattPos,OLD10_PAD,300,function(){refreshMusic()},refreshMusic)}}],
 ["#battNew10Hit",function(){if(!diagOkOf(10)){diagBlocked();return}
   if(R10.battOut&&!R10.battIn){R10.battIn=true;
    animatePosTo(R10.newBattPos,BAY10,300,function(){musicFixedCheck()},refreshMusic)}}],
 ["#ring10Hit",function(){if(!diagOkOf(10)){diagBlocked();return}
   if(!R10.wireOn){R10.wireOn=true;
    animatePosTo(R10.ringPos,TERM10,300,function(){refreshMusic()},refreshMusic)}}],
 ["#screw10Hit",function(){if(!diagOkOf(10)){diagBlocked();return}
   if(R10.wireOn&&!R10.tight){R10.tight=true;musicFixedCheck()}}]
].forEach(function(cfg){
 $(cfg[0]).addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();cfg[1]();
 });
});

/* ---- 第十一到十三天工作檯操作綁定 ---- */
$("#starCoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover11()});
$("#switchA11Hit").addEventListener("click",function(){pressSwitch11("a")});
$("#switchB11Hit").addEventListener("click",function(){pressSwitch11("b")});
function lugDrag11(which){
 var posKey=which==="a"?"lugAPos":"lugBPos";
 var doneKey=which==="a"?"lugA":"lugB";
 var home=which==="a"?LUG11.aHome:LUG11.bHome;
 var target=which==="a"?LUG11.aTarget:LUG11.bTarget;
 function finish(){
  R11[doneKey]=true;
  animatePosTo(R11[posKey],target,340,function(){
   snd.snap();addClue("一條往返線接上床邊開關了。");
   think(R11.fixed?"試試看。":"嗯，還差一條。",{stay:true});
   starFixedCheck();
  },refreshStar);
 }
 return{
  canDrag:function(){return R11.coverOpen&&R11.diagOk&&!R11[doneKey]},
  onBlocked:function(){if(R11.coverOpen&&!R11.diagOk)diagBlocked()},
  getPos:function(){return R11[posKey]},
  setPos:function(p){R11[posKey]=p;refreshStar()},
  onTap:tapStill,
  onDrop:function(p){
   if(Math.hypot(p.x-target.x,p.y-target.y)<16)finish();
   else animatePosTo(R11[posKey],home,340,function(){refreshStar()},refreshStar);
  }
 };
}
makeDraggable($("#lugHit11a"),$("#benchStar"),lugDrag11("a"));
makeDraggable($("#lugHit11b"),$("#benchStar"),lugDrag11("b"));
$("#sign12CoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover12()});
$("#signSwitchHit12").addEventListener("click",pressSignSwitch12);
"abcdef".split("").forEach(function(id,i){
 makeDraggable($("#plugHit12"+id),$("#benchSign12"),{
  canDrag:function(){return R12.coverOpen&&R12.diagOk},
  onBlocked:function(){if(R12.coverOpen&&!R12.diagOk)diagBlocked()},
  getPos:function(){return R12.plugs[i].pos},
  setPos:function(p){R12.plugs[i].pos=p;refreshSign12()},
  onTap:tapStill,
  onDrop:function(p){
   var cur=R12.plugs[i],want=p.y>=50?"B":"A";
   if(want!==cur.circuit&&movePlug12(i,want))return;
   var slots=cur.circuit==="B"?PLUG12_B:PLUG12_A;
   animatePosTo(cur.pos,slots[cur.slot],300,function(){refreshSign12()},refreshSign12);
   if(want!==cur.circuit)think(want==="B"?"嗯，二路滿了。":"嗯，一路滿了。",{stay:true});
  }
 });
});
makeDraggable($("#fuseSpareHit12"),$("#benchSign12"),{
 canDrag:function(){return R12.coverOpen&&R12.diagOk&&!R12.fuseIn},
 onBlocked:function(){if(R12.coverOpen&&!R12.diagOk)diagBlocked()},
 getPos:function(){return R12.fusePos},
 setPos:function(p){R12.fusePos=p;refreshSign12()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-FUSE12_HOLDER.x,p.y-FUSE12_HOLDER.y)<17){
   R12.fuseIn=true;R12.fuseBurnt=false;
   animatePosTo(R12.fusePos,FUSE12_HOLDER,300,function(){
    snd.snap();R12.fusePos={x:FUSE12_PAD.x,y:FUSE12_PAD.y};
    addClue("保險絲裝進保險絲座了。");
    think(R12.fixed?"試試看。":"嗯，還差一下。",{stay:true});
    sign12FixedCheck();
   },refreshSign12);
  }else animatePosTo(R12.fusePos,FUSE12_PAD,340,function(){refreshSign12()},refreshSign12);
 }
});
$("#shopCoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover13()});
$("#shopSwitchHit13").addEventListener("click",pressShopSwitch13);
makeDraggable($("#bulbBurnt13Hit"),$("#benchShopSign"),{
 canDrag:function(){return R13.coverOpen&&R13.diagOk&&!R13.bulbOut},
 onBlocked:function(){if(R13.coverOpen&&!R13.diagOk)diagBlocked()},
 getPos:function(){return R13.burntPos},
 setPos:function(p){R13.burntPos=p;refreshShop()},
 onTap:tapStill,
 onDrop:function(p){
  if(p.y>74||Math.hypot(p.x-BURNT13_PAD.x,p.y-BURNT13_PAD.y)<18){
   R13.bulbOut=true;snd.pop();
   animatePosTo(R13.burntPos,BURNT13_PAD,300,function(){
    addClue("燒壞的燈泡拿出來了，裡面黑黑的。");
    think("位子空了。",{stay:true});refreshShop();scheduleTargetCheck();
   },refreshShop);
  }else animatePosTo(R13.burntPos,SOCKET13,340,function(){refreshShop()},refreshShop);
 }
});
makeDraggable($("#bulbSpare13Hit"),$("#benchShopSign"),{
 canDrag:function(){return R13.coverOpen&&R13.diagOk&&R13.bulbOut&&!R13.bulbIn},
 onBlocked:function(){
  if(R13.coverOpen&&!R13.diagOk)diagBlocked();
  else if(R13.coverOpen&&!R13.bulbOut)think("嗯，位子還佔著。",{stay:true});
 },
 getPos:function(){return R13.sparePos},
 setPos:function(p){R13.sparePos=p;refreshShop()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-SOCKET13.x,p.y-SOCKET13.y)<16){
   R13.bulbIn=true;
   animatePosTo(R13.sparePos,SOCKET13,300,function(){
    snd.snap();addClue("新燈泡裝進燈座了。");
    if(!R13.fixed)think("嗯，還差一點。",{stay:true});
    shopFixedCheck();
   },refreshShop);
  }else animatePosTo(R13.sparePos,SPARE13_PAD,340,function(){refreshShop()},refreshShop);
 }
});
makeDraggable($("#ringHit13"),$("#benchShopSign"),{
 canDrag:function(){return R13.coverOpen&&R13.diagOk&&!R13.wireOn},
 onBlocked:function(){if(R13.coverOpen&&!R13.diagOk)diagBlocked()},
 getPos:function(){return R13.ringPos},
 setPos:function(p){R13.ringPos=p;refreshShop()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-TERM13.x,p.y-TERM13.y)<15){
   R13.wireOn=true;
   animatePosTo(R13.ringPos,TERM13,300,function(){
    snd.snap();addClue("電線圈環套上端子、接牢了。");
    if(!R13.fixed)think("嗯，還差一點。",{stay:true});
    shopFixedCheck();
   },refreshShop);
  }else animatePosTo(R13.ringPos,RING13_HOME,340,function(){refreshShop()},refreshShop);
 }
});
makeDraggable($("#fuseSpareHit13"),$("#benchShopSign"),{
 canDrag:function(){return R13.coverOpen&&R13.diagOk&&!R13.fuseIn},
 onBlocked:function(){if(R13.coverOpen&&!R13.diagOk)diagBlocked()},
 getPos:function(){return R13.fusePos},
 setPos:function(p){R13.fusePos=p;refreshShop()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-FUSE13_HOLDER.x,p.y-FUSE13_HOLDER.y)<17){
   R13.fuseIn=true;
   animatePosTo(R13.fusePos,FUSE13_HOLDER,300,function(){
    snd.snap();R13.fusePos={x:FUSE13_PAD.x,y:FUSE13_PAD.y};
    addClue("換上新保險絲，燒斷的拿出來了。");
    if(!R13.fixed)think("嗯，還差一點。",{stay:true});
    shopFixedCheck();
   },refreshShop);
  }else animatePosTo(R13.fusePos,FUSE13_PAD,340,function(){refreshShop()},refreshShop);
 }
});
/* 鍵盤操作等同輕點：直接完成該零件的移動 */
[["#lugHit11a",function(){if(!diagOkOf(11)){diagBlocked();return}
   if(!R11.lugA){R11.lugA=true;
    animatePosTo(R11.lugAPos,LUG11.aTarget,320,function(){starFixedCheck()},refreshStar)}}],
 ["#lugHit11b",function(){if(!diagOkOf(11)){diagBlocked();return}
   if(!R11.lugB){R11.lugB=true;
    animatePosTo(R11.lugBPos,LUG11.bTarget,320,function(){starFixedCheck()},refreshStar)}}],
 ["#fuseSpareHit12",function(){if(!diagOkOf(12)){diagBlocked();return}
   if(!R12.fuseIn){R12.fuseIn=true;R12.fuseBurnt=false;
    animatePosTo(R12.fusePos,FUSE12_HOLDER,320,function(){
     R12.fusePos={x:FUSE12_PAD.x,y:FUSE12_PAD.y};sign12FixedCheck()},refreshSign12)}}],
 ["#bulbBurnt13Hit",function(){if(!diagOkOf(13)){diagBlocked();return}
   if(!R13.bulbOut){R13.bulbOut=true;
    animatePosTo(R13.burntPos,BURNT13_PAD,300,function(){refreshShop()},refreshShop)}}],
 ["#bulbSpare13Hit",function(){if(!diagOkOf(13)){diagBlocked();return}
   if(R13.bulbOut&&!R13.bulbIn){R13.bulbIn=true;
    animatePosTo(R13.sparePos,SOCKET13,300,function(){shopFixedCheck()},refreshShop)}}],
 ["#ringHit13",function(){if(!diagOkOf(13)){diagBlocked();return}
   if(!R13.wireOn){R13.wireOn=true;
    animatePosTo(R13.ringPos,TERM13,300,function(){shopFixedCheck()},refreshShop)}}],
 ["#fuseSpareHit13",function(){if(!diagOkOf(13)){diagBlocked();return}
   if(!R13.fuseIn){R13.fuseIn=true;
    animatePosTo(R13.fusePos,FUSE13_HOLDER,320,function(){
     R13.fusePos={x:FUSE13_PAD.x,y:FUSE13_PAD.y};shopFixedCheck()},refreshShop)}}]
].forEach(function(cfg){
 $(cfg[0]).addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();cfg[1]();
 });
});
"abcdef".split("").forEach(function(id,i){
 $("#plugHit12"+id).addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();
  if(!diagOkOf(12)){diagBlocked();return}
  var p=R12.plugs[i];
  movePlug12(i,p.circuit==="A"?"B":"A");
 });
});
/* ---- 第十四到十六天工作檯操作綁定 ---- */
$("#car14CoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover14()});
$("#switch14Hit").addEventListener("click",pressSwitch14);
makeDraggable($("#motor14Hit"),$("#benchCar14"),{
 canDrag:function(){return R14.coverOpen&&R14.diagOk},
 onBlocked:function(){if(R14.coverOpen&&!R14.diagOk)diagBlocked()},
 getPos:function(){return R14.motorPos},
 setPos:function(p){R14.motorPos=p;refreshCar14()},
 onTap:tapStill,
 onDrop:function(p){
  if(!R14.motorOut){
   if(p.y>74||Math.hypot(p.x-MOTOR14_PAD.x,p.y-MOTOR14_PAD.y)<18){
    R14.motorOut=true;snd.pop();
    animatePosTo(R14.motorPos,MOTOR14_PAD,340,function(){
     addClue("第二顆馬達拿下來了，收好還給阿哲。");
     if(!R14.fixed)think("嗯，還差一下。",{stay:true});
     car14FixedCheck();
    },refreshCar14);
   }else animatePosTo(R14.motorPos,MOTOR14_MOUNT,340,function(){refreshCar14()},refreshCar14);
  }else{
   if(Math.hypot(p.x-MOTOR14_MOUNT.x,p.y-MOTOR14_MOUNT.y)<16){
    R14.motorOut=false;
    animatePosTo(R14.motorPos,MOTOR14_MOUNT,340,function(){
     snd.snap();addClue("第二顆馬達裝回去了。");
     car14FixedCheck();
    },refreshCar14);
   }else animatePosTo(R14.motorPos,MOTOR14_PAD,340,function(){refreshCar14()},refreshCar14);
  }
 }
});
makeDraggable($("#battSmall14Hit"),$("#benchCar14"),{
 canDrag:function(){return R14.coverOpen&&R14.diagOk&&R14.battState!=="big"},
 onBlocked:function(){
  if(R14.coverOpen&&!R14.diagOk)diagBlocked();
  else if(R14.coverOpen)think("嗯，位子佔著。",{stay:true});
 },
 getPos:function(){return R14.smallPos},
 setPos:function(p){R14.smallPos=p;refreshCar14()},
 onTap:tapStill,
 onDrop:function(p){
  if(R14.battState==="small"){
   if(p.y>74||Math.hypot(p.x-SMALL14_PAD.x,p.y-SMALL14_PAD.y)<18){
    R14.battState="none";snd.pop();
    animatePosTo(R14.smallPos,SMALL14_PAD,340,function(){
     addClue("小電池拿出來了，電池倉空了。");
     if(!R14.fixed)think("嗯，位子空了。",{stay:true});
     car14FixedCheck();
    },refreshCar14);
   }else animatePosTo(R14.smallPos,BAY14,340,function(){refreshCar14()},refreshCar14);
  }else{
   if(Math.hypot(p.x-BAY14.x,p.y-BAY14.y)<16){
    R14.battState="small";
    animatePosTo(R14.smallPos,BAY14,340,function(){
     snd.snap();addClue("小電池裝回電池倉了。");
     car14FixedCheck();
    },refreshCar14);
   }else animatePosTo(R14.smallPos,SMALL14_PAD,340,function(){refreshCar14()},refreshCar14);
  }
 }
});
makeDraggable($("#battBig14Hit"),$("#benchCar14"),{
 canDrag:function(){return R14.coverOpen&&R14.diagOk},
 onBlocked:function(){if(R14.coverOpen&&!R14.diagOk)diagBlocked()},
 getPos:function(){return R14.bigPos},
 setPos:function(p){R14.bigPos=p;refreshCar14()},
 onTap:tapStill,
 onDrop:function(p){
  if(R14.battState==="big"){
   if(p.y>74||Math.hypot(p.x-BIG14_PAD.x,p.y-BIG14_PAD.y)<18){
    R14.battState="none";snd.pop();
    animatePosTo(R14.bigPos,BIG14_PAD,340,function(){
     addClue("大容量電池拿出來了，電池倉空了。");
     car14FixedCheck();
    },refreshCar14);
   }else animatePosTo(R14.bigPos,BAY14,340,function(){refreshCar14()},refreshCar14);
  }else if(Math.hypot(p.x-BAY14.x,p.y-BAY14.y)<16){
   if(R14.battState==="none"){
    R14.battState="big";
    animatePosTo(R14.bigPos,BAY14,340,function(){
     snd.snap();addClue("大容量電池裝進電池倉，剛剛好。");
     car14FixedCheck();
    },refreshCar14);
   }else{
    think("嗯，位子還佔著。",{stay:true});
    animatePosTo(R14.bigPos,BIG14_PAD,340,function(){refreshCar14()},refreshCar14);
   }
  }else animatePosTo(R14.bigPos,BIG14_PAD,340,function(){refreshCar14()},refreshCar14);
 }
});
$("#radio15KnobHit").addEventListener("click",pressKnob15);
$("#radio15BodyHit").addEventListener("click",tapRadio15);
$("#radio15CoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover15()});
makeDraggable($("#cloth15Hit"),$("#benchRadio15"),{
 canDrag:function(){return R15.coverOpen&&R15.diagOk&&!R15.cleaned},
 onBlocked:function(){if(R15.coverOpen&&!R15.diagOk)diagBlocked()},
 getPos:function(){return R15.clothPos},
 setPos:function(p){R15.clothPos=p;refreshRadio15()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-CONTACT15.x,p.y-CONTACT15.y)<16)cleanContact15();
  animatePosTo(R15.clothPos,CLOTH15_PAD,340,function(){refreshRadio15()},refreshRadio15);
 }
});
makeDraggable($("#screw15Hit"),$("#benchRadio15"),{
 canDrag:function(){return R15.coverOpen&&R15.diagOk&&!R15.tight},
 onBlocked:function(){if(R15.coverOpen&&!R15.diagOk)diagBlocked()},
 getPos:function(){return R15.screwPos},
 setPos:function(p){R15.screwPos=p;refreshRadio15()},
 onTap:tapStill,
 onDrop:function(p){
  if(Math.hypot(p.x-CONTACT15.x,p.y-CONTACT15.y)<16)tightContact15();
  animatePosTo(R15.screwPos,SCREW15_PAD,340,function(){refreshRadio15()},refreshRadio15);
 }
});
$("#sign16CoverHit").addEventListener("click",function(e){if(e.detail!==0){if(Date.now()-shellSuppressClick>400)think("嗯，拖著外殼。",{stay:true});return}toggleCover16()});
$("#signSwitchHit16").addEventListener("click",pressSignSwitch16);
"ab".split("").forEach(function(id,i){
 makeDraggable($("#plugHit16"+id),$("#benchSign16"),{
  canDrag:function(){return R16.coverOpen&&R16.diagOk},
  onBlocked:function(){if(R16.coverOpen&&!R16.diagOk)diagBlocked()},
  getPos:function(){return R16.plugs[i].pos},
  setPos:function(p){R16.plugs[i].pos=p;refreshSign16()},
  onTap:tapStill,
  onDrop:function(p){
   var pl=R16.plugs[i],want=p.y>=50?"parallel":"series";
   var slot=want==="parallel"?PAR16[i]:SERIES16[i];
   var changed=pl.mode!==want;
   pl.mode=want;
   animatePosTo(pl.pos,slot,340,function(){
    snd.snap();
    if(changed)addClue(want==="parallel"
     ?(i===0?"左邊燈串改成自己一條路了。":"右邊燈串改成自己一條路了。")
     :(i===0?"左邊燈串插回串聯那排了。":"右邊燈串插回串聯那排了。"));
    if(!R16.fixed)think(R16.plugs[0].mode!==R16.plugs[1].mode
     ?"嗯，一邊還串著。":"嗯，動手吧。",{stay:true});
    sign16FixedCheck();
   },refreshSign16);
  }
 });
});
/* 鍵盤操作等同輕點：直接完成該零件的移動 */
[["#motor14Hit",function(){if(!diagOkOf(14)){diagBlocked();return}
   R14.motorOut=!R14.motorOut;
   animatePosTo(R14.motorPos,R14.motorOut?MOTOR14_PAD:MOTOR14_MOUNT,320,
    function(){car14FixedCheck()},refreshCar14)}],
 ["#battSmall14Hit",function(){if(!diagOkOf(14)){diagBlocked();return}
   if(R14.battState==="big"){think("嗯，位子佔著。",{stay:true});return}
   R14.battState=R14.battState==="small"?"none":"small";
   animatePosTo(R14.smallPos,R14.battState==="small"?BAY14:SMALL14_PAD,320,
    function(){car14FixedCheck()},refreshCar14)}],
 ["#battBig14Hit",function(){if(!diagOkOf(14)){diagBlocked();return}
   if(R14.battState==="small"){think("嗯，位子還佔著。",{stay:true});return}
   R14.battState=R14.battState==="big"?"none":"big";
   animatePosTo(R14.bigPos,R14.battState==="big"?BAY14:BIG14_PAD,320,
    function(){car14FixedCheck()},refreshCar14)}],
 ["#cloth15Hit",function(){if(!diagOkOf(15)){diagBlocked();return}cleanContact15()}],
 ["#screw15Hit",function(){if(!diagOkOf(15)){diagBlocked();return}tightContact15()}]
].forEach(function(cfg){
 $(cfg[0]).addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();cfg[1]();
 });
});
"ab".split("").forEach(function(id,i){
 $("#plugHit16"+id).addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();
  if(!diagOkOf(16)){diagBlocked();return}
  var pl=R16.plugs[i];
  pl.mode=pl.mode==="series"?"parallel":"series";
  animatePosTo(pl.pos,pl.mode==="parallel"?PAR16[i]:SERIES16[i],320,
   function(){
    if(R16.plugs[0].mode!==R16.plugs[1].mode)think("嗯，一邊還串著。",{stay:true});
    sign16FixedCheck();
   },refreshSign16);
 });
});

/* ---- 第十七到十九天設計操作綁定：拖曳只留給放零件（親手拖到
   虛線位歸位、拖回托盤拆下）；接線是點選互連——點一個圓點亮起，
   再點另一個就接上，點電線中間（拆線珠或線身）拆線，點空白
   取消選取；開關裝好後輕點才是試燈；鍵盤 Enter 等同輕點 ---- */
function desRemoveWire(day,wireIdx){
 var cfg=DES_CFG[day],R=designState(day);
 if(S.transitioning||!R.diagOk||R.closed)return;
 if(!R.wires[wireIdx])return;
 ac();
 cfg._selTerm=null;cfg._selWire=null;
 R.wires.splice(wireIdx,1);snd.pop();
 think("嗯，拆下來了。",{stay:true});
 desAfterChange(day);
}
function desTermTap(day,term,termEl){
 var cfg=DES_CFG[day],R=designState(day),key=term.split(":")[0];
 if(S.transitioning)return;
 if(!R.diagOk){think("嗯，先記需求。",{stay:true});nudgeNotebook();return}
 if(R.closed||R.parts[key].inTray)return;
 ac();cfg._selWire=null;
 if(!cfg._selTerm){
  cfg._selTerm=term;snd.pop();refreshDesign(day);
  var hasWire=R.wires.some(function(w){return w.a===term||w.b===term});
  think(hasWire?"嗯，再點另一個圓點接上；點已接的那端拆線。"
   :"嗯，再點另一個圓點接上。",{stay:true});
  return;
 }
 if(cfg._selTerm===term){
  cfg._selTerm=null;snd.pop();refreshDesign(day);
  think("嗯，先不接了。",{stay:true});
  return;
 }
 var from=cfg._selTerm;
 var dupIdx=-1;
 R.wires.forEach(function(w,i){
  if((w.a===from&&w.b===term)||(w.a===term&&w.b===from))dupIdx=i});
 cfg._selTerm=null;
 if(dupIdx>=0){
  /* 兩個已接的圓點再點一次＝拆掉這條線 */
  desRemoveWire(day,dupIdx);
  return;
 }
 desConnect(day,from,term);
}
function bindDesignWireTap(day,bead,wireIdx){
 var dx=0,dy=0;
 bead.addEventListener("pointerdown",function(e){dx=e.clientX;dy=e.clientY});
 bead.addEventListener("pointerup",function(e){
  if(Math.hypot(e.clientX-dx,e.clientY-dy)>16)return;
  desRemoveWire(day,wireIdx);
 });
 /* 鍵盤 Enter／空白觸發的 click（detail 為 0）等同輕點 */
 bead.addEventListener("click",function(e){
  if(e.detail)return;
  desRemoveWire(day,wireIdx);
 });
}
[17,18,19,20].forEach(function(day){
 var cfg=DES_CFG[day];
 buildDesign(day);
 var scene=$(cfg.scene);
 Object.keys(cfg.parts).forEach(function(key){
  var pc=cfg.parts[key],pe=cfg.els.parts[key];
  makeDraggable(pe.hit,scene,{
   canDrag:function(){var R=designState(day);return R.diagOk&&!R.closed},
   onBlocked:function(){if(!designState(day).diagOk){think("嗯，先記需求。",{stay:true});nudgeNotebook()}},
   getPos:function(){return designState(day).parts[key].pos},
   setPos:function(p){
    cfg._dragPart=key;
    designState(day).parts[key].pos=p;refreshDesign(day);
   },
   onTap:function(){
    cfg._dragPart=null;
    var R=designState(day),st=R.parts[key];
    st.pos=st.inTray?{x:st.trayPos.x,y:st.trayPos.y}
     :{x:pc.board.x,y:pc.board.y};
    refreshDesign(day);
    if(pc.kind==="switch"&&!st.inTray)desPress(day,key);
    else if(st.inTray)think("嗯，拖它到虛線位。",{stay:true});
    else tapStill();
   },
   onDrop:function(p){
    cfg._dragPart=null;
    var R=designState(day),st=R.parts[key];
    if(p.y>80){desReturnTray(day,key);return}
    /* 固定虛線位：放開自動歸位，排線通道不被零件擋住 */
    cfg._trayOpen=false;
    st.inTray=false;
    snd.snap();
    animatePosTo(st.pos,{x:pc.board.x,y:pc.board.y},260,
     function(){desAfterChange(day)},
     function(){refreshDesign(day)});
   }
  });
  pe.hit.addEventListener("keydown",function(e){
   if(e.key!=="Enter"&&e.key!==" ")return;
   e.preventDefault();
   var R=designState(day);
   if(!R.diagOk){think("嗯，先記需求。",{stay:true});nudgeNotebook();return}
   if(R.closed)return;
   var st=R.parts[key];
   if(pc.kind==="switch"&&!st.inTray&&!e.altKey){desPress(day,key);return}
   if(st.inTray)desPlaceBoard(day,key);
   else desReturnTray(day,key);
  });
  pe.terms.forEach(function(termEl,idx){
   var term=key+":"+idx,dx=0,dy=0;
   termEl.addEventListener("pointerdown",function(e){
    dx=e.clientX;dy=e.clientY;
   });
   termEl.addEventListener("click",function(e){
    if(e.detail&&Math.hypot(e.clientX-dx,e.clientY-dy)>14)return;
    desTermTap(day,term,termEl);
   });
  });
 });
 /* 點板子空白取消選取；托盤籤／收起的木條展開或收起托盤 */
 cfg.els.panel.addEventListener("pointerdown",function(e){
  if(e.target!==cfg.els.panel||(!cfg._selTerm&&cfg._selWire==null))return;
  cfg._selTerm=null;cfg._selWire=null;snd.pop();refreshDesign(day);
  think("嗯，先不接了。",{stay:true});
 });
 cfg.els.trayTab.addEventListener("click",function(){
  ac();
  var R=designState(day);
  if(Object.keys(cfg.parts).some(function(k){return R.parts[k].inTray})){
   think("嗯，零件還在托盤上，先拖上板。",{stay:true});return;
  }
  cfg._trayOpen=!cfg._trayOpen;snd.pop();refreshDesign(day);
 });
 cfg.els.tray.addEventListener("click",function(){
  if(!$(cfg.scene).classList.contains("trayCollapsed"))return;
  ac();cfg._trayOpen=true;snd.pop();refreshDesign(day);
 });
 cfg.els.removeBtn.addEventListener("click",function(){
  if(cfg._selWire!=null)desRemoveWire(day,cfg._selWire);
 });
 makeDraggable(cfg.els.coverHit,scene,{
  canDrag:function(){return designState(day).diagOk&&!designState(day).closed},
  onBlocked:function(){if(!designState(day).diagOk){think("嗯，先記需求。",{stay:true});nudgeNotebook()}},
  getPos:function(){return designState(day).coverPos},
  setPos:function(p){designState(day).coverPos=p;refreshDesign(day)},
  onTap:function(){closeDesignCover(day)},
  onDrop:function(p){
   if(Math.hypot(p.x-50,p.y-42)<24)closeDesignCover(day);
   else animatePosTo(designState(day).coverPos,{x:12.5,y:9},340,
    function(){refreshDesign(day)},function(){refreshDesign(day)});
  }
 });
 cfg.els.coverHit.addEventListener("keydown",function(e){
  if(e.key!=="Enter"&&e.key!==" ")return;
  e.preventDefault();closeDesignCover(day);
 });
});

/* ---- 第二十天：慶典燈評分結算＋自創設計分享卡 ---- */
function townStarsText(n){return "★★★★★".slice(0,n)+"☆☆☆☆☆".slice(0,5-n)}
function townListHtml(sc){
 return sc.crit.map(function(c){
  return '<li class="'+(c.ok?"":"off")+'"><span>'+c.name+'</span><b>'
   +(c.ok?"★":"☆")+"</b></li>"}).join("");
}
function renderTown20(){
 var sc=townScore20();
 $("#townStars20").textContent=townStarsText(sc.stars);
 $("#townList20").innerHTML=
  '<li><span>慶典燈評分</span><b>'+sc.stars+" / 5</b></li>"+townListHtml(sc)
  +'<li><span>星星幣</span><b>+30</b></li><li><span>小鎮滿意度</span><b>+'+(4+sc.stars)+'</b></li>'
  +'<li><span>發現卡</span><b>換你設計了</b></li>';
 return sc;
}
/* 分享卡電路圖：走線直接用設計板的排線（玩家怎麼接就怎麼畫），
   底色用淺色，紅線黑線都看得見；零件是向量圖，存成圖片也不會缺 */
function shareDiagramSvg(){
 var cfg=DES_CFG[20],W=760,H=620;
 var out=cDefs("shr")+'<rect x="30" y="66" width="710" height="400" fill="#fbf1d8"/>'
  +'<path d="'+Array.from({length:17},function(_,i){return "M"+(50+i*42)+" 66V466"}).join("")
  +Array.from({length:9},function(_,i){return "M30 "+(90+i*42)+"H740"}).join("")+'" stroke="#eadbb4" stroke-width="1.5" fill="none"/>';
 var keys=Object.keys(cfg.parts).filter(function(k){return !R20.parts[k].inTray});
 if(!keys.length)return out+'<text x="385" y="275" text-anchor="middle" font-size="30" font-weight="900" fill="#7d5a20">完成第 20 天，這裡會畫出你的設計</text>';
 var routes=desRouteAll(20,W,H).routes;
 var both=desEvaluate(20,{swA:true,swB:true});
 function at(k){var p=R20.parts[k].pos;return{x:p.x/100*W,y:p.y/100*H}}
 keys.forEach(function(k){
  if(cfg.parts[k].kind==="lamp"&&both.lampRatio[k]>.3){var c=at(k);
   out+='<circle cx="'+c.x+'" cy="'+(c.y-16)+'" r="66" fill="#ffd65c" opacity=".45"/><circle cx="'+c.x+'" cy="'+(c.y-16)+'" r="48" fill="#ffe28a" opacity=".7"/>'}
 });
 R20.wires.forEach(function(w,i){if(routes[i])out+=cWire(routes[i].d,w.color,7)});
 keys.forEach(function(k){
  var pc=cfg.parts[k],c=at(k),g='<g transform="translate('+c.x.toFixed(1)+" "+c.y.toFixed(1)+')">';
  if(pc.kind==="lamp")out+=g+'<rect x="-40" y="42" width="80" height="13" rx="5" fill="#d9a94e" stroke="#7a5d14" stroke-width="2.5"/>'
   +'<path d="M-13 14H13L11 44H-11Z" fill="#d9a94e" stroke="#7a5d14" stroke-width="2.5"/><path d="M-12 24H12M-12 33H12" stroke="#7a5d14" stroke-width="2.5"/>'
   +'<circle cy="-16" r="33" fill="#fff3b8" stroke="#a97c2c" stroke-width="3.5"/><path d="M-10 13L-6-10L0 4L6-10L10 13" fill="none" stroke="#e08a1e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>';
  else if(pc.kind==="battery")out+=g+[-24,24].map(function(x){return '<rect x="'+(x-9)+'" y="-61" width="18" height="10" rx="3" fill="#c7ccd0" stroke="#7d8489" stroke-width="2"/><rect x="'+(x-22)+'" y="-52" width="44" height="106" rx="8" fill="#f7c92e" stroke="#8a6414" stroke-width="3"/><rect x="'+(x-22)+'" y="-52" width="44" height="17" rx="7" fill="#e8892b"/>'}).join("")
   +'<text y="-10" text-anchor="middle" font-size="34" font-weight="900" fill="#43301f">＋</text><text y="44" text-anchor="middle" font-size="34" font-weight="900" fill="#43301f">－</text></g>';
  else if(pc.kind==="fuse")out+=g+'<rect x="-50" y="-15" width="24" height="30" rx="5" fill="#c7ccd0" stroke="#7d8489" stroke-width="3"/><rect x="26" y="-15" width="24" height="30" rx="5" fill="#c7ccd0" stroke="#7d8489" stroke-width="3"/><rect x="-28" y="-12" width="56" height="24" rx="6" fill="#dff1ef" stroke="#7fa9a5" stroke-width="3"/><path d="M-26 0H26" stroke="#8a6420" stroke-width="3.5"/></g>';
  else out+=g+'<rect x="-52" y="-6" width="104" height="12" rx="5" fill="#d9a94e" stroke="#7a5d14" stroke-width="2"/><rect x="-39" y="-29" width="78" height="58" rx="12" fill="#b8321f" stroke="#6d1a0e" stroke-width="3.5"/><rect x="-23" y="-18" width="46" height="21" rx="7" fill="#fff6e0"/></g>';
  var ly=c.y+(pc.kind==="lamp"?82:pc.kind==="battery"?84:52);
  out+='<g transform="translate('+c.x.toFixed(1)+" "+ly.toFixed(1)+')"><rect x="'+(-pc.label.length*11.5-9)+'" y="-20" width="'+(pc.label.length*23+18)+'" height="28" rx="14" fill="#fffaf0" stroke="#d9b878" stroke-width="2"/>'
   +'<text text-anchor="middle" y="1.5" font-size="21" font-weight="900" fill="#43301f" font-family="\'Noto Sans TC\',\'Microsoft JhengHei\',\'PingFang TC\',sans-serif">'+pc.label+"</text></g>";
 });
 return out;
}
/* 第 20 天的設計跟著進度一起存，重開後設計卡還在 */
function designPack(){
 var p={};Object.keys(R20.parts).forEach(function(k){var q=R20.parts[k];p[k]=q.inTray?0:[Math.round(q.pos.x*10)/10,Math.round(q.pos.y*10)/10]});
 return{p:p,w:R20.wires.map(function(w){return[w.a,w.b,w.color]})};
}
function designUnpack(d){
 if(!d||!d.p||!Array.isArray(d.w))return;
 var ok=function(t){var m=/^(\w+):([01])$/.exec(t);return m&&R20.parts[m[1]]};
 Object.keys(R20.parts).forEach(function(k){if(Array.isArray(d.p[k])){R20.parts[k].inTray=false;R20.parts[k].pos={x:+d.p[k][0]||50,y:+d.p[k][1]||50}}});
 R20.wires=d.w.filter(function(w){return ok(w[0])&&ok(w[1])}).slice(0,24).map(function(w){return{a:w[0],b:w[1],color:WIRE_COL[w[2]]?w[2]:"red"}});
 designFixedCheck(20);
}
function renderShareCard(){
 var sc=renderTown20();
 var name=($("#shareName").value||"").trim()||"我的慶典燈";
 $("#shareTitle").textContent=name;
 $("#shareStars").textContent=townStarsText(sc.stars);
 $("#shareScore").textContent="慶典燈評分 "+sc.stars+" / 5";
 $("#shareSvg").innerHTML=shareDiagramSvg();
 $("#shareList").innerHTML=townListHtml(sc);
 return sc;
}
function openShareCard(){
 snd.pop();$("#shareMsg").textContent="";
 renderShareCard();
 $("#shareOverlay").classList.add("show");
}
function closeShareCard(){snd.pop();$("#shareOverlay").classList.remove("show")}
$("#shareClose").addEventListener("click",closeShareCard);
$("#settleShareBtn20").addEventListener("click",openShareCard);
$("#shareName").addEventListener("input",function(){
 $("#shareTitle").textContent=(this.value||"").trim()||"我的慶典燈";
});
function shareText(){
 var sc=townScore20();
 var name=($("#shareName").value||"").trim()||"我的慶典燈";
 return "【玩具修復師・我的設計】"+name+"\n慶典燈評分 "+sc.stars+" / 5 "
  +townStarsText(sc.stars)+"\n"
  +sc.crit.map(function(c){return (c.ok?"★ ":"☆ ")+c.name}).join("\n");
}
$("#shareCopy").addEventListener("click",function(){
 var txt=shareText(),msg=$("#shareMsg");
 function done(){msg.textContent="複製好了，貼給朋友看吧。"}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(txt).then(done,function(){fallback()});
 }else fallback();
 function fallback(){
  var ta=document.createElement("textarea");
  ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";
  document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");done()}
  catch(e){msg.textContent="複製不了，長按卡片截圖也可以。"}
  document.body.removeChild(ta);
 }
});
/* 存成圖片：用 canvas 重畫一張卡（圖、星、五項），下載 PNG 分享 */
$("#shareDownload").addEventListener("click",function(){
 var sc=renderShareCard();
 var name=($("#shareName").value||"").trim()||"我的慶典燈";
 var cv=document.createElement("canvas");cv.width=900;cv.height=1180;
 var g=cv.getContext("2d");
 g.fillStyle="#f7e8c8";g.fillRect(0,0,900,1180);
 g.strokeStyle="#a97c2c";g.lineWidth=10;g.strokeRect(24,24,852,1132);
 g.textAlign="center";g.fillStyle="#8a5f1f";
 g.font="900 34px 'Noto Sans TC',sans-serif";
 g.fillText("玩 具 修 復 師 ・ 我 的 設 計",450,96);
 g.fillStyle="#43301f";g.font="900 64px 'Noto Serif TC',serif";
 g.fillText(name.slice(0,12),450,178);
 g.fillStyle="#e08a1e";g.font="64px sans-serif";
 g.fillText(townStarsText(sc.stars),450,256);
 g.fillStyle="#43301f";g.font="900 36px 'Noto Sans TC',sans-serif";
 g.fillText("慶典燈評分 "+sc.stars+" / 5",450,312);
 /* 電路圖區：和卡片上同一張圖 */
 loadImg("data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1520" height="856" viewBox="30 66 710 400">'+shareDiagramSvg()+"</svg>")).then(function(im){
 g.drawImage(im,70,350,760,428);
 g.strokeStyle="#a97c2c";g.lineWidth=5;g.strokeRect(70,350,760,428);
 g.textAlign="left";g.font="700 34px 'Noto Sans TC',sans-serif";
 sc.crit.forEach(function(c,i){
  var y=842+i*54;
  g.fillStyle=c.ok?"#43301f":"#9a8a68";
  g.fillText(c.name,110,y);
  g.textAlign="right";g.fillStyle=c.ok?"#e08a1e":"#9a8a68";
  g.fillText(c.ok?"★":"☆",800,y);g.textAlign="left";
 });
 g.textAlign="center";g.fillStyle="#8a5f1f";
 g.font="700 28px 'Noto Sans TC',sans-serif";
 g.fillText("自己設計，亮、安全、好開關",450,1128);
 var msg=$("#shareMsg");
 function save(url){
  var a=document.createElement("a");
  a.href=url;a.download=name+".png";
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  msg.textContent="圖片存好了，分享給朋友看吧。";
 }
 if(cv.toBlob)cv.toBlob(function(blob){
  if(blob)save(URL.createObjectURL(blob));
  else save(cv.toDataURL("image/png"));
 },"image/png");
 else save(cv.toDataURL("image/png"));
 });
});
/* ---- 拖開整個外殼（第六到十三天）：外殼跟著手指走，
   拖過門檻就拆開停放左上（或合回去）；輕點也開合，鍵盤同輕點 ---- */
var shellDrag=null,shellSuppressClick=0;
[["#houseCoverHit","#benchHouse",toggleHouseCover,["#switchAHit6"]],
 ["#fuseCoverHit7","#benchSign",toggleFuseCover7,["#signSwitchHit7"]],
 ["#radio8CoverHit","#benchRadio8",toggleCover8,["#radio8BodyHit","#radio8KnobHit"]],
 ["#car9CoverHit","#benchCar9",toggleCover9,["#switch9Hit"]],
 ["#musicCoverHit","#benchMusic",toggleCover10,["#musicSwitchHit"]],
 ["#starCoverHit","#benchStar",toggleCover11,["#switchA11Hit","#switchB11Hit"]],
 ["#sign12CoverHit","#benchSign12",toggleCover12,["#signSwitchHit12"]],
 ["#shopCoverHit","#benchShopSign",toggleCover13,["#shopSwitchHit13"]],
 ["#car14CoverHit","#benchCar14",toggleCover14,["#switch14Hit"]],
 ["#radio15CoverHit","#benchRadio15",toggleCover15,["#radio15BodyHit","#radio15KnobHit"]],
 ["#sign16CoverHit","#benchSign16",toggleCover16,["#signSwitchHit16"]]].forEach(function(cfg){
 var hit=$(cfg[0]),scene=$(cfg[1]);
 var dragHits=[hit].concat(cfg[3].map(function(sel){return $(sel)}));
 dragHits.forEach(function(hit){
 hit.addEventListener("pointerdown",function(e){
  if(S.transitioning)return;
  shellDrag={hit:hit,scene:scene,sx:e.clientX,sy:e.clientY,moved:0};
  try{hit.setPointerCapture(e.pointerId)}catch(err){}
 });
 hit.addEventListener("pointermove",function(e){
  if(!shellDrag||shellDrag.hit!==hit)return;
  var dx=e.clientX-shellDrag.sx,dy=e.clientY-shellDrag.sy;
  shellDrag.moved=Math.max(shellDrag.moved,Math.hypot(dx,dy));
  if(shellDrag.moved<6)return;
  scene.classList.add("shellDragging");
  scene.style.setProperty("--shX",dx/(window.__k||1)+"px");
  scene.style.setProperty("--shY",dy/(window.__k||1)+"px");
  hideThoughtGhost(true);
 });
 function shellEnd(){
  if(!shellDrag||shellDrag.hit!==hit)return;
  var d=shellDrag;shellDrag=null;
  scene.classList.remove("shellDragging");
  scene.style.setProperty("--shX","0px");
  scene.style.setProperty("--shY","0px");
  hideThoughtGhost(false);
  if(d.moved>36){shellSuppressClick=Date.now();cfg[2]()}
 }
 hit.addEventListener("pointerup",shellEnd);
 hit.addEventListener("pointercancel",shellEnd);
 });
 scene.addEventListener("click",function(e){
  if(dragHits.indexOf(e.target)>=0&&Date.now()-shellSuppressClick<400){
   e.stopPropagation();e.preventDefault();
  }
 },true);
});

/* ================= 跳關機制（檢查用） =================
   右上角小按鈕開選單，兩段式一屏放完：先選天數格、再選階段四顆；
   每一天四個階段：
   開店 / 維修 / 交件 / 結算。跳關先清舊流程計時器並完整重置狀態，
   不影響正常流程；爺爺筆記解鎖只往上補到該天應有進度、永不降低。
   之後新增天數只要在 JUMP_DAYS 加一筆，選單自動長出來。 */
function freshS(day){
 return{day:day,phase:"chime"+(day===1?"":day),
  asked:{},asked2:{},asked3:{},asked4:{},asked5:{},asked6:{},asked7:{},
  asked8:{},asked9:{},asked10:{},asked11:{},asked12:{},asked13:{},
  asked14:{},asked15:{},asked16:{},asked17:{},asked18:{},asked19:{},asked20:{},
  clues:[],log:[],
  done:false,settled:false,discoverySeen:false,
  done2:false,settled2:false,discoverySeen2:false,
  done3:false,settled3:false,discoverySeen3:false,
  done4:false,settled4:false,discoverySeen4:false,
  done5:false,settled5:false,discoverySeen5:false,
  done6:false,settled6:false,discoverySeen6:false,
  done7:false,settled7:false,discoverySeen7:false,
  done8:false,settled8:false,discoverySeen8:false,
  done9:false,settled9:false,discoverySeen9:false,
  done10:false,settled10:false,discoverySeen10:false,
  done11:false,settled11:false,discoverySeen11:false,
  done12:false,settled12:false,discoverySeen12:false,
  done13:false,settled13:false,discoverySeen13:false,
  done14:false,settled14:false,discoverySeen14:false,
  done15:false,settled15:false,discoverySeen15:false,
  done16:false,settled16:false,discoverySeen16:false,
  done17:false,settled17:false,discoverySeen17:false,
  done18:false,settled18:false,discoverySeen18:false,
  done19:false,settled19:false,discoverySeen19:false,
  done20:false,settled20:false,discoverySeen20:false,
  transitioning:false};
}
function freshRepairStates(){
 R={triedSwitch:false,rattles:0,headT:0,headOpen:false,diagOk:false,holdZoom:false,
  wired:false,lit:false,closed:false,handle:{x:330,y:168}};
 R2={triedKnob:false,shook:false,coverT:0,coverOpen:false,diagOk:false,flipped:false,
  battState:"inRev",battPos:{x:575,y:617},battRot:0,fixed:false,playing:false,closed:false};
 R3={triedSwitch:false,shellT:0,shellOpen:false,diagOk:false,
  redPos:{x:180,y:138},blackPos:{x:292,y:258},redSep:false,blackSep:false,
  redTaped:false,blackTaped:false,fixed:false,tested:false,running:false,closed:false,
  battOut:false,battPos:{x:338,y:200},
  tapePos:{x:235,y:486},tapeParked:true};
 R4={triedSwitch:false,shellT:0,shellOpen:false,diagOk:false,
  wirePos:{x:248,y:548},wirePlaced:false,screwPos:{x:240,y:640},screwParked:true,
  screwAngle:24,fixed:false,lit:false,closed:false};
 R5={triedSwitch:false,shook:false,capOpen:false,diagOk:false,
  battState:"oldIn",battFlipped:false,battPos:{x:24.3,y:51.8},lit:"off",closed:false};
 R6={triedA:false,coverOpen:false,diagOk:false,plugMoved:false,switchBIn:false,
  fixed:false,onA:false,onB:false,testA:false,testB:false,closed:false,
  plugPos:{x:PLUG6_HOME.x,y:PLUG6_HOME.y},switchBPos:{x:SWITCH_B6_PAD.x,y:SWITCH_B6_PAD.y}};
 R7={triedSwitch:false,coverOpen:false,diagOk:false,plugCMoved:false,plugDMoved:false,
  fuseIn:false,fixed:false,tested:false,lit:false,closed:false,
  plugCPos:{x:PLUG7.cHome.x,y:PLUG7.cHome.y},plugDPos:{x:PLUG7.dHome.x,y:PLUG7.dHome.y},
  fusePos:{x:FUSE7_PAD.x,y:FUSE7_PAD.y}};
 R8={triedKnob:false,tapped:false,coverOpen:false,diagOk:false,revealed:false,
  cut:false,joined:false,fixed:false,tested:false,playing:false,closed:false,wiggle:0,
  wirePos:{x:BREAK8.x,y:BREAK8.y},scissorsPos:{x:SCISSORS8_PAD.x,y:SCISSORS8_PAD.y},
  tapePos:{x:TAPE8_PAD.x,y:TAPE8_PAD.y}};
 R9={triedSwitch:false,coverOpen:false,diagOk:false,bulbOut:false,bulbIn:false,
  fixed:false,tested:false,lit:false,closed:false,
  burntPos:{x:SOCKET9.x,y:SOCKET9.y},sparePos:{x:SPARE9_PAD.x,y:SPARE9_PAD.y}};
 R10={triedSwitch:false,coverOpen:false,diagOk:false,battOut:false,battIn:false,
  wireOn:false,tight:false,fixed:false,tested:false,playing:false,closed:false,
  oldBattPos:{x:BAY10.x,y:BAY10.y},newBattPos:{x:NEW10_PAD.x,y:NEW10_PAD.y},
  ringPos:{x:RING10_HOME.x,y:RING10_HOME.y},screwPos:{x:SCREW10_PAD.x,y:SCREW10_PAD.y}};
 R11={triedA:false,triedB:false,coverOpen:false,diagOk:false,lugA:false,lugB:false,
  fixed:false,onA:false,onB:false,testA:false,testB:false,closed:false,
  lugAPos:{x:LUG11.aHome.x,y:LUG11.aHome.y},lugBPos:{x:LUG11.bHome.x,y:LUG11.bHome.y}};
 R12={triedSwitch:false,coverOpen:false,diagOk:false,fuseIn:false,fuseBurnt:false,
  fixed:false,tested:false,lit:false,closed:false,fusePos:{x:FUSE12_PAD.x,y:FUSE12_PAD.y},
  plugs:PLUG12_A.map(function(p,i){return{circuit:"A",slot:i,pos:{x:p.x,y:p.y}}})};
 R13={triedSwitch:false,coverOpen:false,diagOk:false,fuseIn:false,
  bulbOut:false,bulbIn:false,wireOn:false,fixed:false,tested:false,lit:false,closed:false,
  burntPos:{x:SOCKET13.x,y:SOCKET13.y},sparePos:{x:SPARE13_PAD.x,y:SPARE13_PAD.y},
  ringPos:{x:RING13_HOME.x,y:RING13_HOME.y},fusePos:{x:FUSE13_PAD.x,y:FUSE13_PAD.y}};
 R14={triedSwitch:false,coverOpen:false,diagOk:false,motorOut:false,battState:"small",
  fixed:false,tested:false,running:false,closed:false,
  motorPos:{x:MOTOR14_MOUNT.x,y:MOTOR14_MOUNT.y},
  smallPos:{x:BAY14.x,y:BAY14.y},bigPos:{x:BIG14_PAD.x,y:BIG14_PAD.y}};
 R15={triedKnob:false,tapped:false,coverOpen:false,diagOk:false,cleaned:false,tight:false,
  fixed:false,tested:false,playing:false,closed:false,
  clothPos:{x:CLOTH15_PAD.x,y:CLOTH15_PAD.y},screwPos:{x:SCREW15_PAD.x,y:SCREW15_PAD.y}};
 R16={triedSwitch:false,coverOpen:false,diagOk:false,fixed:false,tested:false,
  lit:false,closed:false,
  plugs:SERIES16.map(function(p){return{mode:"series",pos:{x:p.x,y:p.y}}})};
 R17=freshDesign(17);R18=freshDesign(18);R19=freshDesign(19);R20=freshDesign(20);
}
var JUMP_DAYS=[
 {day:1,who:"xiaoman",guest:"小滿",item:"#torchBtn",litCls:["placed","lit"],
  askedKey:"asked",questions:QUESTIONS,deliver:deliver,
  morning:"這是爺爺的店。他不在了，我答應過他，開到慶典那天。……就二十天。搖風鈴，開店吧。",
  askLine:"我的手電筒不亮了……明天要露營，拜託你看看！",
  deliverLine:"合好了，燈還亮著。",deliverChoice:"把手電筒推回去給小滿",
  settleLine:"第一天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.6s",
  applyFixed:function(){R.triedSwitch=true;R.rattles=1;R.diagOk=true;R.wired=true;
   R.lit=true;R.closed=true;R.headOpen=false;R.headT=0;R.handle={x:357,y:80}},
  isFixed:function(){return R.wired&&R.lit&&R.closed}},
 {day:2,who:"granny",guest:"陳奶奶",item:"#radioBtn",litCls:["placed","playing"],
  askedKey:"asked2",questions:QUESTIONS2,deliver:deliver2,
  morning:"第二天早上。昨天那孩子抱著手電筒，笑得好開心。……還有十九天。搖風鈴，開店。",
  askLine:"這台收音機不響了。每天早上聽晨間節目，今天一點聲音都沒有。",
  deliverLine:"修好了，聲音回來了。",deliverChoice:"把收音機推回去給陳奶奶",
  settleLine:"第二天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.8s",
  applyFixed:function(){R2.triedKnob=true;R2.shook=true;R2.diagOk=true;R2.fixed=true;
   R2.playing=true;R2.closed=true;R2.coverOpen=false;R2.coverT=0;R2.flipped=false;
   R2.battState="inOk";R2.battPos={x:575,y:617};R2.battRot=180},
  isFixed:function(){return R2.fixed&&R2.playing&&R2.closed}},
 {day:3,who:"azhe",guest:"阿哲",item:"#carBtn",litCls:["placed"],
  askedKey:"asked3",questions:QUESTIONS3,deliver:deliver3,
  morning:"第三天早上。買新的不是比較快嗎？爺爺怎麼每天都在修這些。搖風鈴，開店。",
  askLine:"我把哥哥送的玩具車弄冒煙了。拜託你看看，別讓我哥知道。",
  deliverLine:"修好了，輪子轉得很順。",deliverChoice:"把玩具車推回去給阿哲",
  settleLine:"第三天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.45s",
  applyFixed:function(){R3.triedSwitch=true;R3.diagOk=true;R3.shellOpen=false;R3.shellT=0;
   R3.redSep=true;R3.blackSep=true;R3.redTaped=true;R3.blackTaped=true;
   R3.redPos={x:176,y:118};R3.blackPos={x:296,y:276};
   R3.battOut=true;R3.battPos={x:440,y:335};
   R3.fixed=true;R3.tested=true;R3.running=false;R3.closed=true},
  isFixed:function(){return R3.fixed&&R3.tested&&R3.closed&&R3.battOut}},
 {day:4,who:"laowu",guest:"老吳",item:"#lampBtn",litCls:["placed","lit"],
  askedKey:"asked4",questions:QUESTIONS4,deliver:deliver4,
  morning:"第四天早上。爺爺的筆記，字歪歪的，每一條都寫得好仔細。搖風鈴，開店。",
  askLine:"這盞工作燈跟了我二十年。昨晚按開關，沒反應了。",
  deliverLine:"修好了，燈亮了。",deliverChoice:"把工作燈推回去給老吳",
  settleLine:"第四天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.7s",
  applyFixed:function(){R4.triedSwitch=true;R4.diagOk=true;R4.shellOpen=false;R4.shellT=0;
   R4.wirePlaced=true;R4.wirePos={x:292,y:528};R4.fixed=true;R4.lit=true;R4.closed=true},
  isFixed:function(){return R4.fixed&&R4.lit&&R4.closed}},
 {day:5,who:"xiaoman",guest:"小滿",item:"#torchBtn",litCls:["placed","lit"],
  askedKey:"asked5",questions:QUESTIONS5,deliver:deliver5,
  morning:DAY_NEW[5].morning,askLine:DAY_NEW[5].askLine,
  deliverLine:"修好了，這次真的亮。",deliverChoice:DAY_NEW[5].deliverChoice,
  settleLine:"第五天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.6s",
  applyFixed:function(){R5.triedSwitch=true;R5.shook=true;R5.diagOk=true;R5.capOpen=false;
   R5.battState="inOk";R5.battFlipped=true;R5.lit="bright";R5.closed=true},
  isFixed:function(){return R5.battState==="inOk"&&R5.lit==="bright"&&R5.closed}},
 {day:6,who:"laowu",guest:"老吳",item:"#houseBtn",litCls:["placed","lit"],
  askedKey:"asked6",questions:QUESTIONS6,deliver:deliver6,
  morning:DAY_NEW[6].morning,askLine:DAY_NEW[6].askLine,
  deliverLine:"修好了，兩房各開各的。",deliverChoice:DAY_NEW[6].deliverChoice,
  settleLine:"第六天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.7s",
  applyFixed:function(){R6.triedA=true;R6.diagOk=true;R6.coverOpen=false;
   R6.plugMoved=true;R6.plugPos={x:PLUG6_TARGET.x,y:PLUG6_TARGET.y};
   R6.switchBIn=true;R6.switchBPos={x:SWITCH_B6_SLOT.x,y:SWITCH_B6_SLOT.y};
   R6.fixed=true;R6.onA=true;R6.onB=true;R6.testA=true;R6.testB=true;R6.closed=true},
  isFixed:function(){return R6.fixed&&R6.testA&&R6.testB&&R6.closed}},
 {day:7,who:"aguo",guest:"阿國",item:"#signBtn",litCls:["placed","lit"],
  askedKey:"asked7",questions:QUESTIONS7,deliver:deliver7,
  morning:DAY_NEW[7].morning,askLine:DAY_NEW[7].askLine,
  deliverLine:"修好了，今晚可以開攤了。",deliverChoice:DAY_NEW[7].deliverChoice,
  settleLine:"第七天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.55s",
  applyFixed:function(){R7.triedSwitch=true;R7.diagOk=true;R7.coverOpen=false;
   R7.plugCMoved=true;R7.plugCPos={x:PLUG7.cTarget.x,y:PLUG7.cTarget.y};
   R7.plugDMoved=true;R7.plugDPos={x:PLUG7.dTarget.x,y:PLUG7.dTarget.y};
   R7.fuseIn=true;R7.fixed=true;R7.tested=true;R7.lit=true;R7.closed=true},
  isFixed:function(){return R7.fixed&&R7.tested&&R7.closed}},
 {day:8,who:"granny",guest:"陳奶奶",item:"#radioBtn",litCls:["placed","playing"],
  askedKey:"asked8",questions:QUESTIONS8,deliver:deliver8,
  morning:DAY_NEW[8].morning,askLine:DAY_NEW[8].askLine,
  deliverLine:"修好了，聲音穩了。這次，我多聽了一會兒。",deliverChoice:DAY_NEW[8].deliverChoice,
  settleLine:"第八天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.8s",
  applyFixed:function(){R8.triedKnob=true;R8.tapped=true;R8.diagOk=true;R8.coverOpen=false;
   R8.revealed=true;R8.cut=true;R8.joined=true;R8.fixed=true;R8.tested=true;
   R8.playing=true;R8.closed=true;R8.wirePos={x:BREAK8.x,y:BREAK8.y}},
  isFixed:function(){return R8.fixed&&R8.tested&&R8.closed}},
 {day:9,who:"azhe",guest:"阿哲",item:"#carBtn",litCls:["placed","brother","lit"],
  askedKey:"asked9",questions:QUESTIONS9,deliver:deliver9,
  morning:DAY_NEW[9].morning,askLine:DAY_NEW[9].askLine,
  deliverLine:"修好了，車燈亮了。",deliverChoice:DAY_NEW[9].deliverChoice,
  settleLine:"第九天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.45s",
  applyFixed:function(){R9.triedSwitch=true;R9.diagOk=true;R9.coverOpen=false;
   R9.bulbOut=true;R9.burntPos={x:BURNT9_PAD.x,y:BURNT9_PAD.y};
   R9.bulbIn=true;R9.sparePos={x:SOCKET9.x,y:SOCKET9.y};
   R9.fixed=true;R9.tested=true;R9.lit=true;R9.closed=true},
  isFixed:function(){return R9.fixed&&R9.tested&&R9.closed}},
 {day:10,who:"guest",guest:"神秘客人",item:"#musicboxBtn",litCls:["placed","playing"],
  askedKey:"asked10",questions:QUESTIONS10,deliver:deliver10,
  morning:DAY_NEW[10].morning,askLine:DAY_NEW[10].askLine,
  deliverLine:"修好了，是這個聲音嗎？",deliverChoice:DAY_NEW[10].deliverChoice,
  settleLine:"第十天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.9s",
  applyFixed:function(){R10.triedSwitch=true;R10.diagOk=true;R10.coverOpen=false;
   R10.battOut=true;R10.oldBattPos={x:OLD10_PAD.x,y:OLD10_PAD.y};
   R10.battIn=true;R10.newBattPos={x:BAY10.x,y:BAY10.y};
   R10.wireOn=true;R10.ringPos={x:TERM10.x,y:TERM10.y};R10.tight=true;
   R10.fixed=true;R10.tested=true;R10.playing=true;R10.closed=true},
  isFixed:function(){return R10.fixed&&R10.tested&&R10.closed}},
 {day:11,who:"xiaoman",guest:"小滿",item:"#starBtn",litCls:["placed","lit"],
  askedKey:"asked11",questions:QUESTIONS11,deliver:deliver11,
  morning:DAY_NEW[11].morning,askLine:DAY_NEW[11].askLine,
  deliverLine:"做好了，門口床邊都能開關。",deliverChoice:DAY_NEW[11].deliverChoice,
  settleLine:"第十一天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.6s",
  applyFixed:function(){R11.triedA=true;R11.triedB=true;R11.diagOk=true;R11.coverOpen=false;
   R11.lugA=true;R11.lugAPos={x:LUG11.aTarget.x,y:LUG11.aTarget.y};
   R11.lugB=true;R11.lugBPos={x:LUG11.bTarget.x,y:LUG11.bTarget.y};
   R11.fixed=true;R11.onA=true;R11.onB=false;R11.testA=true;R11.testB=true;R11.closed=true},
  isFixed:function(){return R11.fixed&&R11.testA&&R11.testB&&R11.closed}},
 {day:12,who:"aguo",guest:"阿國",item:"#signBtn",litCls:["placed","lit"],
  askedKey:"asked12",questions:QUESTIONS12,deliver:deliver12,
  morning:DAY_NEW[12].morning,askLine:DAY_NEW[12].askLine,
  deliverLine:"設計好了，三串一路、三串二路，保險絲也裝了。",deliverChoice:DAY_NEW[12].deliverChoice,
  settleLine:"第十二天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.55s",
  applyFixed:function(){R12.triedSwitch=true;R12.diagOk=true;R12.coverOpen=false;
   R12.plugs.forEach(function(pl,i){
    if(i<3){pl.circuit="A";pl.slot=i;pl.pos={x:PLUG12_A[i].x,y:PLUG12_A[i].y}}
    else{pl.circuit="B";pl.slot=i-3;pl.pos={x:PLUG12_B[i-3].x,y:PLUG12_B[i-3].y}}});
   R12.fuseIn=true;R12.fixed=true;R12.tested=true;R12.lit=true;R12.closed=true},
  isFixed:function(){return R12.fixed&&R12.tested&&R12.closed&&countB12()===3}},
 {day:13,who:"guest",guest:"鈴伯",item:"#shopSignBtn",litCls:["placed","lit"],
  askedKey:"asked13",questions:QUESTIONS13,deliver:deliver13,
  morning:DAY_NEW[13].morning,askLine:DAY_NEW[13].askLine,
  deliverLine:"修好了，招牌亮了。",deliverChoice:DAY_NEW[13].deliverChoice,
  settleLine:"第十三天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.9s",
  applyFixed:function(){R13.triedSwitch=true;R13.diagOk=true;R13.coverOpen=false;
   R13.fuseIn=true;R13.bulbOut=true;R13.burntPos={x:BURNT13_PAD.x,y:BURNT13_PAD.y};
   R13.bulbIn=true;R13.sparePos={x:SOCKET13.x,y:SOCKET13.y};
   R13.wireOn=true;R13.ringPos={x:TERM13.x,y:TERM13.y};
   R13.fixed=true;R13.tested=true;R13.lit=true;R13.closed=true},
  isFixed:function(){return R13.fixed&&R13.tested&&R13.closed}},
 {day:14,who:"azhe",guest:"阿哲",item:"#carBtn",litCls:["placed","lit"],
  askedKey:"asked14",questions:QUESTIONS14,deliver:deliver14,
  morning:DAY_NEW[14].morning,askLine:DAY_NEW[14].askLine,
  deliverLine:"換上大電池了，兩個馬達都留著，跑得快也跑得久。",
  deliverChoice:DAY_NEW[14].deliverChoice,
  settleLine:"第十四天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.45s",
  applyFixed:function(){R14.triedSwitch=true;R14.diagOk=true;R14.coverOpen=false;
   R14.motorOut=false;R14.motorPos={x:MOTOR14_MOUNT.x,y:MOTOR14_MOUNT.y};
   R14.battState="big";R14.smallPos={x:SMALL14_PAD.x,y:SMALL14_PAD.y};
   R14.bigPos={x:BAY14.x,y:BAY14.y};
   R14.fixed=true;R14.tested=true;R14.running=true;R14.closed=true},
  isFixed:function(){return R14.fixed&&R14.tested&&R14.closed}},
 {day:15,who:"granny",guest:"陳奶奶",item:"#radioBtn",litCls:["placed","playing"],
  askedKey:"asked15",questions:QUESTIONS15,deliver:deliver15,
  morning:DAY_NEW[15].morning,askLine:DAY_NEW[15].askLine,
  deliverLine:"修好了，接點清乾淨又扭緊，聲音回來了。",
  deliverChoice:DAY_NEW[15].deliverChoice,
  settleLine:"第十五天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.8s",
  applyFixed:function(){R15.triedKnob=true;R15.tapped=true;R15.diagOk=true;R15.coverOpen=false;
   R15.cleaned=true;R15.tight=true;R15.fixed=true;R15.tested=true;
   R15.playing=true;R15.closed=true},
  isFixed:function(){return R15.fixed&&R15.tested&&R15.closed}},
 {day:16,who:"laowu",guest:"老吳",item:"#signBtn",litCls:["placed","lit"],
  askedKey:"asked16",questions:QUESTIONS16,deliver:deliver16,
  morning:DAY_NEW[16].morning,askLine:DAY_NEW[16].askLine,
  deliverLine:"改好了，兩串各走各的路，兩邊一樣亮。",
  deliverChoice:DAY_NEW[16].deliverChoice,
  settleLine:"第十六天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.7s",
  applyFixed:function(){R16.triedSwitch=true;R16.diagOk=true;R16.coverOpen=false;
   R16.plugs=PAR16.map(function(p){return{mode:"parallel",pos:{x:p.x,y:p.y}}});
   R16.fixed=true;R16.tested=true;R16.lit=true;R16.closed=true},
  isFixed:function(){return R16.fixed&&R16.tested&&R16.closed}},
 {day:17,who:"xiaoman",guest:"小滿",item:"#starBtn",litCls:["placed","lit"],
  askedKey:"asked17",questions:QUESTIONS17,deliver:deliver17,
  morning:DAY_NEW[17].morning,askLine:DAY_NEW[17].askLine,
  deliverLine:"設計好了，一顆電池剛剛好，開關在床邊。",
  deliverChoice:DAY_NEW[17].deliverChoice,
  settleLine:"第十七天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.6s",
  applyFixed:function(){designSetup(17,
   {battA:{x:18,y:42},lamp:{x:54,y:34},sw:{x:81,y:47}},
   [["battA:0","sw:0","red"],["sw:1","lamp:0","red"],["lamp:1","battA:1","black"]],
   {on:true,tested:true,closed:true})},
  isFixed:function(){return R17.fixed&&R17.tested&&R17.closed}},
 {day:18,who:"aguo",guest:"阿國",item:"#signBtn",litCls:["placed","lit"],
  askedKey:"asked18",questions:QUESTIONS18,deliver:deliver18,
  morning:DAY_NEW[18].morning,askLine:DAY_NEW[18].askLine,
  deliverLine:"設計好了，兩盞各走各的路，各開各的。",
  deliverChoice:DAY_NEW[18].deliverChoice,
  settleLine:"第十八天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.55s",
  applyFixed:function(){designSetup(18,
   {batt:{x:16,y:42},lampA:{x:46,y:30},lampB:{x:76,y:30},swA:{x:46,y:58},swB:{x:76,y:58}},
   [["batt:0","swA:0","red"],["swA:1","lampA:0","red"],["lampA:1","batt:1","black"],
    ["batt:0","swB:0","red"],["swB:1","lampB:0","red"],["lampB:1","batt:1","black"]],
   {on:true,tested:true,closed:true})},
  isFixed:function(){return R18.fixed&&R18.tested&&R18.closed}},
 {day:19,who:"laowu",guest:"老吳",item:"#lampBtn",litCls:["placed","lit"],
  askedKey:"asked19",questions:QUESTIONS19,deliver:deliver19,
  morning:DAY_NEW[19].morning,askLine:DAY_NEW[19].askLine,
  deliverLine:"設計好了，櫃檯一按兩盞都亮，保險絲守在入口。",
  deliverChoice:DAY_NEW[19].deliverChoice,
  settleLine:"第十九天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.7s",
  applyFixed:function(){designSetup(19,
   {batt:{x:15,y:42},fuse:{x:34,y:42},lampA:{x:62,y:30},lampB:{x:84,y:30},sw:{x:34,y:60}},
   [["batt:0","fuse:0","red"],["fuse:1","sw:0","red"],
    ["sw:1","lampA:0","red"],["lampA:1","batt:1","black"],
    ["sw:1","lampB:0","red"],["lampB:1","batt:1","black"]],
   {on:true,tested:true,closed:true})},
  isFixed:function(){return R19.fixed&&R19.tested&&R19.closed}},
 {day:20,who:"guest",guest:"鈴伯",item:"#shopSignBtn",litCls:["placed","lit"],
  askedKey:"asked20",questions:QUESTIONS20,deliver:deliver20,
  morning:DAY_NEW[20].morning,askLine:DAY_NEW[20].askLine,
  deliverLine:"設計好了，這是我自己的設計。",
  deliverChoice:DAY_NEW[20].deliverChoice,
  settleLine:"第二十天收工。翻櫃檯上的記事本，把今天結算好。",
  walkDur:"1.9s",
  applyFixed:function(){designSetup(20,
   {batt:{x:16,y:45},fuse:{x:36,y:24},lampA:{x:58,y:24},lampB:{x:82,y:24},swA:{x:44,y:64},swB:{x:72,y:64}},
   [["batt:0","fuse:0","red"],["fuse:1","swA:0","red"],["swA:1","lampA:0","red"],["lampA:1","batt:1","black"],
    ["fuse:1","swB:0","red"],["swB:1","lampB:0","red"],["lampB:1","batt:1","black"]],
   {on:true,tested:true,closed:true})},
  isFixed:function(){return R20.fixed&&R20.tested&&R20.closed}}
];
function jumpCfg(day){
 return JUMP_DAYS.filter(function(c){return c.day===day})[0];
}
function raiseManualStage(minStage){
 if(window.__setManualStage&&window.__getManualStage
  &&window.__getManualStage()<minStage)window.__setManualStage(minStage);
}
function resetForJump(day){
 cancelFlowTimers();
 HIDDEN.active=null; /* 跳關取消進行中的打烊前小修理，貼皮保留 */
 Object.keys(guestAnim).forEach(function(w){cancelAnimationFrame(guestAnim[w])});
 drag=null;drag2=null;drag3=null;drag4=null;dragNew=null;
 finishSay();hideThought();setClosing(false);
 ["#discoveryOverlay","#notebookOverlay","#manualOverlay","#shareOverlay"].forEach(function(sel){
  $(sel).classList.remove("show");
 });
 closeJumpMenu();
 frame.classList.remove("evening","night","to-bench","to-dialogue","mode-bench",
  "ending","festival");musicSync();
 window.__endingActive=false;window.__endingGathered=false;
 $("#shopSign").classList.remove("ending-lit");
 bench.classList.remove("show","leaving","circuit-zoom","radio-zoom","car-zoom",
  "lamp-zoom","cam-anim");
 hideNewBenches();
 $("#benchTorch").style.display="none";
 $("#benchRadio").classList.remove("show");
 $("#benchCar").classList.remove("show");
 $("#benchLamp").classList.remove("show");
 $("#flipTag").classList.remove("show");
 S=freshS(day);
 raiseShopProgress(day-1);applyDecor();
 freshRepairStates();
 ["xiaoman","granny","azhe","laowu","aguo","guest"].forEach(function(who){
  var wrap=$("#"+who+"Wrap");
  wrap.className="charWrap";wrap.removeAttribute("data-at-counter");
  wrap.style.transitionDelay="";wrap.style.zIndex="";
  guestT[who]=0;
  var img=$("#"+who+"SpriteImg");img.src=assetUrl("assets/"+who+"-walk-16f-v1.webp");
  spriteScale(who,"walk");
  var sp=$("#"+who+"Sprite");
  sp.classList.remove("play","once");sp.style.opacity="";
  sp.style.setProperty("--dur",jumpCfg(day).who===who?jumpCfg(day).walkDur:
   ({xiaoman:"1.6s",granny:"1.8s",azhe:"1.45s",laowu:"1.7s",aguo:"1.55s",guest:"1.9s"})[who]);
  $("#"+who+"Mount").style.opacity="";
  mood(A[who],"worry");
 });
 applyGuestTransforms();
 ["#torchBtn","#radioBtn","#carBtn","#lampBtn","#houseBtn","#signBtn","#musicboxBtn","#starBtn","#shopSignBtn"].forEach(function(sel){
  var el=$(sel);
  el.classList.remove("placed","lit","playing","dim","brother");
  el.style.opacity="";el.style.transition="";
 });
 $("#torchBtn img").src=day===5?assetUrl(__I[77]):assetUrl(__I[39]);
 [torchEl,radioEl,carEl,lampEl].forEach(function(el){if(el)el.style.transform=""});
 var sign=$("#shopSign");
 sign.textContent="準備中";sign.classList.remove("open","closed");
 $("#chimeBtn").classList.remove("ringing");
 setCounterProp(day);$("#dayTag").textContent=DAY_LABEL[day]+" · 修復小店";
 clearChoices();
 refreshBench();refreshRadio();refreshCar();refreshLamp();
 refreshTorch5();refreshHouse();refreshSign();refreshRadio8();refreshCar9();refreshMusic();
 refreshStar();refreshSign12();refreshShop();
 refreshCar14();refreshRadio15();refreshSign16();
 refreshNight17();refreshStall18();refreshShop19();refreshTown20();
 NAMES.guest=(day===13||day===20)?"鈴伯":"客人";
 var fill={1:fillDiscovery1,2:fillDiscovery2,3:fillDiscovery3,4:fillDiscovery4,
  5:fillDiscovery5,6:fillDiscovery6,7:fillDiscovery7,8:fillDiscovery8,9:fillDiscovery9,10:fillDiscovery10,
  11:fillDiscovery11,12:fillDiscovery12,13:fillDiscovery13,
  14:fillDiscovery14,15:fillDiscovery15,16:fillDiscovery16,
  17:fillDiscovery17,18:fillDiscovery18,19:fillDiscovery19,20:fillDiscovery20}[day];
 if(fill)fill();
 raiseManualStage(day-1);
}
function presetAsked(cfg){
 var asked=S[cfg.askedKey];
 cfg.questions.slice(0,2).forEach(function(it){
  asked[it.id]=true;addClue(it.clue);
 });
}
function jumpTo(day,stage){
 var cfg=jumpCfg(day);
 if(!cfg)return false;
 resetForJump(day);
 var suf=day===1?"":day;
 if(stage==="start"){
  S.phase="chime"+suf;setStep("開店");
  say("hero",cfg.morning);
 }else if(stage==="bench"){
  var sign=$("#shopSign");sign.textContent="營業中";sign.classList.add("open");
  assertGuestAtCounter(cfg.who);
  $(cfg.item).classList.add("placed");
  if(day===5)$(cfg.item).classList.add("dim");
  if(day===9)$(cfg.item).classList.add("brother");
  presetAsked(cfg);
  say(cfg.who,cfg.askLine);
  enterBench();
 }else if(stage==="deliver"){
  cfg.applyFixed();raiseManualStage(day);
  var sign2=$("#shopSign");sign2.textContent="營業中";sign2.classList.add("open");
  assertGuestAtCounter(cfg.who);
  cfg.litCls.forEach(function(c){$(cfg.item).classList.add(c)});
  presetAsked(cfg);
  refreshBench();refreshRadio();refreshCar();refreshLamp();
  refreshTorch5();refreshHouse();refreshSign();refreshRadio8();refreshCar9();refreshMusic();
  refreshStar();refreshSign12();refreshShop();
  refreshCar14();refreshRadio15();refreshSign16();
 refreshNight17();refreshStall18();refreshShop19();refreshTown20();
  S.phase="deliverReady"+suf;setStep("交件");
  say("hero",cfg.deliverLine);
  clearChoices();
  addChoice(cfg.deliverChoice,cfg.deliver,{primary:true});
 }else if(stage==="settle"){
  cfg.applyFixed();raiseManualStage(day);
  presetAsked(cfg);
  if(day===13)$(cfg.item).classList.add("placed","lit");
  S["done"+suf]=true;S["discoverySeen"+suf]=true;S["settled"+suf]=false;
  S.phase="settle"+suf;setStep("收工");
  frame.classList.add("evening","night");
  var sign3=$("#shopSign");sign3.textContent="打烊了";
  sign3.classList.remove("open");sign3.classList.add("closed");
  say("hero",cfg.settleLine);
  clearChoices();
  addChoice("翻記事本結算",openNotebook,{primary:true});
  nudgeCounterNotebook();
 }
 return jumpCheck(day,stage);
}
/* 程式自查：跳關後各天狀態正確（天數/階段/客人/道具/牌子/完成旗標/維修狀態） */
function jumpCheck(day,stage){
 var cfg=jumpCfg(day),bad=[],suf=day===1?"":day;
 function chk(cond,name){if(!cond)bad.push(name)}
 chk(S.day===day,"day");
 chk($("#dayTag").textContent.indexOf(DAY_LABEL[day])===0,"dayTag");
 var wantPhase={start:"chime"+suf,bench:"bench"+suf,
  deliver:"deliverReady"+suf,settle:"settle"+suf}[stage];
 chk(S.phase===wantPhase,"phase:"+S.phase);
 var sign=$("#shopSign");
 if(stage==="start"){
  chk(sign.textContent==="準備中","sign");
  chk(guestT[cfg.who]===0,"guestGone");
  chk(!$(cfg.item).classList.contains("placed"),"itemHidden");
  chk(!S["done"+suf],"notDone");
  chk(Object.keys(S[cfg.askedKey]).length===0,"askedEmpty");
 }
 if(stage==="bench"||stage==="deliver"){
  chk(sign.textContent==="營業中","sign");
  chk(guestT[cfg.who]===1,"guestAtCounter");
  chk($(cfg.item).classList.contains("placed"),"itemPlaced");
  chk(Object.keys(S[cfg.askedKey]).length>=2,"askedPreset");
 }
 if(stage==="bench")chk(inBench(),"benchShown");
 if(stage==="deliver"){
  chk(cfg.isFixed(),"fixed");
  chk(diagOkOf(day),"diagOk");
  chk(!S["done"+suf],"notDoneYet");
 }
 if(stage==="settle"){
  chk(sign.textContent==="打烊了","sign");
  chk(guestT[cfg.who]===0,"guestGone");
  if(day===13)chk($(cfg.item).classList.contains("placed"),"signStays");
  else chk(!$(cfg.item).classList.contains("placed"),"itemTaken");
  chk(S["done"+suf]&&S["discoverySeen"+suf]&&!S["settled"+suf],"settleFlags");
  chk(cfg.isFixed(),"fixed");
  chk(frame.classList.contains("night"),"night");
 }
 ["xiaoman","granny","azhe","laowu","aguo","guest"].forEach(function(who){
  if(who!==cfg.who)chk(guestT[who]===0,"otherGuest:"+who);
 });
 JUMP_DAYS.forEach(function(c){
  if(c.day!==day)chk(!S["done"+(c.day===1?"":c.day)],"otherDone:"+c.day);
 });
 frame.setAttribute("data-jump-check",
  bad.length?("fail:day"+day+"-"+stage+":"+bad.join(",")):("ok:day"+day+"-"+stage));
 if(bad.length&&window.console)console.error("跳關狀態檢查失敗",day,stage,bad);
 return bad.length===0;
}
window.__jumpTo=function(day,stage){enterPreview();return jumpTo(day,stage)};
window.__jumpCheck=jumpCheck;
/* 程式自查：修好後任何操作順序（先合蓋、先關開關、亮了又關、合了又開）
   都要能走到交件，不卡關。用真實操作函式逐組合跑，__orderCheck(天) 可單跑一天。 */
window.__orderCheck=async function(onlyDay){
 enterPreview();
 var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
 var results=[];
 async function run(day,name,setup,actions,finalWait){
  if(onlyDay&&onlyDay!==day)return;
  jumpTo(day,"bench");await wait(1000);
  setup();
  for(var i=0;i<actions.length;i++){
   if(typeof actions[i]==="number")await wait(actions[i]);
   else{actions[i]();await wait(90)}
  }
  await wait(finalWait||1500);
  var ok=/^deliverReady/.test(S.phase);
  results.push("day"+day+" "+name+":"+(ok?"ok":"FAIL phase="+S.phase));
 }
 function setup1(){R.triedSwitch=true;R.rattles=1;R.headOpen=true;R.headT=1;
  R.diagOk=true;R.wired=true;R.lit=false;R.closed=false;refreshBench()}
 await run(1,"亮→合燈頭",setup1,[pressSwitch,closeHeadDone]);
 await run(1,"亮→關→合→再亮",setup1,[pressSwitch,pressSwitch,closeHeadDone,pressSwitch]);
 await run(1,"先合→亮",setup1,[closeHeadDone,pressSwitch]);
 function setup2(){R2.triedKnob=true;R2.shook=true;R2.flipped=true;R2.coverOpen=true;
  R2.coverT=1;R2.diagOk=true;R2.battState="inOk";R2.fixed=true;R2.playing=false;
  R2.closed=false;refreshRadio()}
 await run(2,"合蓋→翻面→轉開關",setup2,[closeCoverDone,900,pressKnob],2300);
 function setup3(){R3.triedSwitch=true;R3.shellOpen=true;R3.shellT=1;R3.diagOk=true;
  R3.redSep=R3.blackSep=R3.redTaped=R3.blackTaped=true;R3.fixed=true;
  R3.tested=false;R3.running=false;R3.closed=false;refreshCar()}
 await run(3,"試車→合車殼",setup3,[pressCarSwitch,closeCarShellDone],2200);
 await run(3,"先合車殼→試車",setup3,[closeCarShellDone,pressCarSwitch],2200);
 function setup4(){R4.triedSwitch=true;R4.shellOpen=true;R4.shellT=1;R4.diagOk=true;
  R4.wirePlaced=true;R4.fixed=true;R4.lit=false;R4.closed=false;refreshLamp()}
 await run(4,"合殼→試燈",setup4,[closeLampShellDone,pressLampSwitch]);
 await run(4,"先按開關→合殼→試燈",setup4,[pressLampSwitch,closeLampShellDone,pressLampSwitch]);
 function setup5(){R5.triedSwitch=true;R5.capOpen=true;R5.diagOk=true;
  R5.battState="inOk";R5.battFlipped=true;R5.lit="off";R5.closed=false;refreshTorch5()}
 await run(5,"亮→合尾蓋",setup5,[pressSwitch5,toggleCap5]);
 await run(5,"亮→關→合尾蓋",setup5,[pressSwitch5,pressSwitch5,toggleCap5,pressSwitch5]);
 await run(5,"先合尾蓋→亮",setup5,[toggleCap5,pressSwitch5]);
 function setup6(){R6.triedA=true;R6.coverOpen=true;R6.diagOk=true;R6.plugMoved=true;
  R6.switchBIn=true;R6.fixed=true;R6.onA=false;R6.onB=false;R6.testA=false;
  R6.testB=false;R6.closed=false;R6.plugPos={x:PLUG6_TARGET.x,y:PLUG6_TARGET.y};
  R6.switchBPos={x:SWITCH_B6_SLOT.x,y:SWITCH_B6_SLOT.y};refreshHouse()}
 await run(6,"兩房亮→合外殼",setup6,[pressSwitchA6,pressSwitchB6,toggleHouseCover]);
 await run(6,"兩房亮→關一房→合外殼",setup6,
  [pressSwitchA6,pressSwitchB6,pressSwitchA6,toggleHouseCover]);
 await run(6,"先合外殼→兩房試",setup6,[toggleHouseCover,pressSwitchA6,pressSwitchB6]);
 await run(6,"合外殼→打開→兩房試→合",setup6,
  [toggleHouseCover,toggleHouseCover,pressSwitchB6,pressSwitchA6,pressSwitchB6,toggleHouseCover]);
 function setup7(){R7.triedSwitch=true;R7.coverOpen=true;R7.diagOk=true;
  R7.plugCMoved=true;R7.plugDMoved=true;R7.fuseIn=true;R7.fixed=true;
  R7.tested=false;R7.lit=false;R7.closed=false;
  R7.plugCPos={x:PLUG7.cTarget.x,y:PLUG7.cTarget.y};
  R7.plugDPos={x:PLUG7.dTarget.x,y:PLUG7.dTarget.y};refreshSign()}
 await run(7,"亮→合外殼",setup7,[pressSignSwitch7,toggleFuseCover7]);
 await run(7,"亮→關掉→合外殼",setup7,
  [pressSignSwitch7,pressSignSwitch7,toggleFuseCover7]);
 await run(7,"先合外殼→亮",setup7,[toggleFuseCover7,pressSignSwitch7]);
 await run(7,"合→打開→亮→關→再亮→合",setup7,
  [toggleFuseCover7,toggleFuseCover7,pressSignSwitch7,pressSignSwitch7,
   pressSignSwitch7,toggleFuseCover7]);
 function setup8(){R8.triedKnob=true;R8.tapped=true;R8.coverOpen=true;R8.diagOk=true;
  R8.revealed=true;R8.cut=true;R8.joined=true;R8.fixed=true;R8.tested=false;
  R8.playing=false;R8.closed=false;refreshRadio8()}
 await run(8,"試聽→合外殼",setup8,[pressKnob8,toggleCover8],2600);
 await run(8,"試聽→關掉→合外殼",setup8,[pressKnob8,pressKnob8,toggleCover8],2600);
 await run(8,"先合外殼→試聽",setup8,[toggleCover8,pressKnob8],2600);
 await run(8,"合→打開→試聽→關→再聽→合",setup8,
  [toggleCover8,toggleCover8,pressKnob8,pressKnob8,pressKnob8,toggleCover8],3200);
 function setup9(){R9.triedSwitch=true;R9.coverOpen=true;R9.diagOk=true;
  R9.bulbOut=true;R9.bulbIn=true;R9.fixed=true;R9.tested=false;R9.lit=false;
  R9.closed=false;R9.burntPos={x:BURNT9_PAD.x,y:BURNT9_PAD.y};
  R9.sparePos={x:SOCKET9.x,y:SOCKET9.y};refreshCar9()}
 await run(9,"試燈→合外殼",setup9,[pressSwitch9,toggleCover9]);
 await run(9,"試燈→關掉→合外殼",setup9,[pressSwitch9,pressSwitch9,toggleCover9]);
 await run(9,"先合外殼→試燈",setup9,[toggleCover9,pressSwitch9]);
 await run(9,"合→打開→試燈→關→再亮→合",setup9,
  [toggleCover9,toggleCover9,pressSwitch9,pressSwitch9,pressSwitch9,toggleCover9]);
 function setup10(){R10.triedSwitch=true;R10.coverOpen=true;R10.diagOk=true;
  R10.battOut=true;R10.battIn=true;R10.wireOn=true;R10.tight=true;R10.fixed=true;
  R10.tested=false;R10.playing=false;R10.closed=false;
  R10.oldBattPos={x:OLD10_PAD.x,y:OLD10_PAD.y};R10.newBattPos={x:BAY10.x,y:BAY10.y};
  R10.ringPos={x:TERM10.x,y:TERM10.y};refreshMusic()}
 await run(10,"試聽→合外殼",setup10,[pressSwitch10,toggleCover10],2800);
 await run(10,"試聽→停掉→合外殼",setup10,[pressSwitch10,pressSwitch10,toggleCover10],2800);
 await run(10,"先合外殼→試聽",setup10,[toggleCover10,pressSwitch10],3000);
 await run(10,"合→打開→試聽→停→再響→合",setup10,
  [toggleCover10,toggleCover10,pressSwitch10,pressSwitch10,pressSwitch10,toggleCover10],3400);
 function setup11(){R11.triedA=true;R11.triedB=true;R11.coverOpen=true;R11.diagOk=true;
  R11.lugA=true;R11.lugB=true;R11.fixed=true;R11.onA=false;R11.onB=false;
  R11.testA=false;R11.testB=false;R11.closed=false;
  R11.lugAPos={x:LUG11.aTarget.x,y:LUG11.aTarget.y};
  R11.lugBPos={x:LUG11.bTarget.x,y:LUG11.bTarget.y};refreshStar()}
 await run(11,"兩邊試→合外殼",setup11,
  [function(){pressSwitch11("a")},function(){pressSwitch11("b")},toggleCover11]);
 await run(11,"兩邊試→再按→合外殼",setup11,
  [function(){pressSwitch11("a")},function(){pressSwitch11("b")},
   function(){pressSwitch11("a")},toggleCover11]);
 await run(11,"先合外殼→兩邊試",setup11,
  [toggleCover11,function(){pressSwitch11("a")},function(){pressSwitch11("b")}]);
 await run(11,"合→打開→兩邊試→合",setup11,
  [toggleCover11,toggleCover11,function(){pressSwitch11("b")},
   function(){pressSwitch11("a")},toggleCover11]);
 function setup12(){R12.triedSwitch=true;R12.coverOpen=true;R12.diagOk=true;
  R12.plugs.forEach(function(pl,i){
   if(i<3){pl.circuit="A";pl.slot=i;pl.pos={x:PLUG12_A[i].x,y:PLUG12_A[i].y}}
   else{pl.circuit="B";pl.slot=i-3;pl.pos={x:PLUG12_B[i-3].x,y:PLUG12_B[i-3].y}}});
  R12.fuseIn=true;R12.fixed=true;R12.tested=false;R12.lit=false;R12.closed=false;
  refreshSign12()}
 await run(12,"試燈→合外殼",setup12,[pressSignSwitch12,toggleCover12]);
 await run(12,"試燈→關掉→合外殼",setup12,
  [pressSignSwitch12,pressSignSwitch12,toggleCover12]);
 await run(12,"先合外殼→試燈",setup12,[toggleCover12,pressSignSwitch12]);
 await run(12,"合→打開→試燈→關→再亮→合",setup12,
  [toggleCover12,toggleCover12,pressSignSwitch12,pressSignSwitch12,
   pressSignSwitch12,toggleCover12]);
 function setup13(){R13.triedSwitch=true;R13.coverOpen=true;R13.diagOk=true;
  R13.fuseIn=true;R13.bulbOut=true;R13.bulbIn=true;R13.wireOn=true;R13.fixed=true;
  R13.tested=false;R13.lit=false;R13.closed=false;
  R13.burntPos={x:BURNT13_PAD.x,y:BURNT13_PAD.y};
  R13.sparePos={x:SOCKET13.x,y:SOCKET13.y};
  R13.ringPos={x:TERM13.x,y:TERM13.y};refreshShop()}
 await run(13,"試燈→合外殼",setup13,[pressShopSwitch13,toggleCover13]);
 await run(13,"試燈→關掉→合外殼",setup13,
  [pressShopSwitch13,pressShopSwitch13,toggleCover13]);
 await run(13,"先合外殼→試燈",setup13,[toggleCover13,pressShopSwitch13],2600);
 await run(13,"合→打開→試燈→關→再亮→合",setup13,
  [toggleCover13,toggleCover13,pressShopSwitch13,pressShopSwitch13,
   pressShopSwitch13,toggleCover13],3000);
 function setup14(){R14.triedSwitch=true;R14.coverOpen=true;R14.diagOk=true;
  R14.motorOut=false;R14.battState="big";R14.fixed=true;R14.tested=false;
  R14.running=false;R14.closed=false;
  R14.motorPos={x:MOTOR14_MOUNT.x,y:MOTOR14_MOUNT.y};
  R14.smallPos={x:SMALL14_PAD.x,y:SMALL14_PAD.y};
  R14.bigPos={x:BAY14.x,y:BAY14.y};refreshCar14()}
 await run(14,"試車→合外殼",setup14,[pressSwitch14,toggleCover14]);
 await run(14,"試車→停掉→合外殼",setup14,
  [pressSwitch14,pressSwitch14,toggleCover14]);
 await run(14,"先合外殼→試車",setup14,[toggleCover14,pressSwitch14],2600);
 await run(14,"合→打開→試車→停→再跑→合",setup14,
  [toggleCover14,toggleCover14,pressSwitch14,pressSwitch14,pressSwitch14,toggleCover14],3000);
 function setup15(){R15.triedKnob=true;R15.tapped=true;R15.coverOpen=true;R15.diagOk=true;
  R15.cleaned=true;R15.tight=true;R15.fixed=true;R15.tested=false;
  R15.playing=false;R15.closed=false;refreshRadio15()}
 await run(15,"試聽→合外殼",setup15,[pressKnob15,toggleCover15],2600);
 await run(15,"試聽→關掉→合外殼",setup15,[pressKnob15,pressKnob15,toggleCover15],2600);
 await run(15,"先合外殼→試聽",setup15,[toggleCover15,pressKnob15],3200);
 await run(15,"合→打開→試聽→關→再聽→合",setup15,
  [toggleCover15,toggleCover15,pressKnob15,pressKnob15,pressKnob15,toggleCover15],3400);
 function setup16(){R16.triedSwitch=true;R16.coverOpen=true;R16.diagOk=true;
  R16.plugs=PAR16.map(function(p){return{mode:"parallel",pos:{x:p.x,y:p.y}}});
  R16.fixed=true;R16.tested=false;R16.lit=false;R16.closed=false;refreshSign16()}
 await run(16,"試燈→合外殼",setup16,[pressSignSwitch16,toggleCover16]);
 await run(16,"試燈→關掉→合外殼",setup16,
  [pressSignSwitch16,pressSignSwitch16,toggleCover16]);
 await run(16,"先合外殼→試燈",setup16,[toggleCover16,pressSignSwitch16],2600);
 await run(16,"合→打開→試燈→關→再亮→合",setup16,
  [toggleCover16,toggleCover16,pressSignSwitch16,pressSignSwitch16,
   pressSignSwitch16,toggleCover16],3000);
 function setup17(){designSetup(17,
  {battA:{x:18,y:42},lamp:{x:54,y:34},sw:{x:81,y:47}},
  [["battA:0","sw:0","red"],["sw:1","lamp:0","red"],["lamp:1","battA:1","black"]],{})}
 await run(17,"試燈→裝燈罩",setup17,[pressSwitch17,function(){closeDesignCover(17)}],2600);
 await run(17,"試燈→關掉→裝燈罩",setup17,
  [pressSwitch17,pressSwitch17,function(){closeDesignCover(17)}],2600);
 await run(17,"先裝燈罩→試燈→裝燈罩",setup17,
  [function(){closeDesignCover(17)},pressSwitch17,function(){closeDesignCover(17)}],3000);
 await run(17,"裝燈罩→立刻回櫃檯",setup17,
  [pressSwitch17,function(){closeDesignCover(17)},leaveBench],2600);
 function setup17on(){designSetup(17,
  {battA:{x:18,y:42},lamp:{x:54,y:34},sw:{x:81,y:47}},
  [["battA:0","sw:0","red"],["sw:1","lamp:0","red"]],{on:true})}
 await run(17,"開關先開→接線亮燈→裝燈罩",setup17on,
  [function(){desConnect(17,"lamp:1","battA:1")},
   function(){closeDesignCover(17)}],2600);
 function setup18(){designSetup(18,
  {batt:{x:16,y:42},lampA:{x:46,y:30},lampB:{x:76,y:30},swA:{x:46,y:58},swB:{x:76,y:58}},
  [["batt:0","swA:0","red"],["swA:1","lampA:0","red"],["lampA:1","batt:1","black"],
   ["batt:0","swB:0","red"],["swB:1","lampB:0","red"],["lampB:1","batt:1","black"]],{})}
 await run(18,"兩邊試→裝招牌面",setup18,
  [function(){pressSwitch18(0)},function(){pressSwitch18(1)},function(){closeDesignCover(18)}],2600);
 await run(18,"兩邊試→關一邊→裝招牌面",setup18,
  [function(){pressSwitch18(1)},function(){pressSwitch18(0)},function(){pressSwitch18(0)},
   function(){closeDesignCover(18)}],2600);
 await run(18,"先裝招牌面→兩邊試→裝",setup18,
  [function(){closeDesignCover(18)},function(){pressSwitch18(0)},
   function(){pressSwitch18(1)},function(){closeDesignCover(18)}],3000);
 await run(18,"裝招牌面→立刻回櫃檯",setup18,
  [function(){pressSwitch18(0)},function(){pressSwitch18(1)},
   function(){closeDesignCover(18)},leaveBench],2600);
 function setup18cross(){designSetup(18,
  {batt:{x:16,y:42},lampA:{x:46,y:30},lampB:{x:76,y:30},swA:{x:46,y:58},swB:{x:76,y:58}},
  [["batt:0","swA:0","red"],["swA:1","lampB:0","red"],["lampB:1","batt:1","black"],
   ["batt:0","swB:0","red"],["swB:1","lampA:0","red"],["lampA:1","batt:1","black"]],{})}
 await run(18,"交叉控制→兩邊試→裝招牌面",setup18cross,
  [function(){pressSwitch18(0)},function(){pressSwitch18(1)},
   function(){closeDesignCover(18)}],2600);
 function setup18on(){designSetup(18,
  {batt:{x:16,y:42},lampA:{x:46,y:30},lampB:{x:76,y:30},swA:{x:46,y:58},swB:{x:76,y:58}},
  [["batt:0","swA:0","red"],["swA:1","lampA:0","red"],["lampA:1","batt:1","black"],
   ["batt:0","swB:0","red"],["swB:1","lampB:0","red"]],{on:true})}
 await run(18,"開關先開→接線亮燈→裝招牌面",setup18on,
  [function(){desConnect(18,"lampB:1","batt:1")},
   function(){closeDesignCover(18)}],2600);
 function setup19(){designSetup(19,
  {batt:{x:15,y:42},fuse:{x:34,y:42},lampA:{x:62,y:30},lampB:{x:84,y:30},sw:{x:34,y:60}},
  [["batt:0","fuse:0","red"],["fuse:1","sw:0","red"],
   ["sw:1","lampA:0","red"],["lampA:1","batt:1","black"],
   ["sw:1","lampB:0","red"],["lampB:1","batt:1","black"]],{})}
 await run(19,"試燈→裝招牌面",setup19,[pressSwitch19,function(){closeDesignCover(19)}],2600);
 await run(19,"試燈→關掉→裝招牌面",setup19,
  [pressSwitch19,pressSwitch19,function(){closeDesignCover(19)}],2600);
 await run(19,"先裝招牌面→試燈→裝",setup19,
  [function(){closeDesignCover(19)},pressSwitch19,function(){closeDesignCover(19)}],3000);
 await run(19,"裝招牌面→立刻回櫃檯",setup19,
  [pressSwitch19,function(){closeDesignCover(19)},leaveBench],2600);
 function setup19on(){designSetup(19,
  {batt:{x:15,y:42},fuse:{x:34,y:42},lampA:{x:62,y:30},lampB:{x:84,y:30},sw:{x:34,y:60}},
  [["batt:0","fuse:0","red"],["fuse:1","sw:0","red"],
   ["sw:1","lampA:0","red"],["lampA:1","batt:1","black"],
   ["lampB:1","batt:1","black"]],{on:true})}
 await run(19,"開關先開→接線亮燈→裝招牌面",setup19on,
  [function(){desConnect(19,"sw:1","lampB:0")},
   function(){closeDesignCover(19)}],2600);
 function setup20(){designSetup(20,
  {batt:{x:16,y:45},fuse:{x:36,y:24},lampA:{x:58,y:24},lampB:{x:82,y:24},swA:{x:44,y:64},swB:{x:72,y:64}},
  [["batt:0","fuse:0","red"],["fuse:1","swA:0","red"],["swA:1","lampA:0","red"],["lampA:1","batt:1","black"],
   ["fuse:1","swB:0","red"],["swB:1","lampB:0","red"],["lampB:1","batt:1","black"]],{})}
 await run(20,"試燈→裝慶典面",setup20,
  [function(){pressSwitch20(0)},function(){closeDesignCover(20)}],2600);
 await run(20,"試燈→關掉→裝慶典面",setup20,
  [function(){pressSwitch20(1)},function(){pressSwitch20(1)},
   function(){closeDesignCover(20)}],2600);
 await run(20,"裝慶典面→立刻回櫃檯",setup20,
  [function(){pressSwitch20(0)},function(){closeDesignCover(20)},leaveBench],2600);
 jumpTo(1,"start");
 var bad=results.filter(function(r){return r.indexOf("FAIL")>=0});
 frame.setAttribute("data-order-check",bad.length?("fail:"+bad.join(";")):"ok:"+results.length);
 if(bad.length&&window.console)console.error("順序組合檢查失敗",bad);
 return results;
};
/* 選單兩段式：先選天數格狀按鈕（天數變多自動多欄縮格、一屏放完），
   再選階段四顆；目前天數標「現在」，開啟時預選目前天數 */
/* 能回去重看的最後一天＝正式進度完成到哪天；全解鎖試看版（__JUMP_ALL）不限制 */
function jumpCap(){return window.__JUMP_ALL?20:Math.min(20,syncShopProgress())}
/* 預覽舊的一天睡覺後，下一天還沒玩過，就回到正式進度 */
function previewStop(day){
 if(!PREVIEW||day<=jumpCap())return false;
 var sv=readSave();if(!sv||!applySave(sv))return false;
 say("hero","重看到這裡。後面的日子還沒過，回到"+DAY_LABEL[S.day]+"早上，搖風鈴繼續開店吧。");
 return true;
}
var jumpSelDay=null;
function buildJumpMenu(){
 var cap=jumpCap(),list=JUMP_DAYS.filter(function(x){return x.day<=cap});
 jumpSelDay=Math.max(1,Math.min(jumpSelDay||S.day,cap||1));
 var n=list.length;
 $("#jumpHint").textContent=cap>=20?"":cap?"完成一天，就多一天可以回來重看。":"修完第一天，就能從這裡回來重看。";
 $("#jumpStageLabel").hidden=$("#jumpStages").hidden=!cap;
 /* 欄數與字級依實際畫面寬程式計算：格寬至少 64px 才放得下
    「第十六天」四個字，窄手機自動少一欄（360 寬四欄、320 寬四欄），
    字級再依格寬縮，標籤永遠不跑出格子、不跑出手機。 */
 var vw=frame.clientWidth||window.innerWidth||390;
 var menuW=Math.min(vw-16,400),cols=n<=6?3:5;
 while(cols>3&&(menuW-24-(cols-1)*6)/cols<64)cols--;
 var cellW=(menuW-24-(cols-1)*6)/cols;
 var jmFs=Math.min(14.5,Math.max(11,(cellW-10)/4));
 var menu=$("#jumpMenu");
 menu.style.setProperty("--jmFs",jmFs.toFixed(1)+"px");
 menu.style.setProperty("--jmFsS",Math.min(11,Math.max(9.5,jmFs*.78)).toFixed(1)+"px");
 var days=$("#jumpDays");days.innerHTML="";
 days.style.setProperty("--jmCols",cols);
 list.forEach(function(cfg){
  var b=document.createElement("button");
  b.type="button";
  b.className="jm-dayBtn"+(cfg.day===jumpSelDay?" sel":"")+(cfg.day===S.day?" cur":"");
  b.innerHTML="<b>"+DAY_LABEL[cfg.day]+"</b><small>"+cfg.guest+"</small>";
  b.setAttribute("aria-label","選"+DAY_LABEL[cfg.day]+" "+cfg.guest
   +(cfg.day===S.day?"（現在）":""));
  b.setAttribute("aria-pressed",cfg.day===jumpSelDay?"true":"false");
  b.setAttribute("data-jump-day",cfg.day);
  b.addEventListener("click",function(){
   ac();snd.pop();jumpSelDay=cfg.day;buildJumpMenu();
  });
  days.appendChild(b);
 });
 var cfg=jumpCfg(jumpSelDay);
 $("#jumpStageLabel").textContent=DAY_LABEL[cfg.day]+"・"+cfg.guest+" — 預覽哪個階段";
 var stages=$("#jumpStages");stages.innerHTML="";
 [["start","開店"],["bench","維修"],["deliver","交件"],["settle","結算"]].forEach(function(st){
  var b=document.createElement("button");
  b.type="button";b.className="jm-btn"+(st[0]==="bench"?" primary":"");
  b.textContent=st[1];
  b.setAttribute("aria-label","跳到"+DAY_LABEL[cfg.day]+st[1]);
  b.setAttribute("data-jump-day",cfg.day);
  b.setAttribute("data-jump-stage",st[0]);
  b.addEventListener("click",function(){
   ac();snd.pop();jumpFromMenu(cfg.day,st[0]);
  });
  stages.appendChild(b);
 });
 $("#jumpMenu").setAttribute("data-jump-menu",n+"days-"+cols+"cols");
 /* 程式自查：開啟後量測每個標籤，仍溢出就逐級縮字到塞得下為止 */
 requestAnimationFrame(function(){
  var m=$("#jumpMenu");
  if(!m.classList.contains("show"))return;
  var fs=jmFs,guard=0,bad=true;
  while(bad&&guard++<10){
   bad=false;
   $$(".jm-dayBtn b,.jm-dayBtn small",m).forEach(function(el){
    if(el.scrollWidth>el.clientWidth+1)bad=true;
   });
   if(bad&&fs>10){
    fs-=.5;
    m.style.setProperty("--jmFs",fs.toFixed(1)+"px");
    m.style.setProperty("--jmFsS",Math.min(11,Math.max(9,fs*.78)).toFixed(1)+"px");
   }
  }
  var mr=m.getBoundingClientRect();
  m.setAttribute("data-jump-fit",
   (!bad&&mr.left>=-1&&mr.right<=window.innerWidth+1)?"ok":"fail");
  if(bad&&window.console)console.error("跳關標籤溢出",vw,cols);
 });
}
/* 旋轉／視窗變寬窄時，開著的跳關選單依新寬度重算欄數 */
window.addEventListener("resize",function(){
 if($("#jumpMenu").classList.contains("show"))buildJumpMenu();
});
function closeJumpMenu(){
 $("#jumpMenu").classList.remove("show");
 $("#jumpBtn").setAttribute("aria-expanded","false");
}
$("#jumpBtn").addEventListener("click",function(e){
 e.stopPropagation();ac();snd.pop();
 var menu=$("#jumpMenu"),open=!menu.classList.contains("show");
 if(open){jumpSelDay=S.day;buildJumpMenu()}
 menu.classList.toggle("show",open);
 this.setAttribute("aria-expanded",open?"true":"false");
});
$("#jumpClose").addEventListener("click",function(){snd.pop();closeJumpMenu()});
document.addEventListener("pointerdown",function(e){
 var menu=$("#jumpMenu");
 if(!menu.classList.contains("show"))return;
 if(e.target.closest&&e.target.closest("#jumpMenu,#jumpBtn"))return;
 closeJumpMenu();
},true);
document.addEventListener("keydown",function(e){
 if(e.key==="Escape")closeJumpMenu();
});

/* ===== 存檔與離線單檔版 =====
   存檔：進度存在這台裝置的瀏覽器裡（天數、完成旗標、線索、星星幣與
   布置、成就貼皮、爺爺筆記解鎖、學徒書寫、老師表班級座號）。
   重新打開自動回到上次那天的早上；跳關選單可清除重玩。
   離線版：把全部圖片（含字串組出的角色身體/耳朵/尾巴/髮髻/走路/跳躍/
   合照圖）內嵌成單一 HTML 下載，沒網路、沒 assets 資料夾也能玩。 */
/* ---- 課堂評分：每一天只記第一次完成的情形 ----
   三項：①完成修理 40%（本堂課完成 3 天就滿分）②判斷原因 35%（蓋章第一次就對得滿分、
   錯一次半分、錯兩次以上 0 分）③蒐集線索 25%（客人的三個問題都問過滿分、問兩個半分）。
   ②③是完成的那幾天平均。收資料程式 Code.gs 的 cleanToy_ 用同一套重算，改這裡要一起改。
   跳關預覽不記。 */
var SCORE_GOAL=3,SCORE_W=[40,35,25];
var DAY_TOPIC=["","通路","電池正負極","短路","開關接點","電池串聯","燈泡並聯","保險絲","斷線","燈泡燒壞","複合故障",
 "雙控開關","設計分路","全不亮查三處","電流大小","接點電阻","串聯分壓","分壓設計","獨立開關設計","保護電路設計","綜合設計"];
function newUid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,10)}
var REC={uid:newUid(),days:{}},recFrom=0;
function recDay(d){
 var r=REC.days[d];
 if(r&&r.t&&r.t<recFrom&&!S[doneKey(d)])r=null; /* 新的課堂重做這一天，重新記 */
 return r||(REC.days[d]={a:0,w:[],t:0});
}
function recTick(){
 if(PREVIEW)return;
 var d=S.day,asked=S["asked"+(d===1?"":d)],r=recDay(d);
 if(r.t)return;
 r.a=Math.max(r.a,Math.min(3,Object.keys(asked||{}).length));
 if(S[doneKey(d)])r.t=Date.now();
}
function recWrong(kind){
 if(PREVIEW)return;
 var r=recDay(S.day);
 if(!r.t&&r.w.indexOf(kind)<0&&r.w.length<3)r.w.push(kind);
}
function recSummary(){
 var days=[];
 for(var d=1;d<=20;d++){var r=REC.days[d];if(r&&r.t&&r.t>=recFrom)days.push([d,r.a,r.w.length])}
 return{days:days,upto:syncShopProgress(),town:townNow()};
}
function recScore(days){
 var n=days.length,avg=function(f){return n?Math.round(days.reduce(function(s,x){return s+f(x)},0)/n*100):0};
 var s1=Math.round(Math.min(1,n/SCORE_GOAL)*100);
 var s2=avg(function(x){return x[2]===0?1:x[2]===1?.5:0});
 var s3=avg(function(x){return x[1]>=3?1:x[1]===2?.5:0});
 return{s1:s1,s2:s2,s3:s3,total:Math.round((SCORE_W[0]*s1+SCORE_W[1]*s2+SCORE_W[2]*s3)/100)};
}
function renderRubric(){
 var sm=recSummary(),sc=recScore(sm.days),need=sm.days.filter(function(x){return x[2]>0}).map(function(x){return DAY_TOPIC[x[0]]});
 $("#rubricBox").innerHTML='<p class="teacherIntro">給老師看的評分方式。每一天只記第一次完成的情形，跳關預覽不算。</p>'
  +'<table class="rubric"><thead><tr><th scope="col">項目</th><th scope="col">滿分</th><th scope="col">一半</th><th scope="col">現在</th></tr></thead><tbody>'
  +"<tr><th scope=\"row\">完成修理<small>"+SCORE_W[0]+"%</small></th><td>完成 "+SCORE_GOAL+" 天</td><td>依天數比例</td><td><b>"+sc.s1+"</b></td></tr>"
  +"<tr><th scope=\"row\">判斷原因<small>"+SCORE_W[1]+"%</small></th><td>蓋章第一次就對</td><td>錯一次才對</td><td><b>"+sc.s2+"</b></td></tr>"
  +"<tr><th scope=\"row\">蒐集線索<small>"+SCORE_W[2]+"%</small></th><td>三題都問過客人</td><td>問了兩題</td><td><b>"+sc.s3+"</b></td></tr></tbody></table>"
  +'<ul class="settleList"><li><span>總分</span><b>'+(sm.days.length?sc.total+" / 100":"完成第一天後計算")+"</b></li>"
  +"<li><span>計分的天數</span><b>"+(sm.days.length?"第 "+sm.days.map(function(x){return x[0]}).join("、")+" 天":"還沒有")+"</b></li>"
  +"<li><span>值得再練習</span><b>"+(need.length?need.join("、"):"目前沒有")+"</b></li></ul>"
  +'<p class="settleNote">'+(CLS_ON?"加入課堂後，從當天開始計分。":"這一頁只留在這台裝置，不會上傳。")+"</p>";
}
window.__recState=function(){var s=recSummary();return{sum:s,score:recScore(s.days),rec:REC,from:recFrom}};
var SAVE_KEY="toy-repairer-save-v1";
var OFFLINE_ASSETS=Object.keys(window.__ASSET_MAP||{});
function doneKey(d){return "done"+(d===1?"":d)}
function continueDayOf(){
 if(S[doneKey(S.day)]&&S.day<20)return S.day+1;
 return S.day;
}
function readSave(){
 try{var raw=localStorage.getItem(SAVE_KEY);return raw?JSON.parse(raw):null}
 catch(e){return memSave?JSON.parse(memSave):null}
}
var memSave=null; /* 瀏覽器不給存時，至少這次打開期間記得住 */
function writeSave(o){
 memSave=JSON.stringify(o);
 try{localStorage.setItem(SAVE_KEY,memSave)}catch(e){}
}
/* 跳關＝預覽：先把正式進度存好，之後不再寫進度，直到「繼續上次進度」 */
function setPreview(on){PREVIEW=on;frame.classList.toggle("preview",on)}
function enterPreview(){if(!PREVIEW){saveGame();setPreview(true)}}
function jumpFromMenu(day,stage){
 if(day>jumpCap())return;
 var sv=readSave();
 /* 選到正式進度那天的開店，就是回到正式進度 */
 if(stage==="start"&&sv&&sv.day===day){closeJumpMenu();applySave(sv);return}
 enterPreview();jumpTo(day,stage);
}
/* 再玩一次：故事、筆記與隱藏客人從第一天重來；
   星星幣、布置、貼皮、老師紀錄與自己寫的筆記保留 */
function restartStory(){
 snd.pop();setPreview(false);S.endingChoice="";HIDDEN.round={};HIDDEN.active=null;
 if(window.__setManualStage)window.__setManualStage(0);
 jumpTo(1,"start");applyDecor();applyToolSkins();saveGame();
}
function saveGame(){
 try{
  recTick();
  if(PREVIEW){ /* 預覽中只存打字的內容，不動進度 */
   var cur=readSave();if(!cur)return;
   cur.teacher={cls:TEACHER_ID.cls};cur.audio=audioState();
   if(window.__apprenticeText)cur.apprentice=window.__apprenticeText();
   writeSave(cur);return;
  }
  var day=continueDayOf(),done={};
  for(var d=1;d<=20;d++)done[d]=!!S[doneKey(d)];
  writeSave({
   v:1,day:day,done:done,ending:S.endingChoice||"",clues:S.clues.slice(-80),
   shop:{doneMax:SHOP.doneMax,owned:SHOP.owned,applied:SHOP.applied,paid:SHOP.paid,stars20:SHOP.stars20||0,seen:SHOP.seen||0},
   audio:audioState(),rec:REC,
   hidden:{done:HIDDEN.done,round:HIDDEN.round,skins:HIDDEN.skins},
   teacher:{cls:TEACHER_ID.cls},
   apprentice:window.__apprenticeText?window.__apprenticeText():"",
   stage:window.__getManualStage?window.__getManualStage():0,
   d20:R20.wires.length?designPack():((readSave()||{}).d20||null),
   savedAt:Date.now()});
  if(afterSave)afterSave();
 }catch(e){}
}
function applySave(sv){
 if(!sv||!sv.day)return false;
 if(sv.rec&&sv.rec.uid&&sv.rec.days)REC=sv.rec; /* 先換好紀錄，再回到那一天 */
 var day=Math.max(1,Math.min(20,sv.day)),finished=day===20&&sv.done&&sv.done[20];
 setPreview(false);
 jumpTo(day,"start");
 /* 只還原今天以前的完成旗標：今天要重玩，旗標留著會卡住交件 */
 for(var d=1;d<day;d++)if(sv.done&&sv.done[d])S[doneKey(d)]=true;
 S.endingChoice=ENDING_ROADS[sv.ending]?sv.ending:"";
 if(finished)designUnpack(sv.d20);
 if(Array.isArray(sv.clues))S.clues=sv.clues.slice();
 if(sv.shop){SHOP.doneMax=sv.shop.doneMax||0;SHOP.owned=sv.shop.owned||{};
  SHOP.applied=sv.shop.applied||{};SHOP.paid=sv.shop.paid||{};SHOP.stars20=sv.shop.stars20||0;SHOP.seen=sv.shop.seen||0}
 applyAudio(sv.audio);if(sv.rec&&sv.rec.uid&&sv.rec.days)REC=sv.rec;TOWN_SHOWN=-1;
 if(sv.hidden){HIDDEN.done=sv.hidden.done||{};HIDDEN.round=sv.hidden.round||Object.assign({},HIDDEN.done);
  HIDDEN.skins=Object.assign({tape:false,screw:false,gold:false},sv.hidden.skins||{})}
 if(sv.teacher)TEACHER_ID.cls=sv.teacher.cls||"";
 if(window.__apprenticeText)window.__apprenticeText(sv.apprentice||"");
 if(window.__setManualStage&&typeof sv.stage==="number")
  window.__setManualStage(Math.max(sv.stage,day-1));
 applyDecor();applyToolSkins();renderDecor();
 if(finished){
  say("hero",(S.endingChoice?ENDING_ROADS[S.endingChoice].back:"慶典已經辦完了。")+"搖風鈴可以重做慶典燈，或從第一天再玩一次。");
  addChoice("從第一天再玩一次",restartStory);
 }else say("hero","回來了。上次玩到"+DAY_LABEL[day]+"，星星幣和布置都還在。搖風鈴，繼續開店吧。");
 return true;
}
function saveStatusText(){
 var sv=readSave();
 if(PREVIEW&&sv)return "預覽中，不會存進度。正式進度在"+DAY_LABEL[Math.max(1,Math.min(20,sv.day))]
  +"早上，按「繼續上次進度」回去。";
 if(!sv)return "還沒有存檔。玩過一天，進度會自動存在這台裝置，下次打開從那天早上繼續。";
 return "存檔："+DAY_LABEL[Math.max(1,Math.min(20,sv.day))]+"早上繼續"
  +"（星星幣、布置、筆記、老師表都存著）。續玩從當天早上開始。";
}
function refreshSaveRow(){
 var el=$("#saveStatus");if(el)el.textContent=saveStatusText();
 var cb=$("#continueBtn");if(cb)cb.disabled=!readSave();
}
var __buildJumpMenu0=buildJumpMenu;
buildJumpMenu=function(){__buildJumpMenu0();refreshSaveRow()};
$("#continueBtn").addEventListener("click",function(){
 var sv=readSave();if(!sv)return;
 snd.pop();closeJumpMenu();applySave(sv);
});
var resetArmed=false;
$("#resetSaveBtn").addEventListener("click",function(){
 if(!resetArmed){resetArmed=true;this.textContent="確定清除？再按一次";
  setTimeout(function(){resetArmed=false;
   var b=$("#resetSaveBtn");if(b)b.textContent="清除存檔重玩"},3500);return}
 resetArmed=false;this.textContent="清除存檔重玩";
 wipeProgress();
});
function wipeProgress(){
 try{localStorage.removeItem(SAVE_KEY)}catch(e){}
 REC={uid:newUid(),days:{}};MUS.track="shop";TOWN_SHOWN=-1;
 SHOP={doneMax:0,owned:{},applied:{},paid:{},stars20:0,msg:"",msgAt:""};
 setPreview(false);memSave=null;
 HIDDEN.done={};HIDDEN.round={};HIDDEN.skins={tape:false,screw:false,gold:false};HIDDEN.active=null;
 TEACHER_ID.cls="";TEACHER_ID.msg="";
 if(window.__apprenticeText)window.__apprenticeText("");
 if(window.__setManualStage)window.__setManualStage(0);
 closeJumpMenu();jumpTo(1,"start");applyDecor();applyToolSkins();renderDecor();
 say("hero","存檔清好了，從第一天重新開始。這是爺爺的店，我答應他開到慶典那天。搖風鈴開店吧。");
}
function blobToDataUrl(blob){
 return new Promise(function(res,rej){
  var r=new FileReader();r.onload=function(){res(r.result)};r.onerror=rej;
  r.readAsDataURL(blob);
 });
}
function downloadOffline(){
 var btn=$("#offlineBtn"),st=$("#saveStatus");
 if(window.__ASSET_MAP){st.textContent="這一檔已經是離線單檔版，圖片都內嵌好了，不用再下載。";return}
 btn.disabled=true;btn.textContent="打包中…";
 function fail(msg){btn.disabled=false;btn.textContent="下載離線單檔版";st.textContent=msg}
 var srcPromise=Promise.all([document.baseURI,"index.html"].map(function(u){
  return fetch(u).then(function(r){return r.ok?r.text():""}).catch(function(){return ""});
 })).then(function(texts){
  for(var i=0;i<texts.length;i++)
   if(texts[i].length>300000&&texts[i].indexOf("benchTorch5")>=0)return texts[i];
  return "";
 });
 srcPromise.then(function(html){
  if(!html){fail("抓不到遊戲原始檔，離線版打包失敗。請在線上版再試一次。");return null}
  var done=0;
  return Promise.all(OFFLINE_ASSETS.map(function(path){
   return fetch(path).then(function(r){
    if(!r.ok)throw new Error(path);
    return r.blob();
   }).then(blobToDataUrl).then(function(url){
    done++;st.textContent="打包離線版：圖片 "+done+" / "+OFFLINE_ASSETS.length+"…";
    return[path,url];
   });
  })).then(function(pairs){
   var map={};
   pairs.forEach(function(pr){map[pr[0]]=pr[1]});
   /* 字串組出的路徑（角色身體/耳朵/尾巴/髮髻/走路/跳躍/合照）靠對照表 */
   var mapScript="<script>window.__ASSET_MAP="+JSON.stringify(map)+";<\/script>";
   html=html.replace("<script>window.assetUrl=",mapScript+"<script>window.assetUrl=");
   var blob=new Blob([html],{type:"text/html;charset=utf-8"});
   var a=document.createElement("a");
   a.href=URL.createObjectURL(blob);a.download="玩具修復師-離線版.html";
   document.body.appendChild(a);a.click();document.body.removeChild(a);
   setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
   btn.disabled=false;btn.textContent="下載離線單檔版";
   st.textContent="離線單檔版下載好了：全部圖片都內嵌，沒網路也能玩。進度存在這台裝置的瀏覽器裡。";
  });
 }).catch(function(){fail("離線版打包失敗，有圖片抓不到。請確認網路後再試一次。")});
}
$("#offlineBtn").addEventListener("click",function(){snd.pop();downloadOffline()});
window.__saveGame=saveGame;window.__readSave=readSave;window.__applySave=applySave;
setInterval(saveGame,2500);
document.addEventListener("visibilitychange",function(){
 if(document.visibilityState==="hidden")saveGame();
});
window.addEventListener("pagehide",saveGame);
/* 打開就續玩：有存檔且過了第一天，自動回到那天早上 */
(function(){
 var sv=readSave();
 if(sv){applyAudio(sv.audio);if(sv.rec&&sv.rec.uid&&sv.rec.days)REC=sv.rec}
 if(sv&&(sv.day>1||(sv.shop&&sv.shop.doneMax>0)))applySave(sv);
 else if(sv&&(sv.apprentice||(sv.teacher&&sv.teacher.cls))){
  if(window.__apprenticeText)window.__apprenticeText(sv.apprentice||"");
  if(sv.teacher)TEACHER_ID.cls=sv.teacher.cls||"";
 }
})();

/* ===== 課堂與續玩碼（只有放在 PSP 網站上、設定好收資料網址時才出現）=====
   課堂：學生用老師的課堂連結（?pin=123456）或輸入課堂碼加入，填班級、小組、座號，不收姓名。
         每完成一天就把目前成績送給老師，同一位學生只有一列（覆蓋）。
   續玩碼：完成第一天後把進度存到雲端，換裝置輸入續玩碼接著玩；
         不含班級座號，也不含學生自己寫的筆記。 */
var CLS_TOOL="toy-repairer",CLS_KEY="toy-repairer-class-v1";
var CLS_URL=window.PSP&&typeof PSP.uploadUrl==="string"&&/^(https:\/\/script\.google\.com\/|http:\/\/localhost[:\/])/.test(PSP.uploadUrl)?PSP.uploadUrl:"";
var CLS_ON=!!CLS_URL;
var CL=Object.assign({cls:"",grp:"",seat:"",ok:false,pin:"",from:0,owner:"",code:"",codeAt:0,cloud:"",dirty:false,sum:null},clsRead()||{});
var CLASS=null,CN={busy:"",joinErr:"",stuErr:"",upErr:"",saveErr:"",loadErr:"",upBusy:false,saveBusy:false,ask:null,load:null,t1:0,t2:0,ep:0,sure:false};
function clsRead(){try{return JSON.parse(localStorage.getItem(CLS_KEY))}catch(e){return null}}
function clsKeep(){try{localStorage.setItem(CLS_KEY,JSON.stringify(CL))}catch(e){}}
function clsEsc(v){return String(v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fmtCode(c){return c?c.slice(0,3)+"-"+c.slice(3):""}
function clsTime(t){return new Date(t).toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"})}
function stuMissing(){
 var m=[],c=String(CL.cls||"").trim(),g=Number(CL.grp),s=Number(CL.seat);
 if(!/^[0-9A-Za-z一-鿿-]{1,12}$/.test(c))m.push(["cls",c?"班級（只能用數字、英文或中文）":"班級"]);
 if(!(Number.isInteger(g)&&g>=1&&g<=20))m.push(["grp","小組"]);
 if(!(Number.isInteger(s)&&s>=1&&s<=60))m.push(["seat","座號（1～60）"]);
 return m;
}
function stuReady(){return !!CL.ok&&!stuMissing().length}
function hasProgress(){return SHOP.doneMax>0||Object.keys(REC.days).some(function(d){return REC.days[d].t})}
async function clsApi(body,keepalive){
 var r=await fetch(CLS_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body),keepalive:!!keepalive});
 return r.json();
}
/* ---- 成績上傳：有進步才送，沒送成功會自動再送 ---- */
function clsTouch(){
 if(!CLASS||!stuReady())return;
 var key=JSON.stringify([REC.uid,recSummary(),CL.code,CL.cls.trim(),+CL.grp,+CL.seat]);
 if(CL.sum&&CL.sum.pin===CLASS.pin&&CL.sum.key===key)return;
 CL.sum={pin:CLASS.pin,key:key,sent:false};clsKeep();
 clearTimeout(CN.t1);CN.t1=setTimeout(clsFlush,2500);clsRender();
}
async function clsFlush(keepalive){
 if(!CLS_ON||!CL.sum||CL.sum.sent||CN.upBusy||!stuReady())return;
 var sum=CL.sum,ep=CN.ep,sm=recSummary();
 var item={qid:newUid(),op:"set",id:REC.uid,cls:CL.cls.trim(),grp:+CL.grp,seat:+CL.seat,days:sm.days,upto:sm.upto,town:sm.town,code:CL.code};
 CN.upBusy=true;CN.upErr="";clsRender();
 try{
  var res=await clsApi({op:"up",tool:CLS_TOOL,pin:sum.pin,items:[item]},keepalive===true);
  CN.upBusy=false;
  if(ep!==CN.ep)return;
  if(!res||!res.ok){
   if(res&&/^(ended|pin|tool)$/.test(res.code)){CL.sum=null;CL.pin="";CLASS=null;recFrom=0;CN.joinErr=res.error;clsKeep()}
   else throw Object.assign(new Error(res&&res.error||"上傳失敗"),{server:true});
  }else{
   sum.sent=true;CN.upAt=Date.now();clsKeep();
   if(CL.sum&&!CL.sum.sent){clearTimeout(CN.t1);CN.t1=setTimeout(clsFlush,2500)}
  }
 }catch(e){
  CN.upBusy=false;if(ep!==CN.ep)return;
  CN.upErr=e.server?e.message:"網路好像不通，等一下會自動再試。";
  clearTimeout(CN.t1);CN.t1=setTimeout(clsFlush,30000);
 }
 clsRender();
}
/* ---- 續玩碼 ---- */
function cloudData(){
 var sv=readSave();if(!sv)return "";
 delete sv.savedAt;delete sv.teacher;delete sv.apprentice;delete sv.audio;
 return JSON.stringify(sv);
}
/* 只有完成一天、換布置或配樂、選結局才重新存雲端，問話和線索不算 */
function cloudKey(){return JSON.stringify([SHOP.doneMax,continueDayOf(),S.endingChoice||"",SHOP.owned,SHOP.applied,MUS.track,hiddenCount(),SHOP.stars20||0])}
function cloudTouch(){
 if(!CLS_ON||PREVIEW||SHOP.doneMax<1)return;
 if(cloudKey()===CL.cloud)return;
 if(!CL.dirty){CL.dirty=true;clsKeep()}
 if(!CN.t2)CN.t2=setTimeout(cloudFlush,CL.code?15000:3000);
}
async function cloudFlush(keepalive){
 clearTimeout(CN.t2);CN.t2=0;
 if(!CLS_ON||!CL.dirty||CN.saveBusy)return;
 var d=cloudData(),k=cloudKey(),ep=CN.ep;if(!d)return;
 CN.saveBusy=true;CN.saveErr="";
 try{
  var res=await clsApi({op:"save",tool:CLS_TOOL,code:CL.code,data:d},keepalive===true);
  CN.saveBusy=false;if(ep!==CN.ep)return;
  if(!res||!res.ok)throw Object.assign(new Error(res&&res.error||"存檔失敗"),{server:true});
  CL.code=res.code;CL.codeAt=Date.now();CL.cloud=k;CL.dirty=cloudKey()!==k;clsKeep();clsTouch();
 }catch(e){
  CN.saveBusy=false;if(ep!==CN.ep)return;
  CN.saveErr=e.server?e.message:"網路好像不通，等一下會自動再存。";
  CN.t2=setTimeout(cloudFlush,60000);
 }
 clsRender();
}
async function loadCode(raw){
 var code=String(raw||"").toUpperCase().replace(/[^0-9A-Z]/g,"");
 if(!/^[2-9A-HJKMNP-Z]{6}$/.test(code)){CN.loadErr="續玩碼是 6 個英文字母或數字（沒有 0、1、I、L、O）。";clsRender();return}
 CN.busy="load";CN.loadErr="";clsRender();
 try{
  var res=await clsApi({op:"load",tool:CLS_TOOL,code:code});CN.busy="";
  if(!res||!res.ok)CN.loadErr=(res&&res.error)||"讀取失敗";
  else{var d=JSON.parse(res.data);if(!d||!d.day||!d.shop)throw new Error("bad");CN.load={code:code,d:d}}
 }catch(e){CN.busy="";CN.loadErr="網路好像不通，或存檔壞了，請再試一次。"}
 clsRender();
}
function applyLoad(){
 var L=CN.load;CN.load=null;CN.ep++;
 var keep=readSave()||{};
 L.d.audio=audioState();L.d.teacher=keep.teacher;L.d.apprentice="";
 CL.code=L.code;CL.codeAt=Date.now();CL.cloud="";CL.dirty=false;CL.sum=null;CL.owner=CL.pin;clsKeep();
 applySave(L.d);saveGame();clsTouch();clsRender();$("#clsDlg").close();
}
/* 換人玩：這台裝置從第一天重新開始；上一位的進度還在雲端 */
function newPlayer(){
 if(CL.sum&&!CL.sum.sent)clsFlush(true);
 if(CL.dirty)cloudFlush(true);
 CN.ep++;CN.upBusy=CN.saveBusy=false;clearTimeout(CN.t1);clearTimeout(CN.t2);CN.t2=0;
 wipeProgress();
 Object.assign(CL,{cls:"",grp:"",seat:"",ok:false,code:"",codeAt:0,cloud:"",dirty:false,sum:null,owner:CL.pin});clsKeep();
 saveGame();
}
/* ---- 加入課堂 ---- */
async function joinClass(pin,quiet){
 pin=String(pin||"").replace(/\D/g,"");
 if(!/^\d{6}$/.test(pin)){CN.joinErr="課堂碼是 6 位數字。";clsRender();return}
 CN.busy="join";CN.joinErr="";clsRender();
 var r=null,off=false;
 try{r=await clsApi({op:"join",pin:pin,tool:CLS_TOOL})}catch(e){off=true}
 CN.busy="";
 if(!off&&(!r||!r.ok)){
  CN.joinErr=(quiet?"上次的課堂：":"")+((r&&r.error)||"加入失敗");
  if(CL.pin===pin){CL.pin="";clsKeep()}
  CLASS=null;recFrom=0;clsRender();return;
 }
 if(off&&!quiet){CN.joinErr="網路好像不通，連上網路後再按一次。";clsRender();return}
 if(CL.owner!==pin&&hasProgress()&&!quiet){CN.ask={pin:pin,r:r};clsRender();return}
 enterClass(pin,r);
}
function enterClass(pin,r){
 if(CL.pin!==pin||!CL.from){var d=new Date();d.setHours(0,0,0,0);CL.from=d.getTime()}
 CLASS={pin:pin,teacher:(r&&r.teacher)||"",label:(r&&r.label)||""};
 CL.pin=CL.owner=pin;recFrom=CL.from;CN.ask=null;clsKeep();
 if(PREVIEW){var sv=readSave();if(sv)applySave(sv);else setPreview(false)}
 closeJumpMenu();clsTouch();clsFlush();
 if(!stuReady()&&!$("#clsDlg").open)$("#clsDlg").showModal();
 clsRender();
}
function leaveClass(){
 if(CL.sum&&!CL.sum.sent)clsFlush(true);
 CN.ep++;CN.upBusy=false;CLASS=null;recFrom=0;CL.pin="";CL.from=0;CL.sum=null;CN.joinErr="";clsKeep();clsRender();
}
function submitStu(){
 $("#clsBody").querySelectorAll("[data-s]").forEach(function(el){CL[el.dataset.s]=el.value.trim()});
 var m=stuMissing();CL.ok=!m.length;clsKeep();
 CN.stuErr=m.length?"還沒填好："+m.map(function(x){return x[1]}).join("、"):"";
 if(!m.length){clsTouch();clsFlush()}
 clsRender();
 if(m.length){var el=$("#clsBody").querySelector('[data-s="'+m[0][0]+'"]');if(el)el.focus()}
}
/* ---- 畫面 ---- */
function clsStatus(){
 if(CN.upBusy)return ["","上傳中……"];
 if(CN.upErr)return ["err",clsEsc(CN.upErr)+' <button type="button" class="jm-btn" data-a="retry">重新上傳</button>'];
 if(CL.sum&&!CL.sum.sent)return ["","有新的進步，馬上送出。"];
 return ["ok","✓ 老師那邊已經是最新的成績"+(CN.upAt?"（"+clsTime(CN.upAt)+"）":"")];
}
function clsRender(){
 var btn=$("#clsBtn");btn.hidden=!CLS_ON;if(!CLS_ON)return;
 frame.classList.add("has-class");frame.classList.toggle("in-class",!!CLASS);
 var need=!!CLASS&&!stuReady();
 btn.textContent=need?"填資料":"課堂";btn.classList.toggle("on",!!CLASS&&!need);btn.classList.toggle("warn",need);
 btn.setAttribute("aria-label",CLASS?"課堂 "+CLASS.pin+(need?"，還沒填班級座號":"，已加入"):"課堂碼與續玩碼");
 if(!$("#clsDlg").open)return;
 var h="";
 if(CN.ask)h+='<section class="ask"><h3>這台裝置上已經有遊戲進度</h3><p>玩到第 '+SHOP.doneMax+" 天"+(CL.code?"，續玩碼 <b>"+fmtCode(CL.code)+"</b>":"")
  +'。這是你的嗎？</p><div class="frow"><button type="button" class="jm-btn primary" data-a="mine">是我的，繼續玩</button><button type="button" class="jm-btn" data-a="fresh">不是，從第一天開始</button></div>'
  +(CL.code?"<p class=\"stat\">上一位的進度存在雲端，用續玩碼可以拿回來。</p>":'<p class="stat err">上一位的進度還沒有續玩碼，重新開始就拿不回來了。</p>')+"</section>";
 if(CN.load)h+='<section class="ask"><h3>讀取續玩碼 '+fmtCode(CN.load.code)+"？</h3><p>那份進度完成到第 "+(+CN.load.d.shop.doneMax||0)
  +" 天。讀取後，這台裝置現在的進度會被換掉"+(CL.code?"（現在的續玩碼是 <b>"+fmtCode(CL.code)+"</b>）":"")+'。</p><div class="frow"><button type="button" class="jm-btn primary" data-a="doload">讀取</button><button type="button" class="jm-btn" data-a="noload">取消</button></div></section>';
 /* 有問題要先回答時，只留那一題，免得按錯 */
 if(CN.ask||CN.load){$("#clsBody").innerHTML=h;return}
 if(!CLASS)h+='<section><h3>課堂碼</h3><p>老師給了課堂碼，加入後每完成一天，成績會自動送給老師。</p><div class="frow"><label>課堂碼<input id="pinIn" inputmode="numeric" maxlength="6" placeholder="6 位數字" autocomplete="off"></label>'
  +'<button type="button" class="jm-btn primary" data-a="join"'+(CN.busy?" disabled":"")+">"+(CN.busy==="join"?"確認中……":"加入課堂")+"</button></div>"
  +(CN.joinErr?'<p class="stat err" role="alert">'+clsEsc(CN.joinErr)+"</p>":"")+"</section>";
 else{
  var who=[CLASS.teacher,CLASS.label].filter(Boolean).map(clsEsc).join("・"),sm=recSummary(),sc=recScore(sm.days);
  h+="<section><h3>課堂 "+CLASS.pin+"</h3>"+(who?"<p>"+who+"</p>":"");
  if(stuReady()){
   var st=clsStatus();
   h+='<div class="frow"><b class="who">'+clsEsc(CL.cls)+" 班・第 "+(+CL.grp)+" 組・"+(+CL.seat)+' 號</b><button type="button" class="jm-btn" data-a="edit">修改</button></div>'
    +"<p>這堂課完成 "+sm.days.length+" 天"+(sm.days.length?"，目前總分 "+sc.total:"")+'。</p><p class="stat '+st[0]+'" id="clsStat">'+st[1]+"</p>";
  }else{
   var bad=CN.stuErr?stuMissing().map(function(m){return m[0]}):[],inv=function(k){return bad.indexOf(k)>=0?' class="bad" aria-invalid="true"':""};
   h+="<p>先填<b>班級、小組、座號</b>，再按「送出」。不用填姓名。</p>"
    +'<div class="frow"><label>班級<input data-s="cls" maxlength="12" autocomplete="off" value="'+clsEsc(CL.cls)+'"'+inv("cls")+"></label>"
    +'<label>小組<select data-s="grp"'+inv("grp")+'><option value="">請選</option>'+Array.from({length:12},function(_,i){return "<option"+(+CL.grp===i+1?" selected":"")+">"+(i+1)+"</option>"}).join("")+"</select></label>"
    +'<label>座號<input data-s="seat" inputmode="numeric" maxlength="2" autocomplete="off" value="'+clsEsc(CL.seat)+'"'+inv("seat")+"></label>"
    +'<button type="button" class="jm-btn primary" data-a="stuok">送出</button></div>'+(CN.stuErr?'<p class="stat err" role="alert">'+clsEsc(CN.stuErr)+"</p>":"");
  }
  h+='<div class="frow"><button type="button" class="jm-btn" data-a="leave">離開課堂</button></div></section>';
 }
 h+="<section><h3>續玩碼</h3>"+(CL.code?'<p class="code">'+fmtCode(CL.code)+"</p><p>抄在聯絡簿上，換一台裝置輸入就能接著玩。"+(CN.saveErr?'</p><p class="stat err">'+clsEsc(CN.saveErr):CL.dirty?"新的進度等一下會自動存。":"已存到雲端（"+clsTime(CL.codeAt)+"）。")+"</p>"
   :"<p>完成第一天後，會自動給你一組續玩碼。"+(CN.saveErr?'</p><p class="stat err">'+clsEsc(CN.saveErr):"")+"</p>")
  +'<div class="frow"><label>輸入續玩碼<input id="codeIn" maxlength="7" autocomplete="off" autocapitalize="characters" placeholder="像 K7P-3MQ"></label><button type="button" class="jm-btn" data-a="load"'+(CN.busy?" disabled":"")+">"+(CN.busy==="load"?"讀取中……":"讀取進度")+"</button></div>"
  +(CN.loadErr?'<p class="stat err" role="alert">'+clsEsc(CN.loadErr)+"</p>":"")
  +'<div class="frow"><button type="button" class="jm-btn" data-a="new">'+(CN.sure?(CL.code?"確定？先抄下 "+fmtCode(CL.code)+"，再按一次":"確定？現在的進度會清掉，再按一次"):"換人玩，從第一天開始")+"</button></div></section>"
  +'<p class="stat"><a href="../">回教具首頁</a>・<a href="../privacy/">隱私權說明</a></p>';
 /* 重畫時保留正在打的字和游標 */
 var body=$("#clsBody"),ae=document.activeElement,keep={},sel=ae&&body.contains(ae)?(ae.id?"#"+ae.id:ae.dataset.s?'[data-s="'+ae.dataset.s+'"]':""):"";
 body.querySelectorAll("input,select").forEach(function(el){keep[el.id||el.dataset.s]=el.value});
 body.innerHTML=h;
 body.querySelectorAll("input,select").forEach(function(el){var k=el.id||el.dataset.s;if(keep[k])el.value=keep[k]});
 if(sel){var el=body.querySelector(sel);if(el)el.focus({preventScroll:true})}
}
$("#clsBtn").addEventListener("click",function(){snd.pop();closeJumpMenu();$("#clsDlg").showModal();clsRender()});
$("#clsClose").addEventListener("click",function(){$("#clsDlg").close()});
$("#clsDlg").addEventListener("close",function(){CN.sure=false;clsRender()});
/* closedby 還沒支援的瀏覽器：點視窗外面關閉 */
if(!("closedBy" in HTMLDialogElement.prototype))$("#clsDlg").addEventListener("click",function(e){
 if(e.target!==this)return;var r=this.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)this.close();
});
$("#clsBody").addEventListener("click",function(e){
 var b=e.target.closest("[data-a]");if(!b||b.disabled)return;
 var a=b.dataset.a;
 if(a!=="new")CN.sure=false;
 if(a==="join")joinClass($("#pinIn").value);
 else if(a==="stuok")submitStu();
 else if(a==="edit"){CL.ok=false;CN.stuErr="";clsKeep();clsRender();$("#clsBody [data-s]").focus()}
 else if(a==="leave")leaveClass();
 else if(a==="retry")clsFlush();
 else if(a==="load")loadCode($("#codeIn").value);
 else if(a==="doload")applyLoad();
 else if(a==="noload"){CN.load=null;clsRender()}
 else if(a==="mine")enterClass(CN.ask.pin,CN.ask.r);
 else if(a==="fresh"){var k=CN.ask;newPlayer();enterClass(k.pin,k.r)}
 else if(a==="new"){if(!CN.sure){CN.sure=true;clsRender()}else{CN.sure=false;newPlayer();clsRender()}}
});
$("#clsBody").addEventListener("keydown",function(e){
 e.stopPropagation();if(e.key!=="Enter"||e.isComposing)return;
 if(e.target.id==="pinIn")joinClass(e.target.value);
 else if(e.target.id==="codeIn")loadCode(e.target.value);
 else if(e.target.dataset.s)submitStu();
});
var afterSave=function(){clsTouch();cloudTouch()};
document.addEventListener("visibilitychange",function(){
 if(!document.hidden||!CLS_ON)return;
 if(CL.dirty)cloudFlush(true);if(CL.sum&&!CL.sum.sent)clsFlush(true);
});
window.addEventListener("online",function(){cloudFlush();clsFlush()});
window.__clsState=function(){return{cl:CL,cls:CLASS,net:CN}};
if(CLS_ON){
 clsRender();
 var qPin=new URLSearchParams(location.search).get("pin");
 if(qPin){$("#clsDlg").showModal();clsRender();joinClass(qPin,false)}
 else if(CL.pin)joinClass(CL.pin,true);
}

(function(){var ro=new ResizeObserver(function(es){es.forEach(function(e){var v=e.target.viewBox.baseVal,r=e.contentRect;
 if(r.width&&r.height)e.target.style.setProperty("--lk",((r.width/v.width)/(r.height/v.height)).toFixed(3))})});
 $$('svg[preserveAspectRatio="none"][viewBox]').forEach(function(x){ro.observe(x)})})();
refreshBench();
refreshRadio();
refreshCar();
refreshLamp();
refreshTorch5();
refreshHouse();
refreshSign();
refreshRadio8();
refreshCar9();
refreshMusic();
refreshStar();
refreshSign12();
refreshShop();
refreshCar14();
refreshRadio15();
refreshSign16();
})();
