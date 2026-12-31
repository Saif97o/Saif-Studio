const paths={
 external:"M13 3h8v8M21 3 10 14M9 5H4v15h15v-5",
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 sticker:'M21 12a9 9 0 1 0-9 9q4 0 9-9ZM12 21v-5q0-4 4-4h5',
 ruler:'M3 4v16M21 4v16M6 12h12m-9-3-3 3 3 3m6-6 3 3-3 3',
 id:'M2 5h20v14H2zM13 10h6m-6 4h4M6 10a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M5 16q2.5-5 5 0',
 bill:'M5 2h14v20l-3-2-4 2-4-2-3 2zM9 7h6m-6 4h6m-6 4h3',
 pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0ZM12 14l-3-3q-2-5 3-3 5-2 3 3z',
 help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9.5 9a2.5 2.5 0 1 1 4 2q-1.5 1-1.5 2M12 16v.2',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3q-7 9 0 18 7-9 0-18',
 moon:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 arrow:'M9 5l7 7-7 7',go:'M3 12h17m-7-7 7 7-7 7',minus:'M5 12h14',plus:'M5 12h14M12 5v14',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',rotate:'M4 10a8 8 0 1 1 2 8M4 4v6h6',x:'M5 5l14 14M19 5 5 19',
 github:'M9 21v-4q-6-1-6-7l1-3V3l4 2q4-1 8 0l4-2v4l1 3q0 6-6 7v4M9 19q-4 1-6-3'
}
const tools=[
 ['PrintLayout Pro','PrintLayout-Pro','grid','توزيع التصاميم','Sheet layout','كرّر التصميم ورقّم النسخ على الورقة','Repeat artwork and number copies'],
 ['StickerSize','sticker-size','sticker','حساب الملصقات','Stickers','قارن التوزيعات وصدّر مسار القص','Compare layouts and export cut lines'],
 ['PrintMargin Pro','PrintMargin-Pro','ruler','مسافة البادئة','Margins','احسب المسافة لتوسيط الطبعة','Center a print on the sheet'],
 ['Warqa','warqa','id','طباعة المستمسكات','ID printing','قصّ ورتّب وجهي المستمسك على A4','Crop and place both sides on A4'],
 ['Invoice Studio','Invoice-Studio','bill','الفواتير','Invoices','احسب الإجمالي واحفظ فاتورة البيع','Calculate totals and save a sales invoice'],
 ['Baynana','Baynana','pin','بطاقات بيننا','City cards','اجمع مدينتين وإهداءً على بطاقة','Connect two cities with a dedication']
]
const el=id=>/** @type {HTMLElement} */(document.getElementById(id))
const icon=(key,cls='')=>`<svg aria-hidden="true" class="icon ${cls}" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`
function pref(key,value=null){
 try{if(value!==null)localStorage.setItem('saifStudio.'+key,String(value));return localStorage.getItem('saifStudio.'+key)}catch{return null}
}
let en=pref('lang')==='en',dark=(pref('theme')??(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark'
let current=Math.max(0,tools.findIndex(t=>t[1]===(location.hash.slice(1).split('/')[0]||pref('tool')))),zoom=100,rotated=false
const tr=(ar,english)=>en?english:ar
const stage=el('stage'),paper=el('paper'),viewer=el('viewer')
function size(){
 const ratio=rotated?297/210:210/297
 const width=Math.min(stage.clientWidth-36,(stage.clientHeight-44)*ratio)*zoom/100
 paper.style.width=width+'px'
 stage.scrollTo((width-stage.clientWidth)/2,(width/ratio-stage.clientHeight)/2)
 el('fit').textContent=zoom+'%'
 el('fit').setAttribute('aria-label',zoom+'% '+tr('ملاءمة الورقة','Fit sheet'))
 el('less').toggleAttribute('disabled',zoom<=50)
 el('more').toggleAttribute('disabled',zoom>=250)
}
function show(){
 const [name,path]=tools[current]
 el('title').textContent=name
 el('spec').textContent=rotated?'A4   ·   297 × 210 mm':'A4   ·   210 × 297 mm'
 el('launch').setAttribute('href','https://saif97o.github.io/'+path+'/'+([0,2].includes(current)?'?lang='+tr('ar','en'):''))
 el('launch').innerHTML='<span>'+tr('فتح الأداة','Open')+' <bdi>'+name+'</bdi></span>'+icon('go','arrow')
 document.querySelectorAll('.tool').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(current===i)))
 paper.innerHTML=artwork(current,rotated)
 size()
}
function render(){
 document.documentElement.lang=tr('ar','en')
 document.documentElement.dir=tr('rtl','ltr')
 document.documentElement.classList.toggle('dark',dark)
 document.title=tr('استوديو الطباعة','Print studio')+' | Saif Studio'
 document.querySelectorAll('[data-ar]').forEach(n=>n.textContent=n.getAttribute(tr('data-ar','data-en')))
 el('lang').querySelector('span').textContent=tr('EN','عربي')
 el('theme').innerHTML=icon(dark?'sun':'moon')
 const labels={guide:tr('دليل الاستخدام','Guide'),theme:dark?tr('الوضع النهاري','Light mode'):tr('الوضع الليلي','Dark mode'),lang:tr('EN · English','عربي · العربية'),rotate:tr('تدوير النموذج','Rotate sample'),expand:viewer.classList.contains('wide')?tr('إغلاق التوسيع','Collapse'):tr('توسيع المعاينة','Expand preview'),less:tr('تصغير','Zoom out'),more:tr('تكبير','Zoom in'),fit:tr('ملاءمة الورقة','Fit sheet'),close:tr('إغلاق','Close')}
 for(const [id,label] of Object.entries(labels)){el(id).title=label;el(id).setAttribute('aria-label',label)}
 el('list').replaceChildren(...tools.map((tool,i)=>{
  const btn=document.createElement('button')
  btn.className='tool'
  btn.innerHTML=icon(tool[2])+'<span>'+tr(tool[3],tool[4])+'<small>'+tr(tool[5],tool[6])+'</small></span>'+icon('arrow','arrow')
  btn.onclick=()=>{current=i;zoom=100;rotated=false;pref('tool',tool[1]);history.replaceState(null,'','#'+tool[1]);show()}
  return btn
 }))
 show()
}
function expand(){
 const wide=viewer.classList.toggle('wide')
 document.querySelectorAll('header,footer,.intro,.tools').forEach(n=>n.toggleAttribute('inert',wide))
 el('expand').innerHTML=icon(wide?'x':'expand')
 render()
 el('expand').focus()
}
document.querySelectorAll('[data-icon]').forEach(n=>n.insertAdjacentHTML('afterbegin',icon(n.getAttribute('data-icon'))))
el('expand').onclick=expand
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewer.classList.contains('wide'))expand()})
el('theme').onclick=()=>{dark=!dark;pref('theme',dark?'dark':'light');render()}
el('lang').onclick=()=>{en=!en;pref('lang',tr('ar','en'));render()}
el('rotate').onclick=()=>{rotated=!rotated;show()}
el('fit').onclick=()=>{zoom=100;size()}
el('less').onclick=()=>{zoom-=25;size()}
el('more').onclick=()=>{zoom+=25;size()}
const guide=document.querySelector('dialog')
el('guide').onclick=()=>guide.showModal()
el('close').onclick=()=>guide.close()
el('title').setAttribute('aria-live','polite')
new ResizeObserver(size).observe(stage)
render()

