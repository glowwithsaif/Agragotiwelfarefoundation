// Motion layer. Runs after app.js and uses its slides, at, move() and showSlide().
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const app=document.getElementById('app'),head=document.querySelector('header');
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{id:'progress'}));
const onScroll=()=>{head.classList.toggle('scrolled',scrollY>8);const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?scrollY/max:0})`};
addEventListener('scroll',onScroll,{passive:true});

// click ripple
addEventListener('pointerdown',e=>{
  const t=e.target.closest('.btn,.line button,.num button,.switch a');
  if(!t||t.disabled||calm)return;
  t.classList.add('ripple-host');
  const r=t.getBoundingClientRect(),size=Math.max(r.width,r.height)*2.2,s=document.createElement('span');
  s.className='ripple';
  s.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-r.left-size/2}px;top:${e.clientY-r.top-size/2}px`;
  t.appendChild(s);setTimeout(()=>s.remove(),650);
});

// numbers count up once they are seen
function count(el){
  const m=el.textContent.match(/^(\d+)(.*)$/);if(!m||calm)return;
  const start=performance.now();
  const step=now=>{const p=Math.max(0,Math.min(1,(now-start)/1200));el.textContent=Math.round(m[1]*(1-(1-p)**3))+m[2];if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

// fade-up on scroll
const seen=new IntersectionObserver(list=>list.forEach(x=>{
  if(!x.isIntersecting)return;
  const el=x.target;seen.unobserve(el);el.classList.add('in');
  const n=el.querySelector(':scope>b');if(n&&el.closest('.stats,.stories'))count(n);
  setTimeout(()=>{el.classList.remove('rv','in');el.style.removeProperty('--d')},1100); // hand back to hover effects
}),{threshold:.1});
const TARGETS='h2,.need,.ongoing article,.stats>div,.stories article,section.split>div,#impact>p,.donor,.m-steps li,.panel,footer>*';
function reveal(root){
  if(calm||app.dataset.still)return;
  root.querySelectorAll(TARGETS).forEach(el=>{
    if(el.dataset.rv)return;el.dataset.rv=1;
    el.style.setProperty('--d',([...el.parentNode.children].indexOf(el)%4)*.08+'s');
    el.classList.add('rv');seen.observe(el);
  });
}

// auto slider for "Our work"
let playing=!calm,timer,hover=false,visible=false,key='';
const slider=()=>app.querySelector('.slider');
const blocked=()=>!playing||hover||!visible||document.hidden||slides.length<2;
function restart(){
  clearTimeout(timer);
  const s=slider();if(!s)return;
  const line=s.querySelector('.bar');line.classList.remove('run');line.offsetWidth;
  s.classList.toggle('paused',blocked());
  if(blocked())return;
  line.classList.add('run');
  timer=setTimeout(()=>{s.style.setProperty('--dir',1);move(1)},4000);
}
function dots(){
  const s=slider(),box=s.querySelector('.dots');
  box.innerHTML=slides.length>1?slides.map((_,i)=>`<button type="button" aria-label="Photo ${i+1}" class="${i==at?'on':''}" data-dot="${i}"></button>`).join(''):'';
  s.querySelector('#play').hidden=slides.length<2;
}
function setup(){
  const s=slider();if(!s||s.dataset.auto)return;
  s.dataset.auto=1;hover=false;
  s.insertAdjacentHTML('beforeend',`<button type="button" id="play" aria-label="${playing?'Pause':'Play'} slideshow">${playing?'❚❚':'▶'}</button><div class="dots"></div><i class="bar"></i>`);
  s.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse'){hover=true;restart()}});
  s.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse'){hover=false;restart()}});
  s.addEventListener('click',e=>{
    const d=e.target.dataset;
    if(e.target.id=='prev')s.style.setProperty('--dir',-1);
    if(e.target.id=='next')s.style.setProperty('--dir',1);
    if(d.dot){s.style.setProperty('--dir',+d.dot<at?-1:1);at=+d.dot;showSlide()}
    if(e.target.id=='play'){playing=!playing;e.target.textContent=playing?'❚❚':'▶';e.target.ariaLabel=(playing?'Pause':'Play')+' slideshow';hover=false;restart()}
  });
  // showSlide() changes the counter: refresh dots and timer whenever it does
  new MutationObserver(()=>{dots();restart()}).observe(s.querySelector('#count'),{childList:true});
  new IntersectionObserver(([x])=>{visible=x.isIntersecting;restart()},{threshold:.5}).observe(s);
  showSlide(); // sync the counter with the current list
}
document.addEventListener('visibilitychange',restart);

const refresh=()=>{reveal(app);setup();onScroll()};
new MutationObserver(refresh).observe(app,{childList:true,subtree:true});
addEventListener('hashchange',()=>{delete app.dataset.still;clearTimeout(timer);app.classList.remove('enter');app.offsetWidth;app.classList.add('enter')});
refresh();reveal(document.querySelector('footer').parentNode);
})();
