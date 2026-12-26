// スマホのメニュー
(()=>{
  const b=document.querySelector('.mb'),n=document.getElementById('menu');
  const L={en:['Open menu','Close menu'],'zh-Hans':['打开菜单','关闭菜单'],'zh-Hant':['開啟選單','關閉選單'],ko:['메뉴 열기','메뉴 닫기']}[document.documentElement.lang]||['メニューを開く','メニューを閉じる'];
  const set=o=>{b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',L[+o]);document.documentElement.classList.toggle('open',o)};
  b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
  n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'){set(false)}});
})();
