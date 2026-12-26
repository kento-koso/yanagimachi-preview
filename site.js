// スマホのメニュー
(()=>{
  const b=document.querySelector('.mb'),n=document.getElementById('menu');
  const set=o=>{b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');document.documentElement.classList.toggle('open',o)};
  b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
  n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'){set(false)}});
})();
// 入口の写真の上を、街道の人が歩く
(()=>{
  return; // 絵を差し替えるまで止めておく
  const a=[...document.querySelectorAll('.iri a')],e=x=>x.querySelector('.e');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  if(matchMedia('(hover:hover)').matches){
    a.forEach(x=>{for(const [t,v] of [['pointerenter',1],['focus',1],['pointerleave',0],['blur',0]]) x.addEventListener(t,()=>e(x).classList.toggle('iku',!!v))});
    return;
  }
  // スマホ：見えたら一度だけ通りすぎる。上の人から順に
  const io=new IntersectionObserver(es=>es.forEach(t=>{
    const m=e(t.target);
    if(!t.isIntersecting||m.classList.contains('iku')) return;
    m.style.setProperty('--d',a.indexOf(t.target)*.7+'s'); m.classList.add('iku');
  }),{threshold:.9});
  a.forEach(x=>{io.observe(x); e(x).addEventListener('animationiteration',v=>{if(v.animationName==='iku')e(x).classList.remove('iku')})});
})();
