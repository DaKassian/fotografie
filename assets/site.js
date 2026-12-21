(function(){
var bar=document.getElementById('bar'),mast=document.getElementById('mast');
if(mast&&'IntersectionObserver' in window){new IntersectionObserver(function(e){bar.classList.toggle('on',!e[0].isIntersecting)}).observe(mast)}
var tr=document.getElementById('track');
if(tr){var real=Array.prototype.slice.call(tr.children),n=real.length,K=3,timer,jumping=false;
 for(var k=n-K;k<n;k++){var c=real[k].cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(function(a){a.tabIndex=-1});if(k===n-1)c.querySelectorAll('img').forEach(function(m){m.loading='eager'});tr.insertBefore(c,tr.children[k-(n-K)])}
 for(var k=0;k<K;k++){var c=real[k].cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(function(a){a.tabIndex=-1});tr.appendChild(c)}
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
(function(){var f=document.getElementById('cform');if(!f)return;var via='mail';
f.querySelectorAll('button[data-via]').forEach(function(b){b.addEventListener('click',function(){via=b.dataset.via})});
f.addEventListener('submit',function(e){e.preventDefault();var ok=true;['name','msg'].forEach(function(k){var el=f.elements[k];var bad=!el.value.trim();el.classList.toggle('bad',bad);if(bad&&ok){el.focus();ok=false}});if(!ok)return;
 var d=f.elements.datum.value,dt=d?d.split('-').reverse().join('.'):'offen';
 var t='Hallo Kassian,\n\n'+f.elements.msg.value.trim()+'\n\nAnlass: '+f.elements.anlass.value+'\nDatum: '+dt+'\nOrt: '+(f.elements.ort.value.trim()||'offen')+'\n\nViele Grüße\n'+f.elements.name.value.trim();
 if(via==='wa')window.open('https://wa.me/4915203811712?text='+encodeURIComponent(t),'_blank','noopener');
 else location.href='mailto:fotografie@koeck.one?subject='+encodeURIComponent('Anfrage: '+f.elements.anlass.value+' ('+dt+')')+'&body='+encodeURIComponent(t)})})();
/* Preisrechner (PLATZHALTER-PREISE – bitte anpassen) */
(function(){var f=document.getElementById('calc');if(!f)return;
var P={bewerbung:{base:89,incl:3,img:15,label:'Bewerbungsfoto'},business:{base:149,incl:5,img:15,label:'Business-Porträt'},portrait:{base:179,incl:8,img:12,label:'Porträt-Shooting'},event:{hour:95,min:2,label:'Event'},konzert:{hour:110,min:2,label:'Konzert'}};
var std=f.querySelector('#std'),bil=f.querySelector('#bil'),exp=f.querySelector('#exp'),pers=f.querySelector('#pers'),out=f.querySelector('#preis'),info=f.querySelector('#preisinfo');
function typ(){return f.querySelector('input[name=typ]:checked').value}
function calc(){var t=typ(),p=P[t],v,txt;
 f.querySelectorAll('[data-for]').forEach(function(el){var on=el.dataset.for.split(' ').indexOf(t)>-1;(el.tagName==='INPUT'?el.parentNode:el).hidden=!on;if(!on&&el.type==='checkbox')el.checked=false});
 document.getElementById('stdv').textContent=std.value+' Std.';document.getElementById('bilv').textContent=bil.value;
 if(p.hour){var h=Math.max(p.min,+std.value);v=p.hour*h;txt=h+' Std. vor Ort, alle gelungenen Bilder bearbeitet'}
 else{var n=+bil.value;v=p.base+Math.max(0,n-p.incl)*p.img;if(pers.checked)v*=1.6;txt=n+' bearbeitete Bilder'+(pers.checked?', zwei Personen':'')}
 if(exp.checked){v*=1.25;txt+=', Express'}
 v=Math.round(v/5)*5;out.textContent='ab '+v+' €';info.textContent=txt;
 f.dataset.sum=p.label+', '+txt+', Richtpreis ab '+v+' €'}
f.addEventListener('input',calc);calc();
document.getElementById('calcgo').addEventListener('click',function(){var c=document.getElementById('cform');if(!c)return;
 var map={bewerbung:'Bewerbungsfoto',business:'Business-Porträt',portrait:'Porträt',event:'Event',konzert:'Konzert'};c.elements.anlass.value=map[typ()];
 var m=c.elements.msg;if(!m.value.trim())m.value='Ich interessiere mich für: '+f.dataset.sum+'.\n\n'})})();
/* Spielwiese */
(function(){var st=document.getElementById('stage');if(!st)return;
var A=[1.4,2,2.8,4,5.6,8,11,16],S=[1/2000,1/1000,1/500,1/250,1/125,1/60,1/30,1/15,1/8],I=[100,200,400,800,1600,3200,6400];
var ap=document.getElementById('ap'),sh=document.getElementById('sh'),iso=document.getElementById('iso'),bg=st.querySelector('.bg'),fg=st.querySelector('.fg'),cv=document.getElementById('noise'),cx=cv.getContext('2d'),me=document.getElementById('meter'),vd=document.getElementById('verdict');
function noise(a){var d=cx.createImageData(cv.width,cv.height);for(var i=0;i<d.data.length;i+=4){var g=128+(Math.random()-.5)*255;d.data[i]=d.data[i+1]=d.data[i+2]=g;d.data[i+3]=a}cx.putImageData(d,0,0)}
function fmt(s){return s>=1?s+' s':'1/'+Math.round(1/s)+' s'}
function up(){var a=A[ap.value],s=S[sh.value],o=I[iso.value];
 document.getElementById('apv').textContent='f/'+a;document.getElementById('shv').textContent=fmt(s);document.getElementById('isov').textContent=o;
 var ev=Math.log2(Math.pow(2.8,2)/(1/250))-Math.log2(400/100)-(Math.log2(a*a/s)-Math.log2(o/100));
 var br=Math.pow(2,ev*0.55),blurBg=Math.max(0,(11-a)/11)*14,mot=s>=1/60?Math.min(6,Math.log2(s*60)*2+1):0;
 bg.style.filter='blur('+(blurBg+mot)+'px) brightness('+br+')';fg.style.filter='blur('+mot+'px) brightness('+br+')';
 fg.style.opacity=a>=11?0:1;bg.style.filter=a>=11?'blur('+mot+'px) brightness('+br+')':bg.style.filter;
 var na=Math.max(0,Math.log2(o/400))*28;noise(na);
 me.textContent=(ev>0?'+':'')+ev.toFixed(1)+' EV';
 vd.textContent=ev>1.3?'Zu hell, die Lichter brennen aus.':ev<-1.3?'Zu dunkel, Details versinken im Schatten.':mot>2?'Gut belichtet, aber verwackelt: Zeit kürzer wählen.':o>=3200?'Belichtung passt, aber das Rauschen fällt auf.':a<=2.8?'Passt! Offene Blende, der Hintergrund schmilzt weg: typischer Porträt-Look.':'Passt! Alles scharf, eher dokumentarischer Look.'}
[ap,sh,iso].forEach(function(r){r.addEventListener('input',up)});up()})();
/* Sternspuren (fester Hintergrund, rotiert langsam um den Himmelspol) */
(function(){var c=document.getElementById('sky');if(!c)return;var x=c.getContext('2d');
function draw(){var W=innerWidth,H=Math.max(innerHeight,screen.height||0),px=W*.5,py=-H*.08,R=Math.ceil(Math.hypot(Math.max(px,W-px),H-py))+20,s=.5,S=Math.ceil(2*R*s);
 c.width=c.height=S;c.style.width=c.style.height=(2*R)+'px';c.style.left=(px-R)+'px';c.style.top=(py-R)+'px';
 x.setTransform(s,0,0,s,0,0);x.clearRect(0,0,2*R,2*R);x.lineCap='round';
 var n=W<700?320:640;
 for(var i=0;i<n;i++){var r=Math.sqrt(Math.random())*R,a=Math.random()*6.283,len=.25+Math.random()*.55,b=.15+Math.random()*.6,col=Math.random()<.18?[170,200,255]:Math.random()<.08?[255,214,170]:[235,240,255];
  var g=x.createConicGradient?x.createConicGradient(a,R,R):null;
  if(g){g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(Math.min(.999,len/6.283),'rgba('+col+','+b+')');g.addColorStop(Math.min(1,len/6.283+.0005),'rgba('+col+',0)');x.strokeStyle=g}else x.strokeStyle='rgba('+col+','+b*.6+')';
  x.lineWidth=(r<R*.15?1.2:1.6)/s*.6;x.beginPath();x.arc(R,R,r,a,a+len);x.stroke()}}
var lw=0;function fit(){if(Math.abs(innerWidth-lw)<2)return;lw=innerWidth;draw()}fit();addEventListener('resize',fit)})();
/* Lightbox: Wischen, Doppeltipp/Pinch-Zoom */
(function(){var lb=document.getElementById('lb');if(!lb)return;var im=lb.querySelector('img'),sx=0,sy=0,z=1,tx=0,ty=0,pd=0,pz=1,px=0,py=0,last=0;
function set(){im.style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')';lb.classList.toggle('zoom',z>1)}
function reset(){z=1;tx=ty=0;set()}
new MutationObserver(reset).observe(im,{attributes:true,attributeFilter:['src']});
im.addEventListener('dblclick',function(e){if(z>1)reset();else{z=2.5;set()}});
lb.addEventListener('touchstart',function(e){if(e.touches.length===2){pd=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);pz=z}else{sx=e.touches[0].clientX;sy=e.touches[0].clientY;px=tx;py=ty;
 var n=Date.now();if(n-last<280&&e.target===im){z>1?reset():(z=2.5,set());e.preventDefault()}last=n}},{passive:false});
lb.addEventListener('touchmove',function(e){if(e.touches.length===2){var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);z=Math.min(5,Math.max(1,pz*d/pd));set();e.preventDefault()}
 else if(z>1){tx=px+e.touches[0].clientX-sx;ty=py+e.touches[0].clientY-sy;set();e.preventDefault()}},{passive:false});
lb.addEventListener('touchend',function(e){if(z>1||e.touches.length)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)lb.querySelector(dx<0?'.n':'.p').click();else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5)lb.close()});
var dr=false;im.addEventListener('mousedown',function(e){if(z>1){dr=true;sx=e.clientX;sy=e.clientY;px=tx;py=ty;e.preventDefault()}});
addEventListener('mousemove',function(e){if(dr){tx=px+e.clientX-sx;ty=py+e.clientY-sy;set()}});addEventListener('mouseup',function(){dr=false})})();
(function(){var b=document.getElementById('ba');if(!b)return;var r=b.querySelector('input');
function set(v){b.style.setProperty('--p',v+'%')}r.addEventListener('input',function(){set(r.value)});
var shown=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!shown&&!matchMedia('(prefers-reduced-motion:reduce)').matches){shown=true;var t0=performance.now();(function a(t){var k=Math.min(1,(t-t0)/1600),v=50+Math.sin(k*Math.PI*2)*22*(1-k);set(v);r.value=v;if(k<1)requestAnimationFrame(a)})(t0)}},{threshold:.5}).observe(b)})();
(function(){var b=document.getElementById('ba');if(!b)return;var r=b.querySelector('input'),down=false;
function at(e){var rc=b.getBoundingClientRect(),v=Math.max(0,Math.min(100,(e.clientX-rc.left)/rc.width*100));r.value=v;b.style.setProperty('--p',v+'%')}
b.addEventListener('pointerdown',function(e){down=true;at(e);b.setPointerCapture(e.pointerId);e.preventDefault()});
b.addEventListener('pointermove',function(e){if(down)at(e)});b.addEventListener('pointerup',function(){down=false});b.addEventListener('pointercancel',function(){down=false})})();
