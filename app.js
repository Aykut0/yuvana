const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)]
let tr=new URLSearchParams(location.search).get('lang')==='tr'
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
const items=[
 ['Three-seat sofa','Üçlü kanepe','218 × 94 × 82',31,49],
 ['Coffee table','Sehpa','120 × 65 × 38',52,66],
 ['Armchair','Berjer','75 × 80 × 94',79,70],
 ['Bookcase','Kitaplık','145 × 34 × 78',70,42]]
const nameOf=i=>items[i][+tr]
let selected=0,layout=0,sample=0,stage=0,delivered=new Set(),view
function pins(){
 const layer=$('#pins');layer.innerHTML=''
 items.forEach((item,i)=>{
 const btn=document.createElement('button');btn.className='pin';btn.style.left=item[3]+'%';btn.style.top=item[4]+'%';btn.innerHTML='<i></i>';btn.setAttribute('aria-label',nameOf(i)+' '+item[2]+' cm')
 btn.onclick=()=>select(i);btn.onpointerenter=e=>{if(e.pointerType==='mouse')select(i)};btn.onfocus=()=>select(i);layer.append(btn)
 });select(selected)
}
function select(i){
 selected=i
 $$('.pin').forEach((b,k)=>{b.classList.toggle('active',i===k);b.setAttribute('aria-pressed',k===i);b.querySelector('.note')?.remove()})
 $$('.pin')[i].insertAdjacentHTML('beforeend','<span class="note">'+icon(i===0||i===2?'sofa':'cube')+'<b>'+nameOf(i)+'</b><small>'+items[i][2]+' cm</small></span>')
}
function check(){
 let n=+$('#door').value,d=n-75
 $('#cm').textContent=n+' cm';$('#warning').classList.toggle('ok',d>5)
 $('#warning').textContent=d<0?t('Chair is '+(-d)+' cm wider. Check another route.','Berjer '+(-d)+' cm daha geniş. Başka bir geçişi kontrol et.'):d<=5?t('Only '+d+' cm to spare. Verify by hand.','Sadece '+d+' cm pay var. Elle kontrol et.'):t(d+' cm wider than the chair. Check the full route.',d+' cm pay var. Tüm geçişi kontrol et.')
}
$('#door').oninput=check
const place=[
 [[191,65,0],[191,178,0],[350,200,90],[76,250,0]],
 [[62,149,-90],[176,155,90],[347,73,0],[330,251,0]]
]
const locs=[
 [['Back wall','Arka duvar'],['Middle of rug','Halının ortası'],['Right window','Sağ pencere'],['Near entrance','Giriş yanı']],
 [['Left wall','Sol duvar'],['In front of sofa','Kanepe önü'],['Window corner','Pencere köşesi'],['Right of entry','Girişin sağı']]
]
const order=()=>layout?[2,0,1,3]:[0,2,1,3]
const rect=(x,y,w,h,c,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>'
const piece=[
rect(-101,-43,202,86,'#606442',14)+rect(-88,-23,57,61,'#969a72',9)+rect(-29,-23,57,61,'#969a72',9)+rect(30,-23,57,61,'#969a72',9)+rect(-93,-38,186,17,'#828760',8)+rect(-77,-26,30,30,'#fff6d8',8)+rect(48,-25,26,26,'#d7804d',6),
rect(-55,-30,110,60,'#895637',29)+'<circle r="14" cx="16" fill="#ebd6b8"/>'+rect(-32,-15,23,30,'#f9edcf',1),
rect(-35,-37,70,74,'#b64f20',18)+rect(-26,-19,52,54,'#dd763c',11)+rect(-27,-31,54,17,'#d5692c',8),
rect(-66,-16,132,32,'#975f39',3)+rect(-41,-10,25,20,'#e4c289',2)+'<circle cx="40" r="12" fill="#617354"/>']
function roomSvg(){
 let floor=rect(5,5,404,284,'#d9b693',4)+rect(10,10,394,274,'#f4dabb',2)
 for(let i=1;i<20;i++)floor+=rect(10+i*20,10,1,274,'#e7c9a9',0)
 return '<svg class="plan" viewBox="0 0 414 300" role="img" aria-label="'+t('Top view of the selected layout','Seçilen düzenin üst görünümü')+'">'+floor+rect(94,88,225,158,'#fbf3e2',3)+rect(401,49,10,195,'#bbd5d5',1)+'<path d="M176 288v-67a67 67 0 0167 67" fill="none" stroke="#826748" stroke-dasharray="4 3"/>'+rect(175,282,70,12,'#eeeae2',0)+piece.map((s,i)=>'<g class="piece" data-piece="'+i+'">'+s+'</g>').join('')+'</svg>'
}
function placeItems(){
 $$('[data-piece]').forEach(g=>{let [x,y,a]=place[layout][+g.dataset.piece];g.style.transform='translate('+x+'px,'+y+'px) rotate('+a+'deg)'})
 $$('[data-layout]').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.layout===layout);b.onclick=()=>{if(layout!==+b.dataset.layout){layout=+b.dataset.layout;delivered.clear()}placeItems()}})
}
$('#roomPlan').innerHTML=roomSvg()
const tests=[
 ['Armchair','Berjer',[69.4,76.7,93.1],[75,80,94],'The scan underestimated width by 5.6 cm. That changes the doorway decision.','Tarama eni 5,6 cm eksik tahmin etti. Bu fark geçiş kararını değiştiriyor.'],
 ['Table','Masa',[103,67.2,80],[103,72,80],'Width and height matched. The depth estimate was 4.8 cm short.','En ve yükseklik eşleşti. Derinlik tahmini 4,8 cm eksikti.'],
 ['Bed','Yatak',[121.7,212.7,82.1],[125,210,84],'The estimated length was 2.7 cm longer than the measured bed.','Tahmini boy, ölçülen yataktan 2,7 cm daha uzun.']]
