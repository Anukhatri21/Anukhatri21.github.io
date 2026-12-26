(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* theme */
var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
var dark=saved?saved==='dark':(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
function setTheme(d){document.documentElement.setAttribute('data-theme',d?'dark':'light');var b=$('#theme');if(b)b.textContent=d?'light':'dark';try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}}
setTheme(dark);
var tb=$('#theme');if(tb)tb.addEventListener('click',function(){dark=!dark;setTheme(dark)});
/* reveal */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
$$('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});
/* counters */
$$('[data-count]').forEach(function(el){var n=+el.dataset.count,t0=null;function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1100,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)}
if(reduce){el.textContent=n;return}var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){requestAnimationFrame(step);o.disconnect()}});o.observe(el)});
/* heat field */
var cv=$('#heat');
if(cv){var cx=cv.getContext('2d'),W,H,dots=[],mx=-999,my=-999,S=26,t=0,dpr=Math.min(window.devicePixelRatio||1,2);
function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);dots=[];for(var y=S/2;y<H;y+=S)for(var x=S/2;x<W;x+=S)dots.push([x,y])}
function col(v){var d=document.documentElement.getAttribute('data-theme')==='dark';var a=d?[127,176,234]:[29,78,137],b=d?[255,138,76]:[194,65,12];return 'rgba('+Math.round(a[0]+(b[0]-a[0])*v)+','+Math.round(a[1]+(b[1]-a[1])*v)+','+Math.round(a[2]+(b[2]-a[2])*v)+','+(.16+.6*v)+')'}
function draw(){t+=.012;cx.clearRect(0,0,W,H);for(var i=0;i<dots.length;i++){var x=dots[i][0],y=dots[i][1];var base=.5+.5*Math.sin(x*.012+t)*Math.cos(y*.015-t*.8);base=Math.pow(base,2)*.45;var dx=x-mx,dy=y-my,d=Math.sqrt(dx*dx+dy*dy),h=Math.max(0,1-d/170);var v=Math.min(1,base+h);cx.fillStyle=col(v);cx.beginPath();cx.arc(x,y,1.4+v*3.6,0,6.283);cx.fill()}
if(!reduce)requestAnimationFrame(draw)}
size();draw();window.addEventListener('resize',function(){size();if(reduce)draw()});
var hero=cv.parentElement;hero.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;if(reduce)draw()});
hero.addEventListener('pointerleave',function(){mx=my=-999});}
/* filters */
function wireFilter(listSel,itemSel,chipSel,searchSel,countSel,attr){
var list=$(listSel);if(!list)return;var items=$$(itemSel),chips=$$(chipSel),s=$(searchSel),c=$(countSel),sel='all';
function apply(){var q=s?s.value.toLowerCase().trim():'',n=0;items.forEach(function(it){var okc=sel==='all'||(it.dataset[attr]||'').split(' ').indexOf(sel)>-1;var okq=!q||it.textContent.toLowerCase().indexOf(q)>-1;var show=okc&&okq;it.classList.toggle('hide',!show);if(show)n++});
if(c)c.textContent=n+' shown';var e=$('#none');if(e)e.classList.toggle('hide',n>0);$$('.yr').forEach(function(y){var nx=y.nextElementSibling,any=false;while(nx&&!nx.classList.contains('yr')){if(!nx.classList.contains('hide')&&nx.classList.contains('it'))any=true;nx=nx.nextElementSibling}y.classList.toggle('hide',!any)})}
chips.forEach(function(b){b.addEventListener('click',function(){sel=b.dataset.f;chips.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});apply()})});
if(s)s.addEventListener('input',apply);
var p=new URLSearchParams(location.search).get('theme');if(p){var m=chips.filter(function(b){return b.dataset.f===p})[0];if(m)m.click()}else apply();}
wireFilter('#papers','.paper','#themes .chip','#q','#cnt','themes');
wireFilter('#courses','li.it','#levels .chip','#q2','#cnt2','lvl');
/* palette */
var items=window.PAL||[],pal=$('#pal');
if(pal){var inp=$('input',pal),ul=$('ul',pal),idx=0,cur=[];
function render(){var q=inp.value.toLowerCase();cur=items.filter(function(i){return !q||(i.t+' '+i.k).toLowerCase().indexOf(q)>-1}).slice(0,9);idx=0;ul.innerHTML='';cur.forEach(function(i,n){var li=document.createElement('li');li.className=n===0?'sel':'';li.innerHTML='<span></span><small></small>';li.firstChild.textContent=i.t;li.lastChild.textContent=i.k;li.addEventListener('click',function(){go(i)});ul.appendChild(li)})}
function go(i){location.href=i.u}
function open(){pal.classList.add('open');inp.value='';render();inp.focus()}
function close(){pal.classList.remove('open')}
function mark(){$$('li',ul).forEach(function(l,n){l.classList.toggle('sel',n===idx)})}
inp.addEventListener('input',render);
inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){idx=Math.min(idx+1,cur.length-1);mark();e.preventDefault()}else if(e.key==='ArrowUp'){idx=Math.max(idx-1,0);mark();e.preventDefault()}else if(e.key==='Enter'&&cur[idx])go(cur[idx])});
pal.addEventListener('click',function(e){if(e.target===pal)close()});
document.addEventListener('keydown',function(e){var typing=/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||'');if((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!typing)){e.preventDefault();open()}else if(e.key==='Escape')close()});
var pb=$('#palbtn');if(pb)pb.addEventListener('click',open)}
var y=$('#y');if(y)y.textContent=new Date().getFullYear();
})();
/* magnetic social icons */
(function(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('.soc').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;el.style.translate=(x*6)+'px '+(y*6-3)+'px'});el.addEventListener('pointerleave',function(){el.style.translate=''})})})();
/* atlas */
(function(){var A=window.ATLAS,map=document.getElementById('map');if(!A||!map)return;
var $=function(s){return document.querySelector(s)},tiles=[].slice.call(map.querySelectorAll('.tile')),layer='research',sel=null,names={};A.tiles.forEach(function(t){names[t.c]=t.n});
var ph=$('#ph'),pb=$('#pb'),pl=$('#pl');
function li(t,h){var l=document.createElement('li'),sp=document.createElement('span');if(h){var a=document.createElement('a');a.href=h;a.textContent=t;sp.appendChild(a)}else sp.textContent=t;l.appendChild(sp);pl.appendChild(l)}
function panel(){pl.innerHTML='';var L=A.layers[layer];
 if(sel){ph.textContent=names[sel];var items=layer==='research'?null:(L.by[sel]||[]);
  if(layer==='research'){pb.textContent='My three papers study India as a whole, so every state is part of the picture.';A.papers.forEach(function(p){li(p.t,p.u)})}
  else if(items.length){pb.textContent=L.label;items.forEach(function(t){li(t)})}
  else pb.textContent='Nothing marked here yet for "'+L.label.toLowerCase()+'".'}
 else{ph.textContent=L.label;pb.textContent=L.blurb;if(layer==='research')A.papers.forEach(function(p){li(p.t,p.u)});else Object.keys(L.by).forEach(function(c){L.by[c].forEach(function(t){li(names[c]+': '+t)})})}}
function paint(){var L=A.layers[layer];tiles.forEach(function(t){var c=t.dataset.c,on=layer==='research'||!!L.by[c];t.classList.toggle('on',on);t.classList.toggle('dim',!on&&layer!=='research');t.classList.toggle('sel',c===sel)});panel()}
tiles.forEach(function(t){t.addEventListener('click',function(){sel=sel===t.dataset.c?null:t.dataset.c;paint()});t.addEventListener('mouseenter',function(){if(!sel){ph.textContent=names[t.dataset.c]}});t.addEventListener('mouseleave',function(){if(!sel)panel()})});
[].slice.call(document.querySelectorAll('#layers .chip')).forEach(function(b){b.addEventListener('click',function(){layer=b.dataset.layer;sel=null;[].slice.call(document.querySelectorAll('#layers .chip')).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});paint()})});
/* ripple in research layer */
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce){var t0=0;(function loop(ts){if(layer==='research'){tiles.forEach(function(t,i){var r=t.getBoundingClientRect();var v=.5+.5*Math.sin(ts/900+i*.55);t.style.opacity=(.55+.45*v).toFixed(2)})}else tiles.forEach(function(t){t.style.opacity=''});requestAnimationFrame(loop)})(0)}
paint()})();
/* floating theme bubbles */
(function(){var box=document.getElementById('bubbles');if(!box)return;
var els=[].slice.call(box.querySelectorAll('.bub')),reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,W=0,H=0,mx=-999,my=-999,B=[];
function dims(){var r=box.getBoundingClientRect();W=r.width;H=r.height}
dims();
var k=Math.max(.7,Math.min(1,W/520));
els.forEach(function(el,i){var r=(+el.dataset.r)*k;el.style.width=el.style.height=(r*2)+'px';var a=i/els.length*6.283;B.push({el:el,r:r,x:W/2+Math.cos(a)*W*.28-r+r,y:H/2+Math.sin(a)*H*.28,vx:(Math.random()-.5)*1.2,vy:(Math.random()-.5)*1.2})});
function place(){B.forEach(function(b){b.el.style.transform='translate('+(b.x-b.r).toFixed(1)+'px,'+(b.y-b.r).toFixed(1)+'px)'})}
if(reduce){place();return}
box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
box.addEventListener('pointerleave',function(){mx=my=-999});
window.addEventListener('resize',dims);
function step(){for(var i=0;i<B.length;i++){var a=B[i];
 a.vx+=(Math.random()-.5)*.04;a.vy+=(Math.random()-.5)*.04;
 var dx=a.x-mx,dy=a.y-my,d=Math.sqrt(dx*dx+dy*dy)||1,reach=a.r+90;if(d<reach){var f=(reach-d)/reach*1.1;a.vx+=dx/d*f;a.vy+=dy/d*f}
 for(var j=i+1;j<B.length;j++){var b=B[j],ex=b.x-a.x,ey=b.y-a.y,ed=Math.sqrt(ex*ex+ey*ey)||1,min=a.r+b.r+4;if(ed<min){var nx=ex/ed,ny=ey/ed,o=(min-ed)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;var p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;a.vx-=p*nx;a.vy-=p*ny;b.vx+=p*nx;b.vy+=p*ny}}
 a.vx*=.985;a.vy*=.985;var sp=Math.sqrt(a.vx*a.vx+a.vy*a.vy);if(sp>2.6){a.vx*=2.6/sp;a.vy*=2.6/sp}if(sp<.25){a.vx+=(Math.random()-.5)*.3;a.vy+=(Math.random()-.5)*.3}
 a.x+=a.vx;a.y+=a.vy;
 if(a.x<a.r){a.x=a.r;a.vx=Math.abs(a.vx)}if(a.x>W-a.r){a.x=W-a.r;a.vx=-Math.abs(a.vx)}if(a.y<a.r){a.y=a.r;a.vy=Math.abs(a.vy)}if(a.y>H-a.r){a.y=H-a.r;a.vy=-Math.abs(a.vy)}}
 place();requestAnimationFrame(step)}
step()})();
/* word spotlight */
(function(){var cv=document.getElementById('words');if(!cv)return;
var cx=cv.getContext('2d'),W,H,dpr=Math.min(window.devicePixelRatio||1,2),rows=[],mx=-999,my=-999,sx=0,sy=0,last=0,t=0,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var V=['panel data','difference-in-differences','instrumental variables','district-month','ERA5','gridded climate data','time use','child immunisation','language policy','learning outcomes','gender','temperature','India','heat stress','paid work','self-care','linguistic minorities','vaccination','human capital','routine health systems','Consumer Pyramids','extreme heat','Stata','QGIS','Python','R','LaTeX','development','applied microeconomics','econometrics','spatial data','rainfall','schooling','campaign','early life'];
function rnd(i){var x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)}
function build(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);cx.font='500 13px "JetBrains Mono",ui-monospace,monospace';rows=[];var lh=30,n=Math.ceil(H/lh)+1,k=0;
 for(var i=0;i<n;i++){var row={y:i*lh+20,sp:(i%2?1:-1)*(.12+rnd(i)*.1),off:rnd(i+9)*200,w:[]},x=-rnd(i+3)*140;while(x<W+300){var w=V[Math.floor(rnd(k++)*V.length)];var wd=cx.measureText(w).width;row.w.push({t:w,x:x,wd:wd});x+=wd+34+rnd(k)*40}row.len=x;rows.push(row)}}
