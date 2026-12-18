(function(){
var bar=document.getElementById('bar'),mast=document.getElementById('mast');
if(mast&&'IntersectionObserver' in window){new IntersectionObserver(function(e){bar.classList.toggle('on',!e[0].isIntersecting)}).observe(mast)}
var tr=document.getElementById('track');
if(tr){var real=Array.prototype.slice.call(tr.children),n=real.length,K=3,timer,jumping=false;
 for(var k=n-K;k<n;k++){var c=real[k].cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(function(a){a.tabIndex=-1});c.querySelectorAll('img').forEach(function(m){m.loading='eager'});tr.insertBefore(c,tr.children[k-(n-K)])}
 for(var k=0;k<K;k++){var c=real[k].cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(function(a){a.tabIndex=-1});c.querySelectorAll('img').forEach(function(m){m.loading='eager'});tr.appendChild(c)}
 var sl=tr.children;
 function pos(i,smooth){var s=sl[i];tr.style.scrollBehavior=smooth?'smooth':'auto';tr.style.scrollSnapType=smooth?'x mandatory':'none';tr.scrollLeft=s.offsetLeft-(tr.clientWidth-s.clientWidth)/2;if(!smooth){void tr.offsetWidth;tr.style.scrollSnapType='x mandatory'}}
 function cur(){var c=tr.scrollLeft+tr.clientWidth/2,b=0,d=1e9;for(var i=0;i<sl.length;i++){var m=Math.abs(sl[i].offsetLeft+sl[i].clientWidth/2-c);if(m<d){d=m;b=i}}return b}
 function go(i){pos(Math.max(0,Math.min(sl.length-1,i)),true)}
 var st;function settle(){clearTimeout(st);st=setTimeout(function(){var i=cur();if(i<K)pos(i+n,false);else if(i>=n+K)pos(i-n,false)},140)}
 tr.addEventListener('scroll',settle,{passive:true});
 function init(){pos(K,false)}init();addEventListener('load',init);if(document.fonts)document.fonts.ready.then(init);addEventListener('resize',function(){pos(cur()<K?K:cur()>=n+K?K:cur(),false)});
 document.querySelector('.arr.prev').onclick=function(){go(cur()-1);stop()};document.querySelector('.arr.next').onclick=function(){go(cur()+1);stop()};
 function start(){stop();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;timer=setInterval(function(){go(cur()+1)},5000)}
 function stop(){clearInterval(timer)}
 tr.addEventListener('pointerdown',stop);tr.addEventListener('mouseenter',stop);tr.addEventListener('mouseleave',start);tr.addEventListener('focusin',stop);start();
 tr.addEventListener('click',function(e){var a=e.target.closest('a.ph');if(a)e.preventDefault()})}
var lb=document.getElementById('lb');if(!lb)return;var im=lb.querySelector('img'),cap=lb.querySelector('p'),list=[],i=0;
function show(n){i=(n+list.length)%list.length;var a=list[i];im.src=a.dataset.full;im.alt=a.querySelector('img').alt;cap.textContent=im.alt+'  ·  '+(i+1)+' / '+list.length}
document.addEventListener('click',function(e){var a=e.target.closest('a.ph');if(!a||a.classList.contains('nolb'))return;e.preventDefault();
 list=Array.prototype.filter.call(a.closest('section').querySelectorAll('a.ph'),function(x){return !x.hidden});i=list.indexOf(a);if(!lb.open)lb.showModal();show(i)});
lb.querySelector('.x').onclick=function(){lb.close()};lb.querySelector('.p').onclick=function(){show(i-1)};lb.querySelector('.n').onclick=function(){show(i+1)};
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});lb.addEventListener('close',function(){im.removeAttribute('src')});
var ch=document.querySelectorAll('.chips button');
ch.forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f,on=b.getAttribute('aria-pressed')==='true';ch.forEach(function(x){x.setAttribute('aria-pressed','false')});
 if(f==='all'||on){f='all';ch[0].setAttribute('aria-pressed','true')}else b.setAttribute('aria-pressed','true');
 document.querySelectorAll('#g2 .ph').forEach(function(a){a.hidden=!(f==='all'||a.dataset.cat===f)})})});
})();
