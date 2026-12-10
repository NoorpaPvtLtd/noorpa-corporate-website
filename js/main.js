document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const launcher=document.getElementById('hubLauncher'),popup=document.getElementById('hubPopover'),close=document.getElementById('hubClose');
 const apps=popup?.querySelector('.hub-apps'),loginView=document.getElementById('hubLoginView'),frame=document.getElementById('hubLoginFrame'),prompt=document.getElementById('hubPrompt'),loginTitle=document.getElementById('hubLoginTitle'),back=document.getElementById('hubLoginBack');
 const resetHub=()=>{if(!popup)return;popup.classList.remove('is-login','is-dashboard');if(apps)apps.hidden=false;if(loginView)loginView.hidden=true;if(prompt)prompt.textContent='Choose your workspace';if(loginTitle)loginTitle.textContent='Secure sign in';if(back)back.textContent='← Back to workspaces';if(frame)frame.src='about:blank';};
 const setPopup=open=>{if(!popup||!launcher)return;popup.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open)close?.focus();else{resetHub();launcher.focus();}};
 popup?.querySelectorAll('.hub-app-link').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();const isAccounts=link.getAttribute('href').includes('/accounts');const app=isAccounts?'accounts':'labs';const url=link.getAttribute('href');if(apps)apps.hidden=true;if(loginView)loginView.hidden=false;popup.classList.add('is-login');if(prompt)prompt.textContent='Secure workspace sign in';if(loginTitle)loginTitle.textContent=isAccounts?'NOORPA Accounts':'PFZ Labs';if(frame)frame.src=(isAccounts?'https://noorpa-accounts.pages.dev/':'https://noorpa-pfz-lab.pages.dev/')+'?hubLogin=1';}));
 back?.addEventListener('click',resetHub);
 launcher?.addEventListener('click',()=>setPopup(popup.hidden));
 close?.addEventListener('click',()=>setPopup(false));
 popup?.addEventListener('click',e=>{if(e.target===popup)setPopup(false)});
 window.addEventListener('message',e=>{if(!frame||!popup||popup.hidden||e.source!==frame.contentWindow||e.data?.type!=='noorpa:workspace-authenticated')return;const destinations={'https://noorpa-accounts.pages.dev':{accounts:'https://noorpa-accounts.pages.dev/'},'https://noorpa-pfz-lab.pages.dev':{labs:'https://noorpa-pfz-lab.pages.dev/'}};const dest=destinations[e.origin]?.[e.data.app],session=e.data.session;if(!dest||!session||typeof session.access_token!=='string'||typeof session.refresh_token!=='string')return;location.assign(dest+'#noorpa_session='+encodeURIComponent(JSON.stringify({access_token:session.access_token,refresh_token:session.refresh_token})));});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&popup&&!popup.hidden)setPopup(false)});
});