function frame(ts){var dark=document.documentElement.getAttribute('data-theme')==='dark';
 var idle=!(mx>-900)||ts-last>2500;var tx,ty;if(idle){var tt=ts/4200;tx=W*(.62+.28*Math.sin(tt));ty=H*(.5+.3*Math.sin(tt*1.3+1))}else{tx=mx;ty=my}
 if(!sx&&!sy){sx=tx;sy=ty}sx+=(tx-sx)*.07;sy+=(ty-sy)*.07;
 cx.clearRect(0,0,W,H);cx.font='500 13px "JetBrains Mono",ui-monospace,monospace';cx.textBaseline='middle';
 var ink=dark?'235,231,222':'20,33,61',acc=dark?'127,176,234':'29,78,137',R=210;
 for(var i=0;i<rows.length;i++){var r=rows[i],shift=reduce?0:((ts/1000)*r.sp*20)%r.len;
  for(var j=0;j<r.w.length;j++){var w=r.w[j],x=w.x+shift;x=((x%r.len)+r.len)%r.len-140;
   var dx=x+w.wd/2-sx,dy=r.y-sy,d=Math.sqrt(dx*dx+dy*dy),h=Math.max(0,1-d/R);h=h*h*(3-2*h);
   var a=.07+h*.4;cx.fillStyle='rgba('+(h>.25?acc:ink)+','+a.toFixed(3)+')';cx.fillText(w.t,x,r.y)}}
 if(!reduce&&vis)requestAnimationFrame(frame);else run=false}
var vis=true,run=true;build();requestAnimationFrame(frame);
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[es.length-1].isIntersecting;if(vis&&!run&&!reduce){run=true;requestAnimationFrame(frame)}}).observe(cv);
window.addEventListener('resize',function(){var b=cv.getBoundingClientRect();if(Math.abs(b.width-W)<1&&Math.abs(b.height-H)<1)return;build();if(reduce)requestAnimationFrame(frame)});
var hero=cv.parentElement;function mv(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;last=performance.now()}
hero.addEventListener('pointermove',mv);hero.addEventListener('pointerdown',mv);hero.addEventListener('pointerleave',function(){mx=-999})})();
/* keep the current tab visible in the swipeable phone menu */
(function(){var n=document.querySelector('.top nav'),a=n&&n.querySelector('a.on');if(!a)return;
function edge(){n.classList.toggle('end',n.scrollLeft+n.clientWidth>=n.scrollWidth-4)}
function centre(){n.scrollLeft=a.offsetLeft-n.offsetLeft-(n.clientWidth-a.offsetWidth)/2;edge()}
centre();n.addEventListener('scroll',edge,{passive:true});window.addEventListener('resize',edge);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(centre)})();
