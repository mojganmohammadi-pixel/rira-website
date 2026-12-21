(function(){
var d=document,b=d.body;
try{if(sessionStorage.getItem('rira-seen'))b.classList.add('skip');sessionStorage.setItem('rira-seen','1')}catch(e){}
setTimeout(function(){b.classList.add('ready')},900);
setTimeout(function(){var c=d.querySelector('.curtain');if(c)c.style.display='none'},2400);
// menu
var btn=d.querySelector('.bar-menu'),ov=d.getElementById('overlay');
function setMenu(o){ov.hidden=!o;btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu';b.style.overflow=o?'hidden':''}
btn.addEventListener('click',function(){setMenu(ov.hidden)});
ov.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden)setMenu(false)});
// timecode
var tc=d.querySelector('.tc'),t0=Date.now();
function p(n){return(n<10?'0':'')+n}
(function tick(){var ms=Date.now()-t0,s=Math.floor(ms/1000);tc.textContent='00:'+p(Math.floor(s/60)%60)+':'+p(s%60)+':'+p(Math.floor(ms/1000*24)%24);requestAnimationFrame(tick)})();
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
d.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
// manifesto words
var ws=[].slice.call(d.querySelectorAll('.man-text .w')),mt=d.querySelector('.man-text');
function words(){var r=mt.getBoundingClientRect(),vh=innerHeight,pr=(vh*.85-r.top)/(r.height+vh*.35);pr=Math.max(0,Math.min(1,pr));var n=Math.round(pr*ws.length);ws.forEach(function(w,i){w.classList.toggle('on',i<n)})}
addEventListener('scroll',words,{passive:true});words();
// cursor image
var ci=d.querySelector('.cursor-img');
if(ci&&matchMedia('(hover:hover) and (pointer:fine)').matches){var im=ci.querySelector('img'),x=0,y=0,cx=0,cy=0;
 d.querySelectorAll('.reel-row a').forEach(function(a){a.addEventListener('mouseenter',function(){im.src=a.dataset.img;ci.classList.add('on')});a.addEventListener('mouseleave',function(){ci.classList.remove('on')})});
 addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY});
 (function mv(){cx+=(x-cx)*.14;cy+=(y-cy)*.14;ci.style.left=cx+'px';ci.style.top=cy+'px';requestAnimationFrame(mv)})();}
// newsletter
var f=d.getElementById('newsletter-form');f.addEventListener('submit',function(e){e.preventDefault();d.querySelector('.form-msg').textContent='Thank you. The letter will find you.';f.reset()});
})();
