(()=>{'use strict';
const toggle=document.querySelector('.bim-toggle'),nav=document.querySelector('.bim-nav');
function setOpen(open){if(!toggle||!nav)return;toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open)}
if(toggle&&nav){
 toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus()}});
 document.addEventListener('click',e=>{if(!e.target.closest('.bim-header'))setOpen(false)});
 window.matchMedia('(min-width:1161px)').addEventListener?.('change',()=>setOpen(false));
}
// Preserve old homepage bookmarks after moving sections to dedicated pages.
if(document.querySelector('.home-screen')){
 const map={'#services':'/services/','#intelligence':'/reports/','#agencies':'/services/white-label-social-listening.html','#clients':'/about.html','#testimonials':'/reviews.html','#pricing':'/pricing.html','#faq':'/faq.html','#contact':'/contact.html'};
 const destination=map[location.hash];if(destination)location.replace(destination);
}
// Pricing/service links can preselect the inquiry type on the dedicated contact page.
const select=document.getElementById('service');
if(select){const requested=new URLSearchParams(location.search).get('service');if(requested&&Array.from(select.options).some(option=>option.value===requested))select.value=requested}
})();
