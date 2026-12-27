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
}
addEventListener('hashchange',render); render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
