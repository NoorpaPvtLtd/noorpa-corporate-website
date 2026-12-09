document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
 const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
 const button=document.querySelector('.theme-toggle'),root=document.documentElement;
 let saved=null;try{saved=localStorage.getItem('noorpa-theme')}catch(e){}
 const prefersDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
 const apply=theme=>{root.dataset.theme=theme;const dark=theme==='dark';if(button){button.setAttribute('aria-pressed',String(dark));button.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');const icon=button.querySelector('.theme-icon'),label=button.querySelector('.theme-label');if(icon)icon.textContent=dark?'☀':'☾';if(label)label.textContent=dark?'Light':'Dark';}document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#071321':'#06182b');};
 apply(saved||(prefersDark?'dark':'light'));
 if(button)button.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('noorpa-theme',next)}catch(e){}apply(next)});
});