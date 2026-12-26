"use strict";
(()=>{
const el=id=>document.getElementById(id), C=(n,a,b)=>Math.max(a,Math.min(b,n));
const catalog={
 hair:{title:"Hair",icon:"▥",names:["Crop","Side part","Bowl","Swept","Curly","Afro","Bob","Long","Braids","Spikes"],color:"#403143"},
 face:{title:"Face shape",icon:"◈",names:["Oval","Round","Square","Heart","Diamond","Long","Soft","Angular","Wide","Narrow"]},
 skin:{title:"Skin tone",icon:"◐",names:["Porcelain","Ivory","Peach","Sand","Beige","Honey","Tan","Ochre","Umber","Deep"],color:"#b47c59"},
 eyes:{title:"Eyes",icon:"◉",names:["Almond","Round","Narrow","Wide","Sleepy","Bright","Upturned","Downturned","Deep-set","Pixie"],color:"#526a68"},
 brows:{title:"Eyebrows",icon:"⌁",names:["Straight","Arched","Soft","Thick","Thin","Angled","Rounded","Short","Low","Long"],color:"#403143"},
 nose:{title:"Nose",icon:"◇",names:["Straight","Button","Broad","Narrow","Rounded","Long","Upturned","Soft","Angular","Bridge"]},
 mouth:{title:"Lips & expression",icon:"⌣",names:["Neutral","Smile","Grin","Cupid","Soft","Wide","Small","Open smile","Pout","Serene"],color:"#985451"},
 top:{title:"Tops & outerwear",icon:"▣",names:["T-shirt","Hoodie","Jacket","Sweater","Shirt","Blazer","Coat","Vest","Tunic","Athletic"],color:"#526d56"},
 bottom:{title:"Bottoms",icon:"▥",names:["Jeans","Cargo","Chinos","Shorts","Wide leg","Joggers","Skirt","Pleated","Tailored","Overalls"],color:"#303d4e"},
 base:{title:"Base layers",icon:"▤",names:["Tank set","Tee set","Thermal","Sport set","Lounge","Ribbed","Classic","Layered","Compression","Modest set"],color:"#64777d"},
 shoes:{title:"Footwear",icon:"▰",names:["Sneakers","Boots","Loafers","High tops","Trainers","Slides","Oxfords","Hiking","Platform","Canvas"],color:"#d5d0b7"},
 hat:{title:"Headwear",icon:"⌂",names:["None","Cap","Beanie","Beret","Bucket","Hood","Visor","Headwrap","Fedora","Bandana"],color:"#545d55"},
 glasses:{title:"Eyewear",icon:"▭",names:["None","Square","Round","Aviator","Cat-eye","Oval","Sports","Half rim","Shield","Retro"],color:"#c3b68b"},
 accessory:{title:"Accessories",icon:"✧",names:["None","Scarf","Necklace","Headphones","Earrings","Bag","Watch","Tie","Badge","Hair clip"],color:"#c8ac73"},
 body:{title:"Body silhouette",icon:"♙",names:["Classic","Slim","Broad","Petite","Tall","Soft","Athletic","Compact","Straight","Relaxed"]}
};
const keys=Object.keys(catalog);
const fields=[["name","Display name"],["pronouns","Pronouns"],["gender","Gender / sex"],["age","Age"],["nationality","Nationality"],["ethnicity","Ethnicity"],["race","Race / heritage"],["country","Country"],["language","Languages"],["city","City (optional)"],["occupation","Occupation"],["interests","Interests"],["height","Height"],["birthday","Birthday (optional)"]];
const defaults=()=>({v:1,look:Object.fromEntries(keys.map(k=>[k,({hair:24,face:0,skin:44,eyes:12,brows:3,nose:13,mouth:10,top:25,bottom:11,base:0,shoes:13,hat:0,glasses:0,accessory:0,body:0})[k]])),colors:{},profile:{},bg:"grid",palette:"full",outline:true,baseOnly:false});
let state=defaults(),category="hair",page=0,search="",slots=[];
const skinBase=["#f6dcca","#efd1b6","#eac1a1","#d6ac83","#cfa17d","#bc8a62","#a97452","#916043","#754b37","#4c342e"];
const accent=["#c5cfc1","#7e9fa8","#a99374","#a97273","#527263","#776da0","#c58c5d","#56627b","#b2ad88","#393b43"];
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const shade=(h,n)=>"#"+rgb(h).map(c=>Math.round(C(c+n,0,255)).toString(16).padStart(2,"0")).join("");
function color(k,s){if(s.colors[k])return s.colors[k];let a=Math.floor(s.look[k]/10),v=s.look[k]%10;return k==="skin"?shade(skinBase[a],(v-4)*3):shade(catalog[k].color||accent[a],(v-4)*5)}
function named(k,n){const a=Math.floor(n/10),b=n%10;return catalog[k].names[a]+" · "+String(b+1).padStart(2,"0")}
function render(canvas,s){
 const b=canvas.getContext("2d");canvas.width=64;canvas.height=96;b.imageSmoothingEnabled=false;b.clearRect(0,0,64,96);
 const R=(x,y,w,h,c)=>{if(w>0&&h>0){b.fillStyle=c;b.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}};
 const P=(pts,c)=>{b.fillStyle=c;b.beginPath();pts.forEach(([x,y],i)=>i?b.lineTo(Math.round(x),Math.round(y)):b.moveTo(Math.round(x),Math.round(y)));b.closePath();b.fill()};
 const stroke=(pts,c,w=1)=>{b.strokeStyle=c;b.lineWidth=w;b.beginPath();pts.forEach(([x,y],i)=>i?b.lineTo(Math.round(x)+.5,Math.round(y)+.5):b.moveTo(Math.round(x)+.5,Math.round(y)+.5));b.stroke()};
 const f=k=>Math.floor(s.look[k]/10),v=k=>s.look[k]%10;
 const ink=s.outline?"#171922":shade(color("skin",s),-42),sk=color("skin",s),sd=shade(sk,-26),sl=shade(sk,21),hair=color("hair",s),hs=shade(hair,-26),hl=shade(hair,28),top=color("top",s),bt=color("bottom",s),sh=color("shoes",s),base=color("base",s);
 const fw=[13,14,14,13,12,12,13,14,15,11][f("face")]+(v("face")%3-1),chin=[8,10,12,7,8,9,10,9,11,7][f("face")],headY=15+(f("face")===5?-2:0)+(v("face")>6?1:0),jaw=39+(v("face")%4);
 const bodyW=[12,10,15,10,12,14,14,11,11,13][f("body")]+(v("body")%3-1),shoulder=bodyW+3,waist=Math.max(8,bodyW-2+(v("body")>5?2:0)),hip=waist+1+(f("body")%3),legW=Math.max(5,Math.round(hip/2)),footY=89-(f("body")===3?3:0)+(v("body")>7?1:0),knee=68+v("body")%4;
 // Rear hair, opaque base outfit, anatomical silhouette.
 if(f("hair")>=5&&f("hair")<=8){let len=[0,0,0,0,0,10,15,31,28,0][f("hair")]+v("hair")%5;P([[16,13],[48,13],[48,28+len],[43,30+len],[40,23],[24,23],[21,30+len],[16,28+len]],ink);P([[17,14],[47,14],[47,27+len],[43,28+len],[38,22],[26,22],[21,28+len],[17,27+len]],hs);for(let x=19;x<=45;x+=4)R(x,25,1,Math.max(2,len-2),hl)}
 // legs and shoes
 for(const side of [-1,1]){const cx=32+side*(legW+1),half=legW;P([[cx-half-1,64],[cx+half+1,64],[cx+half,footY-3],[cx-half,footY-3]],ink);P([[cx-half,65],[cx+half,65],[cx+half-1,footY-4],[cx-half+1,footY-4]],sk)}
 // base layers are always modest, opaque and non-explicit
 P([[32-waist-2,56],[32+waist+2,56],[32+hip+1,70],[34,72],[32,67],[30,72],[31-hip,70]],ink);P([[32-waist-1,57],[32+waist+1,57],[32+hip,69],[35,71],[32,65],[29,71],[32-hip,69]],base);
 // pants, skirts and waist
 const bottomKind=f("bottom"),shorts=bottomKind===3,skirt=bottomKind===6||bottomKind===7;
 const end=shorts?72+(v("bottom")%4):footY-5,flare=bottomKind===4?3:0;
 if(!s.baseOnly){if(skirt){P([[32-waist-2,59],[32+waist+2,59],[32+hip+4,76+v("bottom")%5],[28-hip,76+v("bottom")%5]],ink);P([[32-waist-1,60],[32+waist+1,60],[32+hip+3,75+v("bottom")%5],[29-hip,75+v("bottom")%5]],bt);for(let i=-2;i<=2;i++)stroke([[32+i*4,61],[32+i*5,74+v("bottom")%5]],shade(bt,-24))}
 else{for(const side of [-1,1]){const cx=32+side*(legW+1);P([[cx-legW-1,60],[cx+legW+1,60],[cx+legW+flare,end],[cx-legW-flare,end]],ink);P([[cx-legW,61],[cx+legW,61],[cx+legW+flare-1,end-1],[cx-legW-flare+1,end-1]],bt);R(cx-legW+1,63,2,end-65,shade(bt,22));R(cx+legW-2,64,2,end-65,shade(bt,-24));if(bottomKind===1){R(cx-3,knee-2,6,6,shade(bt,-17));R(cx-2,knee-2,4,1,shade(bt,20))}if(v("bottom")%2)R(cx-legW+2,end-3,2*legW-3,1,shade(bt,33));if(v("bottom")>=5)for(let yy=65;yy<end-3;yy+=5)R(cx+(v("bottom")%3)-1,yy,1,2,shade(bt,18))}}
 R(32-waist,59,waist*2,2,shade(bt,-24));R(31,59,3,2,"#b2ad8f");}
 // arm and neck under opaque top
 for(const side of [-1,1]){const x=32+side*shoulder;P([[x-side*2,43],[x+side*4,45],[x+side*7,64],[x+side*4,70],[x+side,69],[x-side*3,50]],ink);P([[x-side,44],[x+side*3,46],[x+side*6,64],[x+side*3,69],[x+side,68],[x-side*2,50]],sk);R(x+side*3-1,63,2,4,sd)}
 R(27,35,10,12,ink);R(28,36,8,11,sd);R(29,38,6,8,sk);
 P([[32-shoulder,43],[25,40],[39,40],[32+shoulder,43],[32+waist+1,61],[32-waist-1,61]],ink);
 P([[32-shoulder+1,44],[25,41],[39,41],[31+shoulder,44],[32+waist,60],[32-waist,60]],base);
 const baseStyle=v("base"),baseType=f("base");if(s.baseOnly){for(const side of [-1,1]){const x=32+side*shoulder; if(baseType!==0&&baseType!==3)P([[x-side,44],[x+side*3,46],[x+side*4,baseType===2?63:52],[x-side,baseType===2?64:53]],base)}R(32-waist,58,waist*2,2,shade(base,-27));R(31,60,2,5,shade(base,-16));if(baseType%3===0)R(32-waist+2,51,waist*2-4,2,shade(base,35));if(baseType%3===1)for(let x=34-waist;x<31+waist;x+=3)R(x,47,1,10,shade(base,17));if(baseType%3===2)R(29,48,6,6,shade(base,-21));}
 for(let yy=47;yy<59;yy+=Math.max(2,baseStyle%5+2)){if(baseType%2)R(32-waist+1,yy,waist*2-2,1,shade(base,baseStyle*3-12));else if(baseStyle%2)R(30,yy,4,1,shade(base,15))}
 // Outfit cut + pattern. Variations are not duplicates: distinct seams, trims and textile patterns.
 if(!s.baseOnly){const t=f("top"),tv=v("top"),long=t===1||t===2||t===3||t===5||t===6||t===8,vest=t===7,coat=t===6||t===8,open=t===2||t===5||t===6||t===7;
 if(!vest)for(const side of [-1,1]){let x=32+side*shoulder;P([[x-side*2,43],[x+side*4,45],[x+side*(long?6:5),long?63:53],[x+side*(long?0:0),long?64:54],[x-side*3,48]],ink);P([[x-side,44],[x+side*3,46],[x+side*(long?5:4),long?62:52],[x+side*(long?1:1),long?63:53],[x-side*2,48]],top);if(tv%3===1)R(x+side*2-1,long?60:50,3,2,shade(top,30))}
 const hem=coat?70+tv%4:61+(tv%3);
 P([[32-shoulder,43],[25,40],[39,40],[32+shoulder,43],[32+waist+1+(coat?3:0),hem],[32-waist-1-(coat?3:0),hem]],ink);
 P([[33-shoulder,44],[25,41],[39,41],[31+shoulder,44],[32+waist+(coat?3:0),hem-1],[32-waist-(coat?3:0),hem-1]],top);
 R(32-waist+1,46,2,hem-47,shade(top,23));R(32+waist-2,46,2,hem-47,shade(top,-30));
 P([[26,41],[32,45+(t===4?1:0)],[38,41],[36,40],[28,40]],sk);
 if(open){P([[28,42],[32,47],[36,42],[36,hem-1],[28,hem-1]],base);stroke([[27,42],[31,48],[28,51],[30,hem-1]],shade(top,33));stroke([[37,42],[33,48],[36,51],[34,hem-1]],shade(top,-30))}
 if(t===1){P([[25,41],[28,46],[32,44],[36,46],[39,41],[36,39],[28,39]],shade(top,-24));R(28,48,1,6,shade(top,45));R(35,48,1,6,shade(top,45))}
 if(t===4||t===5){P([[25,41],[28,46],[32,42],[27,39]],shade(top,35));P([[39,41],[36,46],[32,42],[37,39]],shade(top,-12))}
 if(t===9)R(32-waist,55,waist*2,3,shade(top,45));
 if(t===3)R(32-waist,hem-3,waist*2,2,shade(top,-35));
 if(tv===1||tv===2)for(let y=48;y<hem-3;y+=tv===1?4:6)R(33-waist,y,waist*2-2,1,shade(top,25));
 if(tv===3||tv===4)for(let x=33-waist;x<32+waist-1;x+=tv===3?4:3)R(x,47,1,hem-50,shade(top,25));
 if(tv===5){R(36,48,5,6,shade(top,-25));R(37,48,3,1,shade(top,25))}
 if(tv===6||tv===7){for(let x=35-waist;x<32+waist-1;x+=4)for(let y=49;y<hem-2;y+=5)if((x+y)%3===0||tv===7)R(x,y,2,1,shade(top,32))}
 if(tv===8){R(29,49,7,5,shade(top,-25));R(30,50,5,1,shade(top,48));R(31,52,3,1,shade(top,32))}
 if(tv===9)for(let x=33-waist;x<32+waist;x+=2)R(x,hem-4,1,3,shade(top,40));
 if(open||t===4)for(let y=48;y<hem-3;y+=5)R(32,y,1,1,"#d4c9a1");}
 // Footwear
 for(const side of [-1,1]){const cx=32+side*(legW+1),st=f("shoes"),sv=v("shoes"),height=[5,11,4,8,5,3,4,9,6,5][st];P([[cx-legW-1,footY-height],[cx+legW+1,footY-height],[cx+legW+2,footY-1],[cx+legW+2,footY+2],[cx-legW-2,footY+2],[cx-legW-2,footY-1]],ink);R(cx-legW,footY-height+1,legW*2,height,sh);R(cx-legW-1,footY-2,legW*2+2,2,shade(sh,28));R(cx-legW-1,footY,legW*2+3,1,shade(sh,-31));for(let y=footY-height+2;y<footY-2;y+=2)R(cx-2,y,4,1,shade(sh,sv<5?38:-38));if(sv%2)R(cx+legW-2,footY-3,2,2,accent[sv])}
 // ears and face, stepped pixel contours
 R(32-fw-2,25,4,7,ink);R(32-fw-1,26,3,5,sd);R(32+fw-2,25,4,7,ink);R(32+fw-1,26,2,5,sd);
 P([[32-fw+2,headY],[32+fw-2,headY],[32+fw,headY+4],[32+fw,32],[32+chin+1,jaw-3],[32+chin-2,jaw],[32-chin+2,jaw],[32-chin-1,jaw-3],[32-fw,32],[32-fw,headY+4]],ink);
 P([[33-fw+2,headY+1],[31+fw-2,headY+1],[31+fw,headY+5],[31+fw,31],[32+chin,jaw-3],[32+chin-3,jaw-1],[32-chin+3,jaw-1],[32-chin,jaw-3],[33-fw,31],[33-fw,headY+5]],sk);
 R(33-fw,22,2,8,sl);R(30+fw,22,1,10,sd);R(32-chin+2,jaw-3,Math.max(3,2*chin-4),1,sd);R(25,33,3,1,shade(sk,9));R(36,33,3,1,shade(sk,-8));
 // Face details: brows, eyes, nose, lips have 10 silhouettes × 10 detail variations.
 const eye=f("eyes"),ev=v("eyes"),ex=6+(ev%3),ey=26+Math.floor(ev/5),ew=[5,5,5,6,5,5,6,5,4,5][eye],eh=[3,4,2,3,2,4,3,3,3,4][eye],ir=color("eyes",s),br=color("brows",s);
 for(const side of [-1,1]){const x=32+side*ex-ew/2,by=ey-3-(v("brows")%2),bw=[6,5,5,6,4,6,5,4,5,7][f("brows")]+(v("brows")>5?1:0);R(x,by,bw,f("brows")===3?2:1,br);if([1,5,6].includes(f("brows")))R(x+(side===1?0:bw-2),by-1,2,1,br);if(v("brows")>=4)R(x+1,by-1,1,1,shade(br,12));R(x,ey,ew,eh,ink);R(x+1,ey+1,ew-2,Math.max(1,eh-1),"#e4dfcc");R(x+Math.floor(ew/2),ey+1,Math.min(2,ew-2),Math.max(1,eh-1),ir);R(x+Math.floor(ew/2),ey+1,1,1,shade(ir,-42));if(eh>=3)R(x+Math.floor(ew/2)+1,ey+1,1,1,"#faf1dc");if(eye===6||eye===7)R(x+(side===1?ew-1:0),ey+(eye===6?-1:eh),1,1,ink)}
 const nose=f("nose"),nv=v("nose"),ny=30+Math.floor(nv/4),nw=[2,2,4,1,3,2,2,3,2,2][nose]+nv%2;R(31,ny-1,1,2+(nose===5?2:0),sl);R(32-nw/2,ny+2,nw,1,sd);if(nv>4)R(32+nw/2,ny+1,1,1,shade(sk,-32));if(nose===1||nose===6)R(31,ny+1,2,1,sl);
 const mt=f("mouth"),mv=v("mouth"),mw=[5,6,7,5,5,8,4,6,4,5][mt]+mv%3-1,my=35+(mv>6?1:0),lip=color("mouth",s);R(32-mw/2,my,mw,1,shade(lip,-19));if([1,2,7].includes(mt)){R(32-mw/2,my-1,1,1,lip);R(32+mw/2-1,my-1,1,1,lip)}if([2,7].includes(mt))R(33-mw/2,my+1,Math.max(1,mw-2),1,"#eee3d0");else R(33-mw/2,my+1,Math.max(1,mw-2),1,shade(lip,12));if(mv%2)R(31,my+2,2,1,sl);
 // hair silhouettes and distinct part/texture
 const hk=f("hair"),hv=v("hair"),left=32-fw-1,right=32+fw+1,topY=10-(hk===5?3:hk===9?2:0),fringe=[18,20,24,22,19,19,24,19,19,19][hk]+hv%3;
 P([[left-1,24],[left-1,16],[left+3,topY+3],[left+7,topY],[right-7,topY],[right-2,topY+3],[right+1,16],[right+1,23],[right-2,fringe],[right-5,17],[32,17],[left+4,fringe],[left+2,25]],ink);
 P([[left,22],[left,16],[left+4,topY+4],[left+7,topY+1],[right-7,topY+1],[right-3,topY+4],[right,16],[right,22],[right-3,fringe-1],[right-5,16],[32,16],[left+4,fringe-1],[left+2,24]],hair);
 if(hk===0){R(left+3,15,right-left-6,3,hair);R(left+3,18,3,3,hs)}
 if(hk===1||hk===3){let part=24+hv%7;P([[left+1,19],[part,topY+2],[part+1,17],[left+5,23]],hair);P([[part+2,topY+2],[right-2,14],[right-4,22],[part+5,18]],hl);stroke([[part,topY+2],[part+2,17]],hs)}
 if(hk===2||hk===6){R(left+2,17,right-left-4,fringe-17,hair);for(let x=left+3;x<right-2;x+=3)R(x,fringe-2-hv%2,1,2,hs)}
 if(hk===4||hk===5){for(let x=left+1;x<right;x+=3){let yy=topY+2+((x+hv)%4);R(x,yy,3,4,hl);R(x+1,yy+3,2,3,hs)}for(let i=0;i<6;i++)R(left+2+i*4,16+(i+hv)%3,3,3,i%2?hl:hs)}
 if(hk===7||hk===8){R(left,21,3,22+hv%5,hair);R(right-3,21,3,22+hv%5,hair);if(hk===8)for(let y=20;y<45+hv%4;y+=3){R(left,y,3,2,hl);R(right-3,y+1,3,2,hs)}}
 if(hk===9){for(let x=left+3;x<right-1;x+=4){let yy=topY-((x+hv)%4);P([[x-2,topY+6],[x+1,yy],[x+4,topY+6]],hair);R(x+1,yy+3,1,3,hl)}}
 for(let i=0;i<5;i++){let x=left+4+i*4+(hv%2),yy=topY+4+(i*3+hv)%5;R(x,yy,1+hv%3,2+hv%2,hl)}
 // hats
 const hat=f("hat"),ht=v("hat"),hc=color("hat",s);
 if(hat>0||ht>0){if(hat===0){R(left+2,topY+3,right-left-4,1+ht%2,hc)}else if(hat===1||hat===6){R(left,topY+2,right-left,7,ink);R(left+1,topY+3,right-left-2,5,hc);R(33,topY+8,19,3,ink);R(34,topY+8,17,1,hc)}else if(hat===2||hat===5||hat===7){P([[left-2,18],[left-2,topY+1],[left+4,topY-4],[right-4,topY-4],[right+2,topY+1],[right+2,18]],ink);P([[left-1,17],[left-1,topY+2],[left+4,topY-3],[right-4,topY-3],[right+1,topY+2],[right+1,17]],hc);R(left-1,15,right-left+2,2,shade(hc,-28));for(let x=left+2;x<right;x+=3)R(x,topY,1,13-topY,shade(hc,30))}else if(hat===3||hat===4||hat===8){R(left-4,topY+7,right-left+8,3,ink);R(left-3,topY+7,right-left+6,1,hc);R(left+2,topY-2,right-left-4,9,ink);R(left+3,topY-1,right-left-6,7,hc);R(left+3,topY+4,right-left-6,1,shade(hc,35))}else{R(left,17,right-left,4,hc);R(right-1,20,3,7,hc)}if(ht>0)R(31-(ht%2),topY+3,2+ht%4,1,shade(hc,42))}
 // eyewear including partial rim, round and shield
 const g=f("glasses"),gv=v("glasses"),gc=color("glasses",s);
 if(g||gv){const gw=8+gv%3,gy=ey-1;if(g===8){R(20,gy,24,6,ink);R(21,gy+1,22,4,shade(gc,-25));R(23,gy+1,7,1,shade(gc,40))}else{for(const side of [-1,1]){let x=32+side*ex-gw/2;R(x,gy,gw,1,gc);R(x,gy+4,gw,1,gc);R(x,gy,1,5,gc);R(x+gw-1,gy,1,5,gc);if([2,3,5].includes(g)){R(x,gy,1,1,sk);R(x+gw-1,gy+4,1,1,sk)}if(g===6||g===9||gv>6)R(x+1,gy+1,gw-2,3,shade(gc,-28));if(g===4)R(x+(side===1?gw-1:0),gy-1,2,1,gc)}R(30,gy+1,4,1,gc)}}
 // Accessories (ornamental and outfit details)
 const a=f("accessory"),av=v("accessory"),ac=color("accessory",s);
 if(a===1){R(26,39,12,5,ac);R(35,43,4,11+av%4,shade(ac,-12))}
 if(a===2){stroke([[27,42],[32,48+av%3],[37,42]],ac);R(31,47+av%3,3,3,shade(ac,30))}
 if(a===3){R(left-3,24,3,8,ac);R(right,24,3,8,ac);stroke([[left-2,24],[left-2,12],[23,8],[41,8],[right+1,12],[right+1,24]],ac,2)}
 if(a===4){R(left-1,32,2,2,ac);R(right-1,32,2,2,ac);if(av>4){R(left-1,34,1,3,ac);R(right,34,1,3,ac)}}
 if(a===5){stroke([[26,43],[40,64]],ac,2);R(39,58,8,10,ink);R(40,59,6,8,ac)}
 if(a===6){R(32+shoulder+2,64,5,2,ac);R(32+shoulder+3,63,3,3,shade(ac,30))}
 if(a===7){P([[30,44],[34,44],[35,56],[32,60],[29,56]],ac);R(31,45,3,1,shade(ac,30))}
 if(a===8){R(36,49,4,4,ac);R(37,50,2,2,shade(ac,42))}
 if(a===9){R(left+4,18,5+av%3,2,ac)}
 if(a===0&&av)R(36+av%3,50,1+(av%2),2,ac);
 if(s.palette!=="full"){const im=b.getImageData(0,0,64,96),d=im.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;let l=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];if(s.palette==="mono")d[i]=d[i+1]=d[i+2]=l;else if(s.palette==="amber"){d[i]=C(l*1.25,0,255);d[i+1]=l*.82;d[i+2]=l*.28}else{d[i]=C(l*1.4,0,255);d[i+1]=l*.47;d[i+2]=l*.55}}b.putImageData(im,0,0)}
}
function safe(raw){const d=defaults();if(!raw||typeof raw!=="object")return d;for(const k of keys){let n=Number(raw.look?.[k]);if(Number.isInteger(n)&&n>=0&&n<100)d.look[k]=n;if(typeof raw.colors?.[k]==="string"&&/^#[0-9a-f]{6}$/i.test(raw.colors[k]))d.colors[k]=raw.colors[k]}for(const [k] of fields)if(typeof raw.profile?.[k]==="string")d.profile[k]=raw.profile[k].slice(0,120);if(typeof raw.profile?.bio==="string")d.profile.bio=raw.profile.bio.slice(0,1000);if(["grid","black","paper","rose","transparent"].includes(raw.bg))d.bg=raw.bg;if(["full","mono","amber","crimson"].includes(raw.palette))d.palette=raw.palette;d.outline=raw.outline!==false;d.baseOnly=raw.baseOnly===true;return d}
function loadLocal(){try{const raw=JSON.parse(localStorage.getItem("cp.v1.slots")||"[]");if(Array.isArray(raw))slots=raw.slice(0,35).map(x=>({id:String(x.id),time:Number(x.time)||0,data:safe(x.data)}));const draft=localStorage.getItem("cp.v1.draft");if(draft)state=safe(JSON.parse(draft))}catch{}try{const h=new URLSearchParams(location.hash.slice(1)).get("core");if(h&&h.length<18000){state=safe(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(h),c=>c.charCodeAt(0)))));status("Shared appearance loaded. Edit or save a local copy.")}}catch{status("Invalid share link; using local character.")}}
function status(t){el("cpStatus").textContent=t}
function persist(){try{localStorage.setItem("cp.v1.draft",JSON.stringify(state))}catch{}}
function redraw(){render(el("cpAvatar"),state);el("cpDisplayName").textContent=(state.profile.name||"UNTITLED").toUpperCase();el("cpViewport").dataset.bg=state.bg;el("cpBackdrop").value=state.bg;el("cpPalette").value=state.palette;el("cpOutline").checked=state.outline;el("cpBaseOnly").checked=state.baseOnly;el("cpSelected").textContent=named(category,state.look[category]);el("cpColor").value=color(category,state);el("cpColor").disabled=!catalog[category].color;persist()}
function syncFields(){for(const [k] of fields)el("cpField_"+k).value=state.profile[k]||"";el("cpBio").value=state.profile.bio||""}
function drawCategories(){const root=el("cpCategories");root.replaceChildren();for(const k of keys){const btn=document.createElement("button");btn.type="button";btn.setAttribute("aria-pressed",String(k===category));btn.textContent=catalog[k].icon+" "+catalog[k].title;const n=document.createElement("span");n.textContent="100";btn.append(n);btn.onclick=()=>{category=k;page=Math.floor(state.look[k]/20);if(k==="base")state.baseOnly=true;else if(k==="top"||k==="bottom")state.baseOnly=false;search="";el("cpSearch").value="";drawCategories();drawVariants();redraw()};root.append(btn)}}
function drawVariants(){el("cpCatTitle").textContent=catalog[category].title;let list=Array.from({length:100},(_,i)=>i).filter(i=>!search||named(category,i).toLowerCase().includes(search)||String(i+1).padStart(3,"0").includes(search));let pages=Math.max(1,Math.ceil(list.length/20));page=C(page,0,pages-1);el("cpPage").textContent=(page+1)+" / "+pages;el("cpPrev").disabled=page===0;el("cpNext").disabled=page>=pages-1;const root=el("cpVariants");root.replaceChildren();for(const i of list.slice(page*20,page*20+20)){const btn=document.createElement("button"),can=document.createElement("canvas"),label=document.createElement("span");btn.type="button";btn.className="cp-tile"+(state.look[category]===i?" selected":"");btn.setAttribute("aria-pressed",String(state.look[category]===i));btn.setAttribute("aria-label",named(category,i));btn.title=named(category,i);const s=structuredClone(state);s.look[category]=i;delete s.colors[category];if(category==="base"){s.baseOnly=true}else if(category==="top"||category==="bottom"){s.baseOnly=false}if(category==="hair"){s.look.hat=0}const temp=document.createElement("canvas");render(temp,s);const face=["hair","face","skin","eyes","brows","nose","mouth","hat","glasses"].includes(category);can.width=64;can.height=face?48:96;can.getContext("2d").drawImage(temp,0,0);label.textContent=String(i+1).padStart(3,"0");btn.append(can,label);btn.onclick=()=>{state.look[category]=i;delete state.colors[category];redraw();root.querySelectorAll("button").forEach(x=>{x.classList.remove("selected");x.setAttribute("aria-pressed","false")});btn.classList.add("selected");btn.setAttribute("aria-pressed","true");status(catalog[category].title+": "+named(category,i))};root.append(btn)}if(!list.length){const p=document.createElement("p");p.textContent="No matching variants.";root.append(p)}}
function file(blob,name){const a=document.createElement("a"),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
function name(){return (state.profile.name||"core-character").replace(/[^\p{L}\p{N}_-]/gu,"_").slice(0,60)||"core-character"}
function shareURL(){const s=structuredClone(state);if(!el("cpInclude").checked)s.profile={};const u=new URL(location.href);u.search="";u.searchParams.set("mode","core");u.hash="core="+encodeURIComponent(btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s)))));return u.href}
function showSaved(){const root=el("cpSaved");root.replaceChildren();if(!slots.length){root.textContent="No saved characters yet.";return}for(const slot of slots){const div=document.createElement("div"),can=document.createElement("canvas"),label=document.createElement("div"),load=document.createElement("button"),del=document.createElement("button");div.className="cp-slot";render(can,slot.data);label.textContent=slot.data.profile.name||"Untitled character";load.textContent="Load";del.textContent="Delete";load.onclick=()=>{state=safe(slot.data);syncFields();drawVariants();redraw();status("Saved character loaded.")};del.onclick=()=>{slots=slots.filter(s=>s.id!==slot.id);saveSlots();showSaved();status("Saved slot removed. Current character retained.")};div.append(can,label,load,del);root.append(div)}}
function saveSlots(){try{localStorage.setItem("cp.v1.slots",JSON.stringify(slots));return true}catch{status("Browser storage unavailable. Export JSON instead.");return false}}
for(const [k,label] of fields){const l=document.createElement("label"),inp=document.createElement("input");l.textContent=label;inp.id="cpField_"+k;inp.maxLength=120;inp.autocomplete="off";inp.placeholder="Optional";if(k==="age")inp.inputMode="numeric";inp.oninput=()=>{state.profile[k]=inp.value;redraw()};l.append(inp);el("cpFields").append(l)}
el("cpBio").oninput=()=>{state.profile.bio=el("cpBio").value;persist()};
el("cpSearch").oninput=e=>{search=e.target.value.trim().toLowerCase();page=0;drawVariants()};el("cpPrev").onclick=()=>{page--;drawVariants()};el("cpNext").onclick=()=>{page++;drawVariants()};el("cpColor").oninput=e=>{state.colors[category]=e.target.value;redraw()};el("cpBackdrop").onchange=e=>{state.bg=e.target.value;redraw()};el("cpPalette").onchange=e=>{state.palette=e.target.value;redraw();drawVariants()};el("cpBaseOnly").onchange=e=>{state.baseOnly=e.target.checked;redraw();drawVariants()};el("cpOutline").onchange=e=>{state.outline=e.target.checked;redraw()};
el("cpRandom").onclick=()=>{for(const k of keys)state.look[k]=Math.floor(Math.random()*100);state.colors={};page=Math.floor(state.look[category]/20);search="";el("cpSearch").value="";drawVariants();redraw();status("Random character created. Identity fields unchanged.")};el("cpReset").onclick=()=>{const profile=state.profile;state=defaults();state.profile=profile;page=0;search="";el("cpSearch").value="";drawVariants();redraw();status("Appearance reset. Identity fields unchanged.")};
el("cpSave").onclick=()=>{slots.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2),time:Date.now(),data:structuredClone(state)});slots=slots.slice(0,35);if(saveSlots()){showSaved();status("Character saved to this browser ("+slots.length+"/35).")}};
el("cpPng").onclick=()=>{const canvas=document.createElement("canvas");canvas.width=640;canvas.height=960;const ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;if(state.bg!=="transparent"){ctx.fillStyle={grid:"#101811",black:"#080909",paper:"#b5b4a4",rose:"#352132"}[state.bg];ctx.fillRect(0,0,640,960);if(state.bg==="grid"){ctx.strokeStyle="#ffffff14";for(let i=0;i<960;i+=40){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(640,i);ctx.stroke();if(i<640){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,960);ctx.stroke()}}}}ctx.drawImage(el("cpAvatar"),0,0,640,960);canvas.toBlob(b=>{if(b)file(b,name()+".png")},"image/png");status("Pixel portrait exported at 640 × 960.")}
el("cpJson").onclick=()=>{file(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),name()+".json");status("JSON saved. Contains any optional profile fields you entered.")};
el("cpNfo").onclick=()=>{const lines=["+======================================+","       C O R E  /  P I X E L  I D","          PERSONAL CHARACTER FILE","+======================================+","",...keys.map(k=>catalog[k].title.padEnd(20,".")+named(k,state.look[k])),"","  APPEARANCE ONLY  /  PRIVATE BY DEFAULT", "+======================================+"];file(new Blob([lines.join("\n")],{type:"text/plain"}),name()+".nfo");status("ASCII/NFO appearance passport exported (no personal data).")};
el("cpImport").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>50000)throw Error("File too large");const raw=JSON.parse(await f.text());if(raw?.v!==1||!raw.look)throw Error("Not a CORE PACK character");state=safe(raw);syncFields();drawVariants();redraw();status("Character imported.")}catch(err){status("Import failed: "+err.message)}e.target.value=""};
el("cpShare").onclick=()=>{el("cpInclude").checked=false;el("cpShareLink").value=shareURL();el("cpShareStatus").textContent="";el("cpShareDialog").showModal()};el("cpShareClose").onclick=()=>el("cpShareDialog").close();el("cpInclude").onchange=()=>{el("cpShareLink").value=shareURL();el("cpShareStatus").textContent=el("cpInclude").checked?"This link contains optional identity fields. Send it only to someone you trust.":""};el("cpCopy").onclick=async()=>{try{await navigator.clipboard.writeText(el("cpShareLink").value);el("cpShareStatus").textContent="Link copied."}catch{el("cpShareLink").select();el("cpShareStatus").textContent="Select and copy this link manually."}};el("cpNative").onclick=async()=>{if(!navigator.share){el("cpShareLink").select();el("cpShareStatus").textContent="Native sharing unavailable. Copy the link instead.";return}try{await navigator.share({title:"CORE PACK pixel character",url:el("cpShareLink").value})}catch(e){if(e.name!=="AbortError")el("cpShareStatus").textContent="Share unavailable. Copy the link instead."}};
el("cpInfoTab").onclick=()=>{el("cpIdentity").hidden=false;el("cpSaved").hidden=true;el("cpInfoTab").setAttribute("aria-pressed","true");el("cpSavedTab").setAttribute("aria-pressed","false")};el("cpSavedTab").onclick=()=>{el("cpIdentity").hidden=true;el("cpSaved").hidden=false;el("cpInfoTab").setAttribute("aria-pressed","false");el("cpSavedTab").setAttribute("aria-pressed","true");showSaved()};
loadLocal();page=Math.floor(state.look[category]/20);syncFields();drawCategories();drawVariants();redraw();
})();
