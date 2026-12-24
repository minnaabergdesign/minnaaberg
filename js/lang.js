// Finnish and English live side by side in the page; this picks one and remembers it.
{const root=document.documentElement;let L=null;try{L=localStorage.getItem('mina-lang')}catch(e){}
window.setLang=l=>{root.lang=root.dataset.lang=l;document.querySelectorAll('img[data-fi]').forEach(m=>m.alt=m.dataset[l]);try{localStorage.setItem('mina-lang',l)}catch(e){}dispatchEvent(new Event('lang'))};
setLang(L==='en'||L==='fi'?L:/^fi/i.test(navigator.language)?'fi':'en');
document.getElementById('lang').addEventListener('click',()=>setLang(root.lang==='fi'?'en':'fi'))}
