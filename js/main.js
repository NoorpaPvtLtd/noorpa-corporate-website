document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const launcher=document.getElementById('hubLauncher'),popup=document.getElementById('hubPopover'),close=document.getElementById('hubClose');
 const setPopup=open=>{if(!popup||!launcher)return;popup.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open)close?.focus();else launcher.focus();};
 launcher?.addEventListener('click',()=>setPopup(popup.hidden));
 close?.addEventListener('click',()=>setPopup(false));
 popup?.addEventListener('click',e=>{if(e.target===popup)setPopup(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&popup&&!popup.hidden)setPopup(false)});
});