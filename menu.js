(() => {
 const header=document.querySelector('header');
 const toggle=header?.querySelector('.menu-toggle');
 const nav=header?.querySelector('nav');
 if(!header||!toggle||!nav)return;
 const label=toggle.querySelector('.menu-label');
 const setOpen=(open)=>{header.classList.toggle('menu-expanded',open);toggle.setAttribute('aria-expanded',String(open));label.textContent=open?'CLOSE':'MENU';};
 setOpen(false);
 header.classList.add('menu-ready');
 toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
 header.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus();}});
 nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});
 const media=window.matchMedia('(max-width:1280px)');
 media.addEventListener('change',()=>setOpen(false));
})();