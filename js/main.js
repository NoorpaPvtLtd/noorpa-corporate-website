document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const launcher=document.getElementById('hubLauncher'),popup=document.getElementById('hubPopover'),close=document.getElementById('hubClose');
 const apps=popup?.querySelector('.hub-apps'),loginView=document.getElementById('hubLoginView'),frame=document.getElementById('hubLoginFrame'),prompt=document.getElementById('hubPrompt'),loginTitle=document.getElementById('hubLoginTitle'),back=document.getElementById('hubLoginBack');
 const resetHub=()=>{if(!popup)return;popup.classList.remove('is-login','is-dashboard');if(apps)apps.hidden=false;if(loginView)loginView.hidden=true;if(prompt)prompt.textContent='Choose your workspace';if(loginTitle)loginTitle.textContent='Secure sign in';if(back)back.textContent='← Back to workspaces';if(frame)frame.src='about:blank';};
 const setPopup=open=>{if(!popup||!launcher)return;popup.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open)close?.focus();else{resetHub();launcher.focus();}};
 // Open each workspace as a normal full-window page. Avoid embedding authentication forms or dashboards in the Hub modal, which can trap focus and block typing.
 popup?.querySelectorAll('.hub-app-link').forEach(link=>link.addEventListener('click',()=>{setPopup(false);}));
 back?.addEventListener('click',resetHub);
 launcher?.addEventListener('click',()=>setPopup(popup.hidden));
 close?.addEventListener('click',()=>setPopup(false));
 popup?.addEventListener('click',e=>{if(e.target===popup)setPopup(false)});
 // Workspace authentication runs directly on its own origin; no iframe session handoff is needed.

 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&popup&&!popup.hidden)setPopup(false)});
});