function showSample(i){
 sample=i;let data=tests[i],val=n=>n.toLocaleString(tr?'tr-TR':'en-US')+' cm'
 $$('#samples button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('#results').innerHTML='<table><thead><tr><th>'+t('Dimension','Boyut')+'</th><th>'+t('Scan','Tarama')+'</th><th>'+t('Measured','Gerçek')+'</th></tr></thead><tbody>'+[t('Width','En'),t('Depth','Derinlik'),t('Height','Yükseklik')].map((n,j)=>'<tr><td>'+n+'</td><td>'+val(data[2][j])+'</td><td>'+val(data[3][j])+'</td></tr>').join('')+'</tbody></table><p>'+data[4+Number(tr)]+'</p>'
 if(view)view.change(i)
}
function renderLang(){
 document.documentElement.lang=tr?'tr':'en';$('#langLabel').textContent=t('TR','EN');$('#lang').title=t('Türkçe','English');$('#lang').setAttribute('aria-label',$('#lang').title)
 $$('[data-tr]').forEach(e=>e.textContent=t(e.dataset.en,e.dataset.tr))
 $$('[data-alt]').forEach(e=>e.alt=t(e.dataset.english,e.dataset.alt))
 $('#samples').innerHTML=tests.map((d,i)=>'<button type="button" data-sample="'+i+'">'+d[+tr]+'</button>').join('')
 $$('#samples button').forEach((b,i)=>b.onclick=()=>showSample(i))
 const frame=$('#truck'),url='demo/?view=truck&lang='+(tr?'tr':'en');if(frame.getAttribute('src')!==url)frame.src=url;document.title=t('Yuvana — Your move, mapped out.','Yuvana — Yeni evin, ilk günden hazır.')
 pins();check();placeItems();showSample(sample)
}
$('#lang').onclick=()=>{tr=!tr;renderLang();const u=new URL(location.href);u.searchParams.set('lang',tr?'tr':'en');history.replaceState(null,'',u)}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('yaltuntop20@ku.edu.tr');$('#copied').textContent=t('Email copied','E-posta kopyalandı')}catch{$('#copied').textContent=t('Select the email address to copy it.','Kopyalamak için e-posta adresini seç.');const r=document.createRange();r.selectNodeContents($('#copy'));getSelection().removeAllRanges();getSelection().addRange(r)}setTimeout(()=>$('#copied').textContent='',3500)}
const demo=$('#demo')
function walkthrough(k){
 stage=k;let labels=[t('Inventory','Envanter'),t('Layout','Yerleşim'),t('Crew','Ekip')],dest=['ana-sayfa','yerlesim','n-yukleme'][k],out=''
 const buttons='<div class="demoSteps"><div class="switch">'+labels.map((l,j)=>'<button aria-pressed="'+(k===j)+'" data-go="'+j+'">'+l+'</button>').join('')+'</div></div>'
 const screen=k===0?'<img src="scan.webp" alt="">':k===1?'<div class="preview">'+roomSvg()+'</div>':'<img src="move.webp" alt="">'
 const head=(a,b)=>'<h3 id="demoTitle">'+a+'</h3><p class="fine">'+b+'</p>'
 if(!k)out=head(t('One living room','Bir salon'),t('Four sample items from a simulated scan. Edit the chair width to check the 72 cm doorway.','Örnek taramadan dört eşya. 72 cm kapı için berjerin enini değiştir.'))+items.map((a,i)=>'<div class="row"><span>'+nameOf(i)+'</span>'+(i===2?'<label><input style="width:65px;height:32px;padding:2px 4px;border-radius:6px;border:1px solid #ccd4d0" id="width" type="number" min="1" max="300" step=".1" value="'+chairWidth+'" aria-label="'+t('Armchair width','Berjer eni')+'"> × 80 × 94 cm</label>':'<span>'+a[2]+' cm</span>')+'</div>').join('')+'<div class="fine" id="fit" role="status"></div>'
 if(k===1)out=head(t('Choose a layout','Düzeni seç'),t('Switch layouts to update the crew instructions. A new layout resets the placement checklist.','Düzeni değiştirince ekip talimatları güncellenir ve teslim listesi sıfırlanır.'))+'<div class="switch">'+$('#roomTabs').innerHTML+'</div><div class="fine">'+t('Living room · 4.3 × 3 m','Salon · 4,3 × 3 m')+'</div>'
 if(k===2)out=head(t('Place each piece','Eşyaları yerleştir'),t('Unload in this order. Load in reverse. Confirm the route and secure the load with your crew.','Bu sırayla indir, ters sırayla yükle. Geçişi ve yük güvenliğini ekiple doğrula.'))+'<div class="fine">'+t('Door','Kapı')+' 72 cm · '+t('Chair','Berjer')+' '+chairWidth+' cm · '+t('Check access','Geçişi doğrula')+'</div>'+order().map((n,i)=>'<label class="row"><span>'+(i+1)+'. '+nameOf(n)+'<small>'+locs[layout][n][+tr]+'</small></span><input type="checkbox" data-piece-id="'+n+'" '+(delivered.has(n)?'checked':'')+'></label>').join('')+'<div class="progress"><div></div></div><div id="done" role="status"></div>'
 $('#demoBody').innerHTML=buttons+'<div class="sample"><div>'+screen+'</div><div>'+out+'</div></div><div class="bottom"><a href="demo/#'+dest+'">'+t('Open full app · Turkish','Tam uygulamayı aç')+'</a><button class="btn dark" id="next">'+[t('Choose layout','Yerleşimi seç'),t('Approve for crew','Ekibe onayla'),t('Restart','Yeniden başlat')][k]+'</button></div>'
 $$('#demoBody [data-go]').forEach(b=>b.onclick=()=>walkthrough(+b.dataset.go))
 if(!k){
 const width=$('#width')
 width.oninput=()=>{
 $('#next').disabled=!width.value||!width.checkValidity()
 if($('#next').disabled){$('#fit').textContent=t('Enter 1–300 cm.','1–300 cm arasında bir değer gir.');return}
 if(chairWidth!==+width.value)delivered.clear()
 chairWidth=+width.value
 $('#fit').textContent=chairWidth>=72?t('Check required. No clearance straight through.','Kontrol gerekli. Düz geçişte pay yok.'):t('Verify by hand. Allow for wrapping and turns.','Elle doğrula. Ambalaj ve dönüş payını hesaba kat.')
 };width.oninput()
 }
 if(k===2){
 const status=()=>{$('.progress div').style.width=delivered.size*25+'%';$('#done').textContent=delivered.size===4?t('All four items placed.','Dört eşya da yerleştirildi.'):delivered.size+' / 4 '+t('items placed','eşya yerinde')}
 $$('[data-piece-id]').forEach(b=>b.onchange=()=>{delivered[b.checked?'add':'delete'](+b.dataset.pieceId);status()});status()
 }
 $('#next').onclick=()=>{if(k===2){delivered.clear();layout=0;chairWidth=75}walkthrough((k+1)%3)}
 placeItems();demo.scrollTop=0
 if(demo.open)$('#close').focus({preventScroll:true})
}
let chairWidth=75
$$('[data-demo]').forEach(b=>b.onclick=()=>{walkthrough(+b.dataset.demo);demo.showModal()})
$('#close').onclick=()=>demo.close()
demo.onclick=e=>{if(e.target===demo){const r=demo.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)demo.close()}}
renderLang()
function noGpu(){
 $('#wire').hidden=true;$('#resetView').hidden=true;$('.viewbar').style.display='none'
 $('#rotate').textContent=t('3D preview unavailable on this device','3B önizleme bu cihazda kullanılamıyor')
 view={change(i){$('#viewport').innerHTML='<img alt="" style="width:100%;height:100%;object-fit:contain" src="'+['chair','table','bed'][i]+'.webp">'}};view.change(sample)
}
async function loadViewer(){
 try{let mod=await import('./viewer.js');view=mod.boot($('#viewport'),noGpu);view.change(sample)}catch{noGpu()}
}
if('IntersectionObserver' in window){let observer=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){observer.disconnect();loadViewer()}},{rootMargin:'600px'});observer.observe($('#technology'))}else loadViewer()