// Keep visited tools mounted so switching projects does not reset an unfinished form.
const workspace=el('workspace'),launch=el('launch'),loading=el('loading')
const sessions=new Map()
let timer
function inSession(active){
 workspace.hidden=!active
 document.querySelectorAll('body > header,main,footer').forEach(n=>n.toggleAttribute('inert',active))
 if(!active){
  clearTimeout(timer)
  loading.textContent=''
  launch.focus()
  return
 }
 const [name,path]=tools[current]
 const url=launch.getAttribute('href')
 el('direct').setAttribute('href',url)
 el('active').textContent=name
 let frame=sessions.get(path)
 if(!frame){
  frame=document.createElement('iframe')
  frame.title=name
  frame.src=url
  frame.allow='clipboard-write'
  frame.onload=()=>{
   frame.dataset.loaded='true'
   if(!frame.hidden){
    clearTimeout(timer)
    loading.textContent=''
    try{
     if(frame.contentDocument&&!frame.contentDocument?.body?.children.length)loading.textContent=tr('تعذّر عرض الأداة هنا. جرّب فتحها بشكل مستقل.','Unable to display this tool. Try opening separately.')
    }catch{/* A cross-origin tool manages its own loading state. */}
   }
  }
  sessions.set(path,frame)
  workspace.append(frame)
 }
 sessions.forEach(f=>f.hidden=f!==frame)
 loading.textContent=frame.dataset.loaded?'':tr('جارٍ تحميل الأداة…','Loading tool…')
 if(!frame.dataset.loaded)timer=setTimeout(()=>loading.textContent=tr('استغرق التحميل وقتاً أطول. تحقّق من الاتصال أو افتح الأداة بشكل مستقل.','Still waiting. Check your connection or open separately.'),15000)
 el('back').focus()
}
launch.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 history.pushState({session:true},'','#'+tools[current][1]+'/work')
 inSession(true)
}
el('back').onclick=()=>history.back()
window.addEventListener('popstate',()=>inSession(Boolean(history.state?.session)))
if(history.state?.session)inSession(true)
