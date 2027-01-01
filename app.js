(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},root=document.documentElement;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#y').textContent=new Date().getFullYear();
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

/* entrance */
(function(){var e=$$('.block>*,.paper,.year,.split');if(reduce||!('IntersectionObserver'in window))return;var o=new IntersectionObserver(function(x){x.forEach(function(i){if(i.isIntersecting){i.target.classList.add('in');o.unobserve(i.target)}})},{rootMargin:'0px 0px -6% 0px'});e.forEach(function(n){if(n.getBoundingClientRect().top>innerHeight*.9){n.classList.add('rv');o.observe(n)}})})();
$$('[data-copy]').forEach(function(b){var t=b.textContent;b.addEventListener('click',function(){var ok=function(){b.textContent='Copied';setTimeout(function(){b.textContent=t},1800)},no=function(){b.textContent='Press and hold the address to copy';setTimeout(function(){b.textContent=t},2600)};if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.copy).then(ok,no);else no()})});
/* turn up the heat (directions from the abstract, lengths illustrative) */
(function(){if(!$('#heatdemo'))return;var A=[['Paid work and travel','#7d93b8',{men:-34,women:-17}],['Learning','#9a8bb8',{men:-32,women:-16}],['Social and community life','#c98a83',{men:-15,women:-32}],['Self-care','#7fa391',{men:20,women:20}],['Unpaid housework','#c9a45f',{men:0,women:0}]],day=$('#day'),inp=$('#temp'),say=$('#say'),who='women';
A.forEach(function(a){var d=document.createElement('div');d.className='act';d.innerHTML='<span></span><i></i><div class="track"><b></b></div>';d.firstChild.textContent=a[0];d.style.setProperty('--k',a[1]);day.appendChild(d);a.push(d)});
function up(){var v=inp.value/100;A.forEach(function(a){var x=a[2][who],i=$('i',a[3]);$('b',a[3]).style.width=(60+x*v)+'%';i.className=v<.15||!x?'':x<0?'dn':'up';i.textContent=v<.15?'':!x?'barely moves':x<0?(x<-25?'falls more':'falls'):'rises'});
var s=v<.15?'A mild day.':v<.6?'It is getting hot, and the day starts to shrink.':who==='men'?'Men cut back more on paid work and learning.':'Women lose more of their social time.';if(say.textContent!==s)say.textContent=s;$('#heatdemo').style.setProperty('--w',v)}
inp.addEventListener('input',up);$$('.who button').forEach(function(b){b.addEventListener('click',function(){who=b.dataset.w;$$('.who button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});up()})});up()})();
/* one sky, used on every page */
var K=[[0,'#b9b8d9','#edc9c4','#f8dcc0','#6f6a93','#f7a07a'],[.2,'#bcd3e6','#dfe6e6','#f8ecd9','#6f8a92','#fbd08a'],[.5,'#a9cbe3','#cfe1e8','#f3efe1','#5f8488','#fff0c2'],[.72,'#b6cde0','#eadfce','#f9dcb2','#6c7d86','#ffc670'],[.86,'#b3a5cc','#efb7ab','#fbcf9f','#655d86','#f58a5b'],[.94,'#625f93','#a96f90','#d48a86','#45456f','#ee7350'],[1,'#454b78','#6f6493','#b07c92','#343960','#e56a55']].map(function(k){return[k[0]].concat(k.slice(1).map(function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}))});
function Sky(el,host){var disc=$('.disc',el),t=+el.dataset.t,px=0,self={host:host,get t(){return t},set:function(v){t=Math.max(0,Math.min(1,v));draw()},lean:function(x){px=x;draw()},draw:draw};
function draw(){var i=1;while(i<K.length-1&&t>K[i][0])i++;var a=K[i-1],b=K[i],p=(t-a[0])/(b[0]-a[0]);['--top','--mid','--hor','--near','--sun'].forEach(function(n,c){host.style.setProperty(n,'rgb('+a[c+1].map(function(v,q){return Math.round(v+(b[c+1][q]-v)*p)})+')')});
var W=el.clientWidth,H=el.clientHeight,wide=W>759,main=host.id==='hero',lo=H*(main?.86:1.02),hi=main?(wide?H*.24:H*.6):H*.3,x=W*(.06+.88*t)+px*18,y=lo-(lo-hi)*Math.sin(Math.PI*t);
disc.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';host.classList.toggle('late',t>.91);
$$('.r',el).forEach(function(r,n){r.style.transform='translateX('+(px*-(n+1)*4).toFixed(1)+'px)'})}
draw();window.addEventListener('resize',draw);return self}
var sk=$('.sky');if(sk){var host=sk.parentElement,S=Sky(sk,host),rest=S.t;
if(!reduce&&matchMedia('(hover:hover)').matches){var want=0,have=0,go=false;host.addEventListener('pointermove',function(e){want=e.clientX/innerWidth*2-1;if(!go){go=true;requestAnimationFrame(function f(){have+=(want-have)*.07;S.lean(have);if(Math.abs(want-have)>.004)requestAnimationFrame(f);else go=false})}})}
if(host.id!=='hero'&&!reduce){window.addEventListener('scroll',function(){S.set(rest+Math.min(1,scrollY/host.offsetHeight)*.12)},{passive:true});var s0=null,from=Math.max(0,rest-.16);S.set(from);requestAnimationFrame(function f(ts){if(s0===null)s0=ts;var p=Math.min((ts-s0)/1600,1);if(scrollY<4)S.set(from+(rest-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})}}
var hero=$('#hero');if(!hero)return;
/* home: move the sun by hand, by the line, or by scrolling */
(function(){var inp=$('#hour'),out=$('#clock'),disc=$('.disc',hero),base=rest,run=true;
function clock(){var h=Math.round(6+S.t*14);return(h%12||12)+(h<12?' am':' pm')}
function show(v){S.set(v);inp.value=Math.round(S.t*1000);inp.style.setProperty('--p',S.t*100+'%');out.textContent=clock();inp.setAttribute('aria-valuetext',clock())}
inp.addEventListener('input',function(){run=false;base=inp.value/1000;show(base)});
var drag=false;disc.addEventListener('pointerdown',function(e){drag=true;run=false;disc.setPointerCapture(e.pointerId);e.preventDefault()});
disc.addEventListener('pointermove',function(e){if(!drag)return;var r=hero.getBoundingClientRect();base=Math.max(0,Math.min(1,((e.clientX-r.left)/r.width-.06)/.88));show(base)});
['pointerup','pointercancel'].forEach(function(v){disc.addEventListener(v,function(){drag=false})});
if(!reduce)window.addEventListener('scroll',function(){if(scrollY>hero.offsetHeight*1.1||drag)return;run=false;show(base+(Math.max(base,.97)-base)*Math.max(0,Math.min(1,scrollY/(hero.offsetHeight*.8))))},{passive:true});
if(reduce){show(base);return}var st=null;show(.02);requestAnimationFrame(function f(ts){if(!run)return;if(st===null)st=ts;var p=Math.min((ts-st)/3800,1);show(.02+(rest-.02)*(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2));if(p<1)requestAnimationFrame(f)})})();
/* questions open in place */
$$('.ask button').forEach(function(b,i){var li=b.closest('.ask'),an=$('.ans',li);function set(o){li.classList.toggle('open',o);b.setAttribute('aria-expanded',o);an.inert=!o}set(i===0);b.addEventListener('click',function(){var o=!li.classList.contains('open');$$('.ask.open button').forEach(function(x){if(x!==b)x.click()});set(o)})});
})();
