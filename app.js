const $=id=>document.getElementById(id), root=document.documentElement;
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}window.onSave?.(k)}, load=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
let size=+load('size')||21;
const setSize=n=>{size=Math.min(36,Math.max(16,n));root.style.setProperty('--fs',size+'px');save('size',size)};
setSize(size); root.classList.toggle('dark',load('dark')==='1');
$('plus').onclick=()=>setSize(size+2); $('minus').onclick=()=>setSize(size-2);
$('theme').onclick=()=>save('dark',root.classList.toggle('dark')?'1':'0');
$('home').onclick=()=>location.hash='';
function el(tag,text,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e}
function current(){const h=new Date().getHours();let best=HOURS.findIndex(x=>x.hour===0);
  HOURS.forEach((x,i)=>{if(x.hour!==null&&h>=x.hour&&x.hour>=(HOURS[best].hour))best=i});return best}
function render(){
  const m=$('main'), i=location.hash.slice(1), hour=HOURS[i];
  m.textContent=''; window.scrollTo(0,0);
  if(i==='c'){if(window.calendarPage)calendarPage(m);return}
  if(i==='s'){
    if(window.social)social(m);
    else m.append(el('p','ملف social.js مش متحمّل. تأكد إنك رفعت social.js و firebase-config.js و index.html الجديد في الصفحة الرئيسية للمستودع.'));
    return}
  if(i==='b'||i.startsWith('b/')){bible(m,i);return}
  if(i===''||!hour){home(m);return}
  $('title').textContent='صلاة '+hour.name;
  let box=null;
  hour.blocks.forEach(([type,text],n)=>{
    if(type==='h'){
      box=null;
      if(n===0)return;
      const next=hour.blocks[n+1];
      if(!next||next[0]==='h'){m.append(el('h2',text));return}
      const d=el('details',''), s=el('summary','');
      s.append(el('span',text),el('span','✚','cross'));
      box=el('div','');d.append(s,box);m.append(d);return;
    }
    const e=el('p',type==='b'?'':text);
    if(type==='b')e.append(el('strong',text));
    (box||m).append(e)});
  const f=el('button','','finish'), paint=()=>f.textContent=done().includes(+i)?'✓ صليتها النهارده':'أتممت الصلاة';
  f.onclick=()=>{const d=done(), k=d.indexOf(+i);k<0?d.push(+i):d.splice(k,1);save('done',JSON.stringify({day:new Date().toDateString(),d}));paint()};
  paint();m.append(f);
}
const INFO=['6 صباحًا','9 صباحًا','12 ظهرًا','3 عصرًا','5 مساءً','6 مساءً','ستار الظلمة','منتصف الليل'];
function done(){try{const x=JSON.parse(load('done'));return x.day===new Date().toDateString()?x.d:[]}catch(e){return[]}}
function home(m){
  $('title').textContent='قبطي';
  const c=current(), d=done(), h=new Date().getHours();
  const nick=load('nick');
  m.append(el('p',(h>=4&&h<12?'صباح الخير':'مساء الخير')+(nick?' يا '+nick:'')+' ✝'));
  const bible_=el('div',''), agpeya=el('div','');
  const section=(key,title,box)=>{const b=btn('','hero toggle',()=>{box.hidden=!box.hidden;save(key,box.hidden?'0':'1');paint()});
    const paint=()=>{b.textContent=title+(box.hidden?'  ✚':'  ✕');b.setAttribute('aria-expanded',!box.hidden)};
    box.hidden=load(key)!=='1';paint();m.append(b,box)};
  if(window.calendarCard)m.append(calendarCard());
  section('openBible','الكتاب المقدس',bible_);
  bible(bible_,'b');$('title').textContent='قبطي';
  section('openAgpeya','الأجبية',agpeya);
  const dial=el('div','','dial'), mid=el('button','','mid');let sel=c;
  dial.style.setProperty('--p',d.length/HOURS.length*360+'deg');
  const nodes=HOURS.map((x,n)=>{const b=el('button',x.name,'node'+(d.includes(n)?' done':''));
    const t=n/HOURS.length*2*Math.PI;
    b.style.left=50+39*Math.sin(t)+'%';b.style.top=50-39*Math.cos(t)+'%';
    b.onclick=()=>{sel===n?location.hash=n:pick(n)};dial.append(b);return b});
  function pick(n){sel=n;nodes.forEach((b,k)=>b.classList.toggle('sel',k===n));
    mid.textContent='';mid.append(el('span','✝'),el('strong',HOURS[n].name),el('small',INFO[n]),el('small',d.includes(n)?'✓ تمت':'ادخل للصلاة'))}
  mid.onclick=()=>location.hash=sel;dial.append(mid);pick(c);
  agpeya.append(el('p',`صلوات النهارده: ${d.length} من ${HOURS.length}`),dial);
  m.append(btn('المجتمع','hero',()=>location.hash='s'));
}
addEventListener('hashchange',render); render();
document.body.classList.toggle('plain',load('plain')==='1');
$('bg').onclick=()=>save('plain',document.body.classList.toggle('plain')?'1':'0');
let d0=0,s0=0;
const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
addEventListener('touchstart',e=>{if(e.touches.length===2){d0=dist(e.touches);s0=size}},{passive:true});
addEventListener('touchmove',e=>{if(e.touches.length===2&&d0){e.preventDefault();setSize(Math.round(s0*dist(e.touches)/d0))}},{passive:false});
addEventListener('touchend',e=>{if(e.touches.length<2)d0=0});
addEventListener('gesturestart',e=>e.preventDefault());
if('serviceWorker' in navigator){
  const had=navigator.serviceWorker.controller;
  if(had)navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
}
