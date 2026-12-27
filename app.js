const $=id=>document.getElementById(id), root=document.documentElement;
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}, load=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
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
  if(i===''||!hour){$('title').textContent='الأجبية';
    HOURS.forEach((x,n)=>{const b=el('button','صلاة '+x.name,'hour'+(n===current()?' now':''));b.onclick=()=>location.hash=n;m.append(b)});return}
  $('title').textContent='صلاة '+hour.name;
  const toc=el('select','');toc.append(el('option','الفهرس…'));m.append(toc);
  hour.blocks.forEach(([type,text],n)=>{
    const e=el(type==='h'?'h2':'p',type==='b'?'':text);
    if(type==='b')e.append(el('strong',text));
    if(type==='h'){e.id='s'+n;const o=el('option',text);o.value=e.id;toc.append(o)}
    m.append(e)});
  toc.onchange=()=>{$(toc.value)?.scrollIntoView();toc.selectedIndex=0};
}
addEventListener('hashchange',render); render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
