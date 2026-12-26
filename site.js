// スマホのメニュー
(()=>{
  const b=document.querySelector('.mb'),n=document.getElementById('menu');
  const set=o=>{b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');document.documentElement.classList.toggle('open',o)};
  b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
  n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'){set(false)}});
})();
