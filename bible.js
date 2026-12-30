const BOOKS=[["سِفْرُ التَّكْوِينِ", 50], ["سفر اَلْخُرُوجُ", 40], ["سفر اَلاَّوِيِّينَ", 27], ["سفر اَلْعَدَد", 36], ["سفر اَلتَّثْنِيَة", 34], ["سفر يَشُوع", 24], ["سفر اَلْقُضَاة", 21], ["سفر رَاعُوث", 4], ["سفر صَمُوئِيلَ الأَوَّلُ", 31], ["سفر صَمُوئِيلَ الثَّانِي", 24], ["سفر اَلْمُلُوكِ الأَوَّلُ", 22], ["سفر اَلْمُلُوكِ الثَّانِي", 25], ["سفر أَخْبَارِ الأَيَّامِ الأَوَّلُ", 29], ["سفر أَخْبَارِ الأَيَّامِ الثَّانِي", 36], ["سفر عزرا", 10], ["سفر نَحَمْيَا", 13], ["سفر طوبيا", 14], ["سفر يهوديت", 16], ["سفر أَسْتِير", 10], ["سفر أستير", 7], ["سفر أَيُّوبَ", 42], ["سفر اَلْمَزَامِيرُ", 150], ["سفر أَمْثَالٌ", 31], ["سفر اَلْجَامِعَةِ", 12], ["سفر نَشِيدُ الأَنْشَادِ", 8], ["سفر الحكمة", 19], ["سفر يشوع بن سيراخ", 51], ["سفر إِشَعْيَاءَ", 66], ["سفر إِرْمِيَا", 52], ["سفر مَرَاثِي إِرْمِيَا", 5], ["سفر باروخ", 7], ["سفر حِزْقِيَال", 48], ["سفر دَانِيآل", 12], ["تتمة سفر دانيال", 3], ["سفر هُوشَع", 14], ["سفر يُوئِيل", 3], ["سفر عَامُوس", 9], ["سفر عُوبَدْيَا", 1], ["سفر يُونَان", 4], ["سفر مِيخَا", 7], ["سفر نَاحُوم", 3], ["سفر حَبَقُّوق", 3], ["سفر صَفَنْيَا", 3], ["سفر حَجَّي", 2], ["سفر زَكَريَّا", 14], ["سفر مَلاَخِي", 4], ["سفر مكابيين الأول", 16], ["سفر المكابيين الثاني", 15], ["إنجيل مَتَّى", 28], ["أنجيل مَرْقُسَ", 16], ["انجيل لُوقَا", 24], ["إِنْجِيلُ يُوحَنَّا", 21], ["سفر أَعْمَالُ الرُّسُلِ", 28], ["رِسَالَةُ بُولُسَ الرَّسُولِ إِلَى أَهْلِ رُومِيَةَ", 16], ["رِسَالَةُ بُولُسَ الرَّسُولِ الأُولَى إِلَى أَهْلِ كُورِنْثُوسَ", 16], ["رِسَالَةُ بُولُسَ الرَّسُولِ الثَّانِيةُ إِلَى أَهْلِ كُورِنْثُوسَ", 13], ["رِسَالَةُ بُولُسَ الرَّسُولِ إِلَى أَهْلِ غَلاَطِيَّةَ", 6], ["رِسَالَةُ بُولُسَ الرَّسُولِ إِلَى أَهْلِ أَفَسُسَ", 6], ["رساله بُولُسَ الرَّسُولِ إِلَى أَهْلِ فِيلِبِّي", 4], ["رِسَالَةُ بُولُسَ الرَّسُولِ إِلَى أَهْلِ كُولُوسِّي", 4], ["رِسَالَةُ بُولُسَ الرَّسُولِ الأُولَى إِلَى أَهْلِ تَسَالُونِيكِي", 5], ["رِسَالَةُ بُولُسَ الرَّسُولِ الثَّانِيةُ إِلَى أَهْلِ تَسَالُونِيكِي", 3], ["رِسَالَةُ بُولُسَ الرَّسُولِ الأُولَى إِلَى تِيمُوثَاوُسَ", 6], ["رِسَالَةُ بُولُسَ الرَّسُولِ الثَّانِيةُ إِلَى تِيمُوثَاوُسَ", 4], ["رِسَالَةُ بُولُسَ الرَّسُولِ إِلَى تِيطُسَ", 3], ["رِسَالَةُ بُولُسَ الرَّسُولِ إِلَى فِلِيمُونَ", 1], ["اَلرِّسَالَةُ إِلَى الْعِبْرَانِيِّينَ", 13], ["رِسَالَةُ يَعْقُوبَ", 5], ["رِسَالَةُ بُطْرُسَ الرَّسُولِ الأُولَى", 5], ["رِسَالَةُ بُطْرُسَ الرَّسُولِ الثَّانِيَةُ", 3], ["رِسَالَةُ يُوحَنَّا الرَّسُولِ الأُولَى", 5], ["رِسَالَةُ يُوحَنَّا الرَّسُولِ الثَّانِيَةُ", 1], ["رِسَالَةُ يُوحَنَّا الرَّسُولِ الثَّالِثَةُ", 1], ["رسالة يَهُوذَا", 1], ["رُؤْيَا يُوحَنَّا اللاَّهُوتِيِّ", 22]],NT=48;
const REFS=[['تفسير الكتاب المقدس','pub_Bible-Interpretations/Tafseer-Al-Keta-Al-Mokadas-index.html'],['قاموس الكتاب المقدس','Full-Free-Coptic-Books/FreeCopticBooks-002-Holy-Arabic-Bible-Dictionary/Kamous-Al-Engeel-index.htm'],['أسئلة عن الكتاب المقدس','FAQ-Questions-VS-Answers/St-Takla.org_FAQ_01-Questions-Related-to-The-Holy-Bible__Al-Ketab-Al-Mokaddas-index_.html'],['مقدمات الأسفار القانونية الثانية','pub_Deuterocanon/Deuterocanon-Apocrypha_El-Asfar_El-Kanoneya_El-Tanya__0-index_.html'],['صور الكتاب المقدس','Gallery/03-Free-Coptic-Bible-Cliparts/Gallery-Bible-01_.html']];
const getJSON=u=>fetch(u).then(r=>r.ok?r.json():null).catch(()=>null);
const store=k=>{try{return JSON.parse(load(k))||{}}catch(e){return{}}};
function btn(text,cls,fn){const b=el('button',text,cls);b.onclick=fn;return b}
function link([name,path]){const a=el('a',name+' ↗','ref');a.href='https://st-takla.org/'+path;a.target='_blank';a.rel='noopener';return a}
async function bible(m,route){
  const [,b,c]=route.split('/'), go=h=>()=>location.hash=h, book=BOOKS[b];
  $('title').textContent=book?book[0]+(c?' '+(+c+1):''):'الكتاب المقدس';
  if(!book){
    readingBox(m);
    let shelf;BOOKS.forEach((x,n)=>{
      const g=GROUPS.findIndex(q=>q[0]===n);
      if(g>=0){if(n===0||n===NT)m.append(el('h2',n?'العهد الجديد':'العهد القديم'));
        m.append(el('strong',GROUPS[g][1]));shelf=el('div','','shelf');m.append(shelf)}
      const k=Object.keys(readLog()).filter(y=>y.startsWith(n+'/')).length;
      const t=btn('','spine',go('b/'+n));t.append(el('span',x[0].replace(/[\u064B-\u065F\u0670]/g,'').replace(/^(سفر|رسالة|رساله|[إأا]نجيل|ال[رٱا]سالة)\s+/,'').replace(/(بولس )?الرسول |بولس |[إا]لى أهل |[إا]لى | اللاهوتي/g,'')));
      t.style.height=150+Math.min(x[1],60)+'px';
      t.style.setProperty('--h',[355,25,42,145,190,215,265,320,5,280][GROUPS.filter(q=>q[0]<=n).length-1]);
      t.style.setProperty('--f',k/x[1]*100+'%');t.title=x[0];shelf.append(t)});
    m.append(el('h2','مراجع (موقع الأنبا تكلا)'),...REFS.map(link));
    return;
  }
  if(c===undefined){const g=el('div','','chapters');const n0=Object.keys(readLog()).filter(y=>y.startsWith(b+'/')).length;const ring=el('div',`${n0}/${book[1]}`,'ring');ring.style.setProperty('--p',n0/book[1]*360+'deg');for(let n=0;n<book[1];n++)g.append(btn(n+1,'card'+(readLog()[`${b}/${n}`]?' done':''),go(`b/${b}/${n}`)));m.append(btn('كل الأسفار','finish',go('b')),ring,g);return}
  const [data,tafseer]=await Promise.all([getJSON(`bible/${b}.json`),getJSON(`tafseer/${b}.json`)]);
  if(location.hash.slice(1)!==route)return;
  if(!data){m.append(el('p','تعذر تحميل السفر، تأكد من الاتصال بالإنترنت.'));return}
  save('last',route);m.textContent='';
  data[c].forEach(([v,text])=>{
    const id=`${b}:${+c+1}:${v}`, p=el('p',(v?v+'  ':'')+text,'verse '+(store('marks')[id]||''));
    p.onclick=()=>{
      const open=p.nextSibling&&p.nextSibling.className==='panel';
      m.querySelector('.panel')?.remove();if(open)return;
      const box=el('div','','panel'), t=tafseer&&tafseer[`${+c+1}:${v}`];
      box.append(el('strong','التفسير'),el('p',t||'لم يُضف تفسير لهذه الآية داخل التطبيق بعد.'),link(REFS[0]));
      ['y','g',''].forEach(k=>box.append(btn(k==='y'?'تظليل أصفر':k?'تظليل أخضر':'إزالة التظليل','',()=>{const x=store('marks');x[id]=k;save('marks',JSON.stringify(x));p.className='verse '+k})));
      const copy=btn('نسخ الآية','',()=>navigator.clipboard?.writeText(`${text} (${book[0]} ${+c+1}:${v})`).then(()=>copy.textContent='✓ تم النسخ'));
      const note=el('textarea','');note.placeholder='تأملاتي على الآية…';note.value=store('notes')[id]||'';
      note.oninput=()=>{const x=store('notes');x[id]=note.value;save('notes',JSON.stringify(x))};
      box.append(copy,btn('شارك في المجتمع','',()=>{draft.verse=`${text} (${book[0]} ${+c+1}${v?':'+v:''})`.slice(0,3000);location.hash='s'}),note);p.after(box);
    };
    m.append(p)});
  const key=`${b}/${c}`, mark=btn('','finish',()=>{const x=readLog();x[key]?delete x[key]:x[key]=dayKey(new Date());save('read',JSON.stringify(x));paint()});
  const paint=()=>mark.textContent=readLog()[key]?'✓ تمت قراءته':'قرأت هذا الأصحاح';
  paint();m.append(mark);
  const nav=el('div','','grid');
  if(+c>0)nav.append(btn('الأصحاح السابق','card',go(`b/${b}/${+c-1}`)));
  nav.append(btn('كل الأصحاحات','card',go('b/'+b)));
  if(+c<book[1]-1)nav.append(btn('الأصحاح التالي','card',go(`b/${b}/${+c+1}`)));
  m.append(nav);
}
const readLog=()=>store('read');
const dayKey=d=>d.toDateString();
function readingBox(m){
  const log=readLog(), keys=Object.keys(log), total=BOOKS.reduce((n,x)=>n+x[1],0);
  const days=new Set(Object.values(log)), d=new Date();
  if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);
  let streak=0;while(days.has(dayKey(d))){streak++;d.setDate(d.getDate()-1)}
  const today=Object.values(log).filter(x=>x===dayKey(new Date())).length;
  const box=el('div','','panel'), bar=el('progress','');bar.max=total;bar.value=keys.length;
  box.append(el('strong','متابعة قراءاتي'),el('p',`قرأت النهارده: ${today} أصحاح\nأيام متتالية: ${streak}\nالإجمالي: ${keys.length} من ${total} (${(keys.length/total*100).toFixed(1)}%)`),bar);
  const last=load('last');if(last)box.append(btn('متابعة من آخر مكان','finish',()=>location.hash=last));
  m.append(box);
}
const GROUPS=[[0, "التوراة"], [5, "الأسفار التاريخية"], [20, "الشعر والحكمة"], [27, "الأنبياء"], [46, "المكابيين"], [48, "الأناجيل"], [52, "أعمال الرسل"], [53, "رسائل بولس"], [67, "الرسائل الجامعة"], [74, "الرؤيا"]];
