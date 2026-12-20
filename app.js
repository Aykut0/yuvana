const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)]
let tr=false
const t=(en,turkish)=>tr?turkish:en, icons={
globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
menu:'<path d="M4 8h16M4 16h16"/>',x:'<path d="M5 5l14 14M5 19L19 5"/>',
play:'<path d="M6 4.6Q6 2.5 8 3.8l12 7.3q1.7 1 0 2L8 20.4Q6 21.6 6 19.5Z" fill="currentColor" stroke="none"/>',
scan:'<path d="M3 8V5a2 2 0 012-2h3m8 0h3a2 2 0 012 2v3m0 8v3a2 2 0 01-2 2h-3m-8 0H5a2 2 0 01-2-2v-3M2 12h20"/><path d="M8 9V7h8v2m0 6v2H8v-2"/>',
touch:'<path d="M9 10V6a3 3 0 016 0v4m-6 2V7a1.5 1.5 0 013 0v5l2-1 5 2v3l-2 5H9l-5-7q-1-3 2-2l3 2Z"/>',
cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12l9-5m-9 5L3 7m5-3 9 5"/>',
layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M13 3v8h8M3 14h5v7m5-10v4"/>',
truck:'<path d="M5 18H2V5h13v13H9m6-10h4l3 5v5h-2m-5 0h1m-1-5h7"/><circle cx="7" cy="18" r="2.3"/><circle cx="18" cy="18" r="2.3"/>',
home:'<path d="M3 10 12 2l9 8v10H3Z"/><path d="m8 13 3 3 5-6"/>',
rotate:'<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
sofa:'<path d="M5 10V7a3 3 0 013-3h8a3 3 0 013 3v3M6 13h12M5 18v2m14-2v2M6 10a2 2 0 00-4 0v6a2 2 0 002 2h16a2 2 0 002-2v-6a2 2 0 00-4 0v3H6Z"/>'}
const icon=k=>'<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>'
$$('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
$$('[data-tr]').forEach(e=>e.dataset.en=e.textContent)
$$('[data-alt]').forEach(e=>e.dataset.english=e.alt)
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=icon(open?'x':'menu')}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
addEventListener('scroll',()=>$('header').classList.toggle('scrolled',scrollY>10),{passive:true})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
if('IntersectionObserver' in window&&!reduce.matches){
 const reveal=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.remove('waiting');reveal.unobserve(e.target)}},{rootMargin:'100px'})
 $$('.reveal').forEach(e=>{e.classList.add('waiting');reveal.observe(e)})
}

let language=new URLSearchParams(location.search).get('lang')
try{language=language||localStorage.getItem('yuvana.language')}catch{}
function choose(lang,update){
 tr=lang==='tr'
 language=tr?'tr':'en'
 document.documentElement.lang=language
 document.title=t('Yuvana — Your move, mapped out.','Yuvana — Yeni evin, ilk günden hazır.')
 $('#langLabel').textContent=t('TR','EN')
 $('#lang').title=t('Türkçe','English')
 $('#lang').setAttribute('aria-label',$('#lang').title)
 $('#menu').setAttribute('aria-label',t('Menu','Menü'))
 $$('[data-tr]').forEach(el=>el.textContent=t(el.dataset.en,el.dataset.tr))
 $$('[data-alt]').forEach(el=>el.alt=t(el.dataset.english,el.dataset.alt))
 $$('[data-route]').forEach(el=>el.href='./demo/?lang='+language+'#'+el.dataset.route)
 try{localStorage.setItem('yuvana.language',language)}catch{}
 if(update){let u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(null,'',u)}
}
choose(language,false)
$('#lang').onclick=()=>choose(tr?'en':'tr',true)

