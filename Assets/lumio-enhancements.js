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
})();