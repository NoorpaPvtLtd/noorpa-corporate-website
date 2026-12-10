document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const launcher=document.getElementById('hubLauncher'),popup=document.getElementById('hubPopover'),close=document.getElementById('hubClose');
 const setPopup=open=>{if(!popup||!launcher)return;popup.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open)close?.focus();else launcher.focus();};
 // Workspace links always navigate the top-level browser window; no embedded login/dashboard iframe.
 popup?.querySelectorAll('.hub-app-link').forEach(link=>link.addEventListener('click',event=>{
   event.preventDefault();
   const destination=link.href;
   window.location.assign(destination);
 }));
 launcher?.addEventListener('click',()=>setPopup(popup.hidden));
 close?.addEventListener('click',()=>setPopup(false));
 popup?.addEventListener('click',event=>{if(event.target===popup)setPopup(false);});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&popup&&!popup.hidden)setPopup(false)});
});