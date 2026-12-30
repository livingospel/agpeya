const CM=['توت','بابه','هاتور','كيهك','طوبة','أمشير','برمهات','برمودة','بشنس','بؤونة','أبيب','مسرى','النسيء'];
const jdn=(y,m,d)=>Math.floor(Date.UTC(y,m-1,d)/864e5)+2440588;
const toDate=j=>new Date((j-2440588)*864e5);
const cop=(y,m,d)=>1825030+365*(y-1)+Math.floor(y/4)+30*(m-1)+d-1;
function fromJDN(j){const y=Math.floor((4*(j-1825030)+1463)/1461), n=j-cop(y,1,1);return{y,m:Math.floor(n/30)+1,d:n%30+1}}
function easter(y){const d=(19*(y%19)+15)%30, e=(2*(y%4)+4*(y%7)-d+34)%7, k=d+e+114;
  return jdn(y,Math.floor(k/31),k%31+1)+13} // صالحة من 1900 إلى 2099
const todayJDN=()=>{const t=new Date();return jdn(t.getFullYear(),t.getMonth()+1,t.getDate())};
// عيد الميلاد يوافق 7 يناير: 28 كيهك في السنة التالية للكبيسة، وإلا 29
const nativity=y=>cop(y,4,y%4===0?28:29);
function events(j){
  const c=fromJDN(j), g=toDate(j).getUTCFullYear(), E=easter(g), out=[];
  if(j===nativity(c.y))out.push('عيد الميلاد المجيد');
  [[1,1,'عيد النيروز'],[1,17,'عيد الصليب'],[5,6,'عيد الختان'],[5,11,'عيد الغطاس المجيد'],[5,13,'عرس قانا الجليل'],[6,8,'دخول المسيح الهيكل'],[7,10,'تذكار ظهور الصليب'],[7,29,'عيد البشارة'],[9,24,'دخول المسيح أرض مصر'],[11,5,'عيد الرسل'],[12,13,'عيد التجلي'],[12,16,'إصعاد جسد العذراء']]
    .forEach(([m,d,n])=>{if(c.m===m&&c.d===d)out.push(n)});
  [[-66,'فصح يونان'],[-7,'أحد الشعانين'],[-3,'خميس العهد'],[-2,'الجمعة العظيمة'],[0,'عيد القيامة المجيد'],[7,'أحد توما'],[39,'عيد الصعود'],[49,'عيد العنصرة']]
    .forEach(([o,n])=>{if(j===E+o)out.push(n)});
  return out;
}
function fast(j){
  const c=fromJDN(j), E=easter(toDate(j).getUTCFullYear()), x=j-E, ev=events(j);
  if(x>=-69&&x<=-67)return 'صوم يونان';
  if(x>=-55&&x<0)return x>=-6?'أسبوع الآلام':'الصوم الكبير';
  if(x>=50&&j<jdn(toDate(j).getUTCFullYear(),7,12))return 'صوم الرسل';
  if(c.m===12&&c.d<=15)return 'صوم العذراء';
  if(j<nativity(c.y)&&j>=cop(c.y,3,16))return 'صوم الميلاد';
  if(c.m===5&&c.d===10)return 'برمون الغطاس';
  const wd=toDate(j).getUTCDay();
  if((wd===3||wd===5)&&!(x>=0&&x<50)&&!ev.includes('عيد الميلاد المجيد')&&!ev.includes('عيد الغطاس المجيد'))return wd===3?'صوم الأربعاء':'صوم الجمعة';
  return '';
}
const copText=j=>{const c=fromJDN(j);return `${c.d} ${CM[c.m-1]} ${c.y} ش`};
const greg=(j,o)=>toDate(j).toLocaleDateString('ar-EG-u-ca-gregory',{timeZone:'UTC',...o});
function upcoming(n){const out=[];for(let j=todayJDN()+1;out.length<n&&j<todayJDN()+400;j++)events(j).forEach(e=>out.push([e,j]));return out}
const left=k=>k===1?'غدًا':k===2?'بعد يومين':k<=10?`بعد ${k} أيام`:`بعد ${k} يومًا`;
function calendarCard(){
  const t=todayJDN(), [next]=upcoming(1), b=btn('','hero cal',()=>location.hash='c');
  b.append(el('big',copText(t)),el('span',[events(t).join('، '),fast(t)||'فطار'].filter(Boolean).join(' · ')));
  if(next)b.append(el('span',`${next[0]} ${left(next[1]-t)}`));
  return b;
}
function calendarPage(m,offset=0){
  $('title').textContent='التقويم القبطي';m.textContent='';
  const t=todayJDN(), c=fromJDN(t), i=(c.y*13+c.m-1)+offset, y=Math.floor(i/13), mo=i%13+1;
  const start=cop(y,mo,1), len=mo===13?(y%4===3?6:5):30;
  const head=el('div','','month');
  head.append(btn('السابق','',()=>calendarPage(m,offset-1)),el('strong',`${CM[mo-1]} ${y}`),btn('التالي','',()=>calendarPage(m,offset+1)));
  const grid=el('div','','days'), info=el('div','','panel');
  ['ح','ن','ث','ر','خ','ج','س'].forEach(d=>grid.append(el('b',d)));
  for(let k=0;k<toDate(start).getUTCDay();k++)grid.append(el('i',''));
  const show=j=>{info.textContent='';info.append(el('strong',copText(j)),el('p',greg(j,{weekday:'long',day:'numeric',month:'long',year:'numeric'})),el('p',[...events(j),fast(j)||'فطار'].join('\n')))};
  for(let d=0;d<len;d++){const j=start+d, b=btn('',[fast(j)&&'fast',events(j).length&&'feast',j===t&&'today'].filter(Boolean).join(' '),()=>show(j));
    b.append(el('span',d+1),el('small',greg(j,{day:'numeric',month:'numeric'})));grid.append(b)}
  show(t>=start&&t<start+len?t:start);
  m.append(head,grid,el('p','المظلل: صوم · الإطار: عيد'),info,el('h2','المناسبات القادمة'));
  upcoming(8).forEach(([n,j])=>m.append(el('p',`${n} — ${copText(j)} (${greg(j,{day:'numeric',month:'long'})}) · ${left(j-t)}`)));
}
