(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},root=document.documentElement;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#y').textContent=new Date().getFullYear();
$('#theme').addEventListener('click',function(){var t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}if(redraw)redraw()});
var redraw=null;
/* phone menu: keep the current tab in view */
(function(){var n=$('.top nav'),a=$('[aria-current]',n);function edge(){n.classList.toggle('end',n.scrollLeft+n.clientWidth>=n.scrollWidth-4)}
function centre(){if(a)n.scrollLeft=a.offsetLeft-n.offsetLeft-(n.clientWidth-a.offsetWidth)/2;edge()}
centre();n.addEventListener('scroll',edge,{passive:true});window.addEventListener('resize',edge);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(centre)})();
/* filters */
function filter(bar,items){var bs=$$(bar+' button');if(!bs.length)return;
function pick(f){bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)});$$(items).forEach(function(i){i.classList.toggle('hide',f!=='all'&&i.dataset.tags.split(' ').indexOf(f)<0)});$$('.year').forEach(function(y){y.classList.toggle('hide',!$('li:not(.hide)',y))})}
bs.forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.f)})});
var p=new URLSearchParams(location.search).get('theme');if(p&&bs.some(function(b){return b.dataset.f===p}))pick(p)}
filter('#themes','.paper');filter('#levels','#courses li');
/* site search */
(function(){var pal=$('#pal'),inp=$('input',pal),ul=$('ul',pal),btn=$('#palbtn'),idx=0,cur=[];
function mark(){$$('li',ul).forEach(function(l,n){l.classList.toggle('sel',n===idx)})}
function go(i){close();location.href=i.u}
function render(){var q=inp.value.toLowerCase();cur=(window.PAL||[]).filter(function(i){return(i.t+' '+i.k).toLowerCase().indexOf(q)>-1});idx=0;ul.innerHTML='';
if(!cur.length){var e=document.createElement('li');e.textContent='Nothing found. Try a page name or a word from a title.';ul.appendChild(e);return}
cur.forEach(function(i){var li=document.createElement('li'),s=document.createElement('span'),k=document.createElement('small');s.textContent=i.t;k.textContent=i.k;li.appendChild(s);li.appendChild(k);li.addEventListener('click',function(){go(i)});ul.appendChild(li)});mark()}
function open(){pal.classList.add('open');inp.value='';render();inp.focus()}
function close(){if(pal.classList.contains('open')){pal.classList.remove('open');btn.focus({preventScroll:true})}}
btn.addEventListener('click',open);inp.addEventListener('input',render);
inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){idx=Math.min(idx+1,cur.length-1);mark();e.preventDefault()}else if(e.key==='ArrowUp'){idx=Math.max(idx-1,0);mark();e.preventDefault()}else if(e.key==='Enter'&&cur[idx])go(cur[idx]);else if(e.key==='Tab')e.preventDefault()});
pal.addEventListener('click',function(e){if(e.target===pal)close()});
document.addEventListener('keydown',function(e){var t=/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||'');if((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!t)){e.preventDefault();open()}else if(e.key==='Escape')close()})})();
/* home: words from the research, lit up around the cursor */
(function(){var cv=$('#words');if(!cv)return;var cx=cv.getContext('2d'),W,H,rows=[],mx=null,my=0,last=-9999,sx=0,sy=0,vis=true,run=false;
var V=['panel data','difference-in-differences','instrumental variables','district-month','ERA5','time use','child immunisation','language policy','learning outcomes','gender','temperature','India','heat stress','paid work','self-care','linguistic minorities','vaccination','human capital','routine health systems','extreme heat','applied microeconomics','econometrics','rainfall','schooling','early life'],F='italic 400 18px Fraunces, Georgia, serif';
function rnd(i){var x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)}
function build(){var r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);cx.font=F;rows=[];var k=0,prev='';
for(var y=24,i=0;y<H+20;y+=40,i++){var row={y:y,w:[]},x=-rnd(i+3)*160;while(x<W){var w=V[Math.floor(rnd(k++)*V.length)];if(w===prev)continue;prev=w;var n=cx.measureText(w).width;row.w.push([w,x,n]);x+=n+46+rnd(k)*50}rows.push(row)}}
function paint(ts){var dark=root.dataset.theme==='dark',tx,ty,wide=W>759;
if(mx===null||ts-last>3000){var q=ts/5200;tx=W*((wide?.68:.6)+(wide?.22:.3)*Math.sin(q));ty=H*(.5+.3*Math.sin(q*1.3+1))}else{tx=mx;ty=my}
if(!sx){sx=tx;sy=ty}sx+=(tx-sx)*.06;sy+=(ty-sy)*.06;cx.clearRect(0,0,W,H);cx.font=F;cx.textBaseline='middle';
var ink=dark?'236,232,223':'24,33,58',acc=dark?'143,186,240':'29,78,137';
rows.forEach(function(r){r.w.forEach(function(w){var mid=w[1]+w[2]/2,dx=mid-sx,dy=r.y-sy,h=Math.max(0,1-Math.sqrt(dx*dx+dy*dy)/(wide?230:170));h=h*h*(3-2*h);
var clear=wide?Math.min(1,Math.max(.25,(mid-W*.3)/(W*.3))):.6;cx.fillStyle='rgba('+(h>.2?acc:ink)+','+((.07+h*.6)*clear).toFixed(3)+')';cx.fillText(w[0],w[1],r.y)})})}
function loop(ts){paint(ts);if(vis&&!reduce)requestAnimationFrame(loop);else run=false}
function start(){if(!run){run=true;requestAnimationFrame(loop)}}
redraw=start;build();start();
if(document.fonts&&document.fonts.load)document.fonts.load(F).then(function(){build();start()});
window.addEventListener('resize',function(){var r=cv.getBoundingClientRect();if(Math.abs(r.width-W)<1&&Math.abs(r.height-H)<1)return;build();start()});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;if(vis)start()}).observe(cv);
var h=cv.parentElement;function mv(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;last=performance.now()}
h.addEventListener('pointermove',mv);h.addEventListener('pointerdown',mv);h.addEventListener('pointerleave',function(){mx=null})})();
})();
