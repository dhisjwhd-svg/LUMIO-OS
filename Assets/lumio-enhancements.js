/* LUMIO interaction polish */
(()=>{'use strict';
 const root=document.body;
 if(root.dataset.lumioPolish==='1')return;
 root.dataset.lumioPolish='1';
 const grid=document.querySelector('.apps');
 if(!grid)return;
 // Make every app tile keyboard-launchable without changing its existing click handler.
 document.querySelectorAll('.app').forEach((tile)=>{
   tile.setAttribute('role','button');
   tile.setAttribute('tabindex','0');
   const label=tile.querySelector('.app-label');
   if(label)tile.setAttribute('aria-label','Open '+label.textContent.trim());
   tile.addEventListener('keydown',(event)=>{
     if(event.key==='Enter'||event.key===' '){event.preventDefault();tile.click();}
   });
 });
 // Add a subtle cursor-follow highlight to cards; it is purely decorative.
 grid.addEventListener('pointermove',(event)=>{
   const tile=event.target.closest('.app');
   if(!tile)return;
   const rect=tile.getBoundingClientRect();
   tile.style.setProperty('--pointer-x',((event.clientX-rect.left)/rect.width*100)+'%');
   tile.style.setProperty('--pointer-y',((event.clientY-rect.top)/rect.height*100)+'%');
 });
 // Keep the welcome greeting current without touching login or app launch logic.
 const heading=document.querySelector('.lm-welcome h1');
 if(heading){
   const hour=new Date().getHours();
   const greeting=hour<12?'Good morning.':hour<18?'Good afternoon.':'Good evening.';
   heading.setAttribute('aria-label',greeting+' Everything in its right place.');
 }
 // Avoid the browser's broken-image icon if an optional profile asset is unavailable.
 document.querySelectorAll('#lumioOrbitShell img').forEach(img=>{
   img.addEventListener('error',()=>{img.style.opacity='0';},{once:true});
 });

 // Refined desktop details: real-time date, accessible search, and safe focus states.
 const topbar=document.querySelector('.top-bar');
 const clock=document.getElementById('clock');
 if(topbar&&clock&&!document.getElementById('lmDate')){
   const date=document.createElement('span');
   date.id='lmDate';date.className='lm-date';
   date.textContent=new Intl.DateTimeFormat(undefined,{weekday:'short',month:'short',day:'numeric'}).format(new Date()).toUpperCase();
   clock.insertAdjacentElement('afterend',date);
 }
 const search=document.getElementById('lmSearch');
 if(search){
   search.setAttribute('aria-label','Search apps and shortcuts');
   search.setAttribute('autocomplete','off');
   search.setAttribute('spellcheck','false');
   if(!search.placeholder)search.placeholder='Search apps and shortcuts · /';
 }
 // Give the dock a clear active state when an app is selected.
 document.querySelectorAll('.lm-dock button').forEach(button=>{
   button.addEventListener('click',()=> {
     document.querySelectorAll('.lm-dock button').forEach(item=>item.removeAttribute('aria-current'));
     button.setAttribute('aria-current','page');
   });
 });
 // Keep the section count in sync with the currently visible items.
 const count=document.getElementById('lmAppCount');
 if(count&&grid){
   const observer=new MutationObserver(()=>{
     const visible=grid.querySelectorAll('.app:not([hidden])').length;
     const links=document.querySelectorAll('#lmShortcuts a:not([hidden])').length;
     count.textContent=(visible+links)+' ITEMS';
   });
   observer.observe(grid,{subtree:true,attributes:true,attributeFilter:['hidden']});
 }
})();
