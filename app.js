(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},root=document.documentElement;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#y').textContent=new Date().getFullYear();
$('#theme').addEventListener('click',function(){var t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}if(redraw)redraw(t)});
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

/* entrance */
(function(){var e=$$('.block,.paper,.year,.split');if(reduce||!('IntersectionObserver'in window))return;var o=new IntersectionObserver(function(x){x.forEach(function(i){if(i.isIntersecting){i.target.classList.add('in');o.unobserve(i.target)}})},{rootMargin:'0px 0px -6% 0px'});e.forEach(function(n){if(n.getBoundingClientRect().top>innerHeight*.9){n.classList.add('rv');o.observe(n)}})})();
$$('[data-copy]').forEach(function(b){var t=b.textContent;b.addEventListener('click',function(){var ok=function(){b.textContent='Copied';setTimeout(function(){b.textContent=t},1800)},no=function(){b.textContent='Press and hold the address to copy';setTimeout(function(){b.textContent=t},2600)};if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.copy).then(ok,no);else no()})});
var hero=$('#hero');if(!hero)return;
/* cards */
function flip(c,on,focus){c.classList.toggle('on',on);var f=$('.front',c),b=$('.back',c);f.inert=on;b.inert=!on;$('.front .turn',c).setAttribute('aria-expanded',on);if(focus)$('.turn',on?b:f).focus({preventScroll:true})}
$$('.flip').forEach(function(c){c.addEventListener('click',function(e){if(e.target.closest('a'))return;flip(c,!c.classList.contains('on'),!!e.target.closest('button'))})});
$$('.bld').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var c=$('#card-'+a.dataset.k);hop(a.dataset.k);c.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});$$('.flip').forEach(function(x){if(x!==c)flip(x,false)});setTimeout(function(){flip(c,true,true)},reduce?0:550)})});
function hop(k){var b=$('.bld[data-k='+k+']');if(!b||reduce)return;b.classList.remove('jump');b.getBoundingClientRect();b.classList.add('jump')}
/* headline word, and the building it belongs to */
(function(){var r=$('#rot'),L=[['heat','heat','#ffc94d'],['vaccines','clinic','#a9e3cb'],['classrooms','school','#cfc4ff'],['gender','heat','#ffc0a8']],i=0;if(reduce)return;
setInterval(function(){if(document.hidden||scrollY>innerHeight)return;i=(i+1)%L.length;r.classList.remove('in');r.getBoundingClientRect();r.textContent=L[i][0];r.style.background=L[i][2];r.classList.add('in');hop(L[i][1])},2600)})();
/* the sun: drag it through the day */
(function(){var sun=$('#sun'),stage=$('#stage'),tip=$('#tip'),t=.7,drag=false,touched=false,anim=0;
var S=[[0,'#ffd9c7','#fff1df'],[.22,'#cfe8ff','#fff6e3'],[.72,'#bfe0ff','#fff0cf'],[.8,'#ffd9b5','#ffeccf'],[.89,'#f9b8a6','#ffd9b8'],[.95,'#2a2f66','#5c5493'],[1,'#141a40','#363a73']];
function hex(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function mix(a,b,p){a=hex(a);b=hex(b);return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*p)})+')'}
function sky(k){for(var i=1;i<S.length;i++)if(t<=S[i][0])return mix(S[i-1][k],S[i][k],(t-S[i-1][0])/(S[i][0]-S[i-1][0]));return S[S.length-1][k]}
function clock(){var h=6+t*16,H=Math.floor(h);return(H%12||12)+(H<12?' am':' pm')}
function draw(){var W=hero.clientWidth,HH=hero.clientHeight,wide=W>759,m=wide?.09:.14,x=W*(m+(1-2*m)*t),lo=stage.offsetTop+(wide?120:70),hi=wide?110:stage.offsetTop-8,y=lo-(lo-hi)*Math.sin(Math.PI*(.1+.8*t));
sun.style.transform='translate('+x+'px,'+y+'px)';var n=Math.max(0,Math.min(1,(t-.89)/.06)),st=hero.style;st.setProperty('--s1',sky(1));st.setProperty('--s2',sky(2));st.setProperty('--n',n);
var dk=n>.4;hero.classList.toggle('night',dk);st.setProperty('--ht',dk?'#fffaf0':'#1b2140');st.setProperty('--hm',dk?'#dcdcf5':'#3f476b');st.setProperty('--hb',dk?'#b9ccff':'#2149b8');st.setProperty('--orb',dk?'#fff2cf':t>.77?'#ff9a4a':'#ffc02e');
sun.setAttribute('aria-valuenow',Math.round(6+t*16));sun.setAttribute('aria-valuetext',clock());if(touched)tip.textContent=clock()}
function to(g){cancelAnimationFrame(anim);var a=t,s=null;if(reduce){t=g;draw();return}(function f(ts){if(s===null&&ts)s=ts;var p=ts?Math.min((ts-s)/1100,1):0;t=a+(g-a)*(1-Math.pow(1-p,3));draw();if(p<1)anim=requestAnimationFrame(f)})()}
function at(e){var r=hero.getBoundingClientRect();var m=r.width>759?.09:.14;t=Math.max(0,Math.min(1,((e.clientX-r.left)/r.width-m)/(1-2*m)));draw()}
sun.addEventListener('pointerdown',function(e){drag=true;touched=true;cancelAnimationFrame(anim);sun.setPointerCapture(e.pointerId);draw()});
sun.addEventListener('pointermove',function(e){if(drag)at(e)});['pointerup','pointercancel'].forEach(function(v){sun.addEventListener(v,function(){drag=false})});
sun.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();touched=true;cancelAnimationFrame(anim);t=Math.max(0,Math.min(1,t+d/16));draw()}});
hero.addEventListener('pointermove',function(e){var r=sun.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,d=Math.hypot(dx,dy)||1,m=Math.min(6,d/20);sun.style.setProperty('--ex',dx/d*m+'px');sun.style.setProperty('--ey',dy/d*m+'px')});
redraw=function(th){to(th==='dark'?1:.7)};
window.addEventListener('resize',draw);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
if(root.dataset.theme==='dark'){t=1;draw()}else if(reduce)draw();else{t=.12;draw();to(.7)}})();
/* moving words follow the scroll */
(function(){var m=$('#mq');if(!m)return;function f(){m.style.transform='translateX('+(-(scrollY*.45)%(m.scrollWidth/3))+'px)'}if(!reduce)window.addEventListener('scroll',function(){requestAnimationFrame(f)},{passive:true})})();
/* turn up the heat (directions from the abstract, lengths illustrative) */
(function(){var A=[['Paid work and travel','#6f9bff',{men:-34,women:-17}],['Learning','#b9a7f5',{men:-32,women:-16}],['Social and community life','#ffb08f',{men:-15,women:-32}],['Self-care','#7fd1b4',{men:20,women:20}],['Unpaid housework','#ffd15c',{men:0,women:0}]],day=$('#day'),inp=$('#temp'),say=$('#say'),who='women';
A.forEach(function(a){var d=document.createElement('div');d.className='act';d.innerHTML='<span></span><i></i><div class="track"><b></b></div>';d.firstChild.textContent=a[0];d.style.setProperty('--k',a[1]);day.appendChild(d);a.push(d)});
function up(){var v=inp.value/100;A.forEach(function(a){var x=a[2][who],i=$('i',a[3]);$('b',a[3]).style.width=(60+x*v)+'%';i.className=v<.15||!x?'':x<0?'dn':'up';i.textContent=v<.15?'':!x?'barely moves':x<0?(x<-25?'falls more':'falls'):'rises'});
var s=v<.15?'A mild day. Drag the slider.':v<.6?'It is getting hot, and the day starts to shrink.':who==='men'?'Men cut back more on paid work and learning.':'Women lose more of their social time.';if(say.textContent!==s)say.textContent=s}
inp.addEventListener('input',up);$$('.who button').forEach(function(b){b.addEventListener('click',function(){who=b.dataset.w;$$('.who button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});up()})});up()})();
})();
