let fbError='', FB=null, me=null, profile=null, synced=false, timer, stopFeed, draft={text:'',verse:''};
const SYNC=['read','marks','notes'];
const localData=()=>Object.fromEntries(SYNC.map(k=>[k,store(k)]));
window.onSave=k=>{if(!synced||!SYNC.includes(k))return;clearTimeout(timer);timer=setTimeout(push,1500)};
function push(){return FB.setDoc(FB.doc(FB.db,'users',me.uid,'private','data'),localData()).catch(()=>{})}

async function initFirebase(){
  const cfg=window.FIREBASE_CONFIG;
  if(!cfg?.apiKey){fbError=cfg?'بيانات Firebase لسه فاضية في firebase-config.js.':'ملف firebase-config.js مش موجود أو فيه خطأ في الكتابة.';if(location.hash==='#s')render();return}
  try{
    const url=n=>`https://www.gstatic.com/firebasejs/13.5.1/firebase-${n}.js`;
    const [app,auth,fs]=await Promise.all(['app','auth','firestore'].map(n=>import(url(n))));
    const a=app.initializeApp(cfg);
    FB={...auth,...fs,auth:auth.getAuth(a),db:fs.getFirestore(a)};
    FB.onAuthStateChanged(FB.auth,onUser);
  }catch(e){fbError='تعذر تشغيل Firebase: '+e.message;if(location.hash==='#s')render()}
}
function gate(...items){
  document.getElementById('gate')?.remove();
  if(!items.length)return;
  const g=el('div','','gate');g.id='gate';g.append(el('h2','قبطي ✝'),...items);document.body.append(g);
}
async function onUser(u){
  me=u;profile=null;synced=false;stopFeed?.();
  if(!u&&load('nick')){save('nick','');if(!location.hash)render()}
  if(!u){
    const err=el('p','');
    gate(el('p','سجّل بحساب جوجل علشان نحفظ قراءاتك ونتواصل مع بعض'),btn('الدخول بحساب Google','finish',()=>
      FB.signInWithPopup(FB.auth,new FB.GoogleAuthProvider()).catch(()=>err.textContent='تعذر الدخول. افتح اللينك في المتصفح وحاول تاني.')),err);
    return;
  }
  try{
    const snap=await FB.getDoc(FB.doc(FB.db,'users',u.uid));
    if(!snap.exists())return askName();
    profile=snap.data();save('nick',profile.name);await ready();
  }catch(e){fbError='تعذر الوصول لقاعدة البيانات ('+(e.code||e.message)+'). تأكد إنك عملت Firestore ونشرت الـRules.';gate();render()}
}
function askName(){
  const input=el('input','');input.maxLength=20;input.placeholder='اسمك المستعار';input.value=profile?.name||'';
  gate(el('p','تحب نناديك بإيه؟'),input,btn('حفظ','finish',async()=>{
    const name=input.value.trim();if(name.length<2)return;
    await FB.setDoc(FB.doc(FB.db,'users',me.uid),{name});profile={name};save('nick',name);await ready();
  }));
}
async function ready(){
  const snap=await FB.getDoc(FB.doc(FB.db,'users',me.uid,'private','data'));
  const cloud=snap.data()||{}, owner=load('owner');
  // لو الموبايل كان عليه بيانات مستخدم تاني، مانخلطهاش
  SYNC.forEach(k=>save(k,JSON.stringify(!owner||owner===me.uid?{...cloud[k],...store(k)}:cloud[k]||{})));
  save('owner',me.uid);synced=true;await push();gate();render();
}
function social(m){
  $('title').textContent='المجتمع';stopFeed?.();
  if(!profile){m.append(el('p',fbError||'جاري الاتصال… تأكد من الإنترنت وافتح الصفحة تاني.'));return}
  const text=el('textarea','');text.maxLength=2000;text.placeholder='شارك تأملك…';text.value=draft.text;
  text.oninput=()=>draft.text=text.value;
  const box=el('div','','panel');box.append(el('strong','أهلاً '+profile.name));
  if(draft.verse)box.append(el('p',draft.verse),btn('حذف الآية','',()=>{draft.verse='';render()}));
  const send=btn('نشر','finish',async()=>{
    if(!draft.text.trim()&&!draft.verse)return;send.disabled=true;
    try{await FB.addDoc(FB.collection(FB.db,'posts'),{uid:me.uid,name:profile.name,text:draft.text.trim(),verse:draft.verse,amen:[],at:FB.serverTimestamp()});
      draft={text:'',verse:''};render()}catch(e){send.disabled=false;send.textContent='تعذر النشر، حاول تاني'}
  });
  box.append(text,send,btn('تغيير الاسم','',askName),btn('تسجيل الخروج','',()=>FB.signOut(FB.auth)));
  const feed=el('div','');m.append(box,feed);
  const q=FB.query(FB.collection(FB.db,'posts'),FB.orderBy('at','desc'),FB.limit(50));
  stopFeed=FB.onSnapshot(q,snap=>{
    feed.textContent='';
    snap.forEach(d=>{const p=d.data(), card=el('div','','panel'), liked=p.amen.includes(me.uid);
      card.append(el('strong',p.name),el('p',p.text));
      if(p.verse)card.append(el('blockquote',p.verse));
      card.append(btn(`🙏 آمين ${p.amen.length||''}`,liked?'y':'',()=>FB.updateDoc(d.ref,{amen:(liked?FB.arrayRemove:FB.arrayUnion)(me.uid)})));
      if(p.uid===me.uid)card.append(btn('حذف','',e=>{const b=e.target;if(b.dataset.ok)FB.deleteDoc(d.ref);else{b.dataset.ok=1;b.textContent='تأكيد الحذف؟'}}));
      else{const r=btn('إبلاغ','',()=>FB.setDoc(FB.doc(FB.db,'reports',d.id+'_'+me.uid),{post:d.id,by:me.uid}).then(()=>r.textContent='تم الإبلاغ').catch(()=>r.textContent='تم الإبلاغ من قبل'));card.append(r)}
      feed.append(card)});
  },()=>feed.textContent='تعذر تحميل المنشورات.');
}
addEventListener('load',initFirebase);
addEventListener('hashchange',()=>{if(location.hash!=='#s')stopFeed?.()});
