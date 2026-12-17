/* Loozy live demo on loramaly.art (12-17). Demo only, not part of the real app.
   - chat answers from a few ready examples (no Claude on the site)
   - Snap Meal / Add Barcode: Loozy "takes" a ready photo, you tap OK
   - the screen keeps its place when the app redraws (water, fiber) */
(function(){
const B='demo/';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const hm=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
function answer(text,hasImg){
  const t=(text||'').toLowerCase();
  if(hasImg&&/label|barcode/.test(t))return{reply:"Greek Yogurt 2%, read from the label. Tap Save and it goes to My foods, so next time you just add the grams.",
    actions:[{type:'save_food',name:'Greek Yogurt 2%',he:'יוגורט יווני 2%',per100:{kcal:73,p:10,c:3.9,f:2,fiber:0,ca:110,na:36},serving:{label:'1 cup',grams:170},package_grams:500,barcode:'7290011498337'}]};
  if(hasImg)return{reply:"Grilled salmon with green beans and arugula. I logged typical portions, tap any item to change it.",
    actions:[{type:'log',meal:'Lunch',time:hm(),estimate:true,items:[
      {name:'Salmon fillet, grilled',grams:150,kcal:312,p:34,c:0,f:19,fiber:0,om:3.2,vd:14,b12:4.2},
      {name:'Green beans, steamed',grams:90,kcal:31,p:1.7,c:7,f:0.2,fiber:3,vc:11,vk:40},
      {name:'Arugula',grams:30,kcal:8,p:0.8,c:1.1,f:0.2,fiber:0.5,ca:48,vk:33},
      {name:'Olive oil',grams:8,kcal:71,p:0,c:0,f:8,fiber:0}]}]};
  if(/water|cup|glass|מים/.test(t)){const n=+(t.match(/(\d+)\s*(cups?|glass)/)||[])[1]||2;return{reply:`${n} cups of water, added. Nice, keep sipping.`,actions:[{type:'water',ml:n*250}]}}
  if(/egg/.test(t))return{reply:"One boiled egg, logged. Good protein to start with.",actions:[{type:'log',items:[{name:'Egg, boiled',grams:50,kcal:78,p:6.3,c:0.6,f:5.3,fiber:0,b12:0.6,vd:1.1}]}]};
  if(/yog/.test(t))return{reply:"Greek yogurt, 170 g, logged.",actions:[{type:'log',items:[{name:'Greek Yogurt 2%',grams:170,kcal:124,p:17,c:6.6,f:3.4,fiber:0,ca:187}]}]};
  if(/banana|apple/.test(t)){const b=/banana/.test(t);return{reply:(b?'A banana':'An apple')+', logged.',actions:[{type:'log',items:[b?{name:'Banana',grams:120,kcal:107,p:1.3,c:27,f:0.4,fiber:3.1,ka:430}:{name:'Apple',grams:180,kcal:94,p:0.5,c:25,f:0.3,fiber:4.3,vc:8}]}]}}
  return{reply:"In this demo I understand a few examples. Try \"I had an egg\", \"2 cups of water\", or snap a meal with the camera. In the real app you can ask me anything.",actions:[]};
}
const sample={limits:()=>Promise.resolve({images:true}),json:async(turns,o={})=>{
  const last=String(turns[turns.length-1].content||''),txt=last.split('\n').slice(1).join(' ');
  const out=answer(txt,!!(o.images&&o.images.length));await wait(900);
  if(o.onText){let s='';for(const w of out.reply.split(' ')){s+=(s?' ':'')+w;o.onText({text:'{"reply":"'+s.replace(/"/g,'\\"')});await wait(28)}}
  return out}};
window.claude={use:n=>Promise.resolve(n==='sample'?sample:null)};

let MODE='snap';
const file=async n=>{const r=await fetch(B+n+'.jpg');return new File([await r.blob()],n+'.jpg',{type:'image/jpeg'})};
function shot(mode){return new Promise(res=>{
  const H=document.documentElement,lab=mode==='barcode';
  const o=document.createElement('div');o.className='lzcam';
  o.innerHTML=`<div class="lzc-top">${lab?'Scan the barcode or label':'Snap your meal'}</div><div class="lzc-view"><img src="${B}${lab?'label':'plate'}.jpg" alt=""><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><b class="lzc-flash"></b></div>
  <div class="lzc-msg">Loozy is taking the photo…</div><div class="lzc-row"><button class="lzc-x">Cancel</button><button class="lzc-ok" disabled>OK</button></div>`;
  document.body.append(o);requestAnimationFrame(()=>o.classList.add('on'));
  const close=v=>{o.classList.remove('on');setTimeout(()=>o.remove(),220);res(v)};
  o.querySelector('.lzc-x').onclick=()=>close(null);
  setTimeout(()=>{o.classList.add('snap');o.querySelector('.lzc-msg').textContent=lab?'Got the label. Tap OK.':'Got it. Tap OK and Loozy reads the plate.';o.querySelector('.lzc-ok').disabled=false},1100);
  o.querySelector('.lzc-ok').onclick=()=>close(true)})}
const css=document.createElement('style');css.textContent=`
.lzcam{position:fixed;inset:0;z-index:9999;background:#0d0b12;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;opacity:0;transition:opacity .2s cubic-bezier(.23,1,.32,1);font-family:inherit}
.lzcam.on{opacity:1}.lzc-top{font-weight:700;font-size:17px}
.lzc-view{position:relative;width:100%;max-width:360px;aspect-ratio:3/4;border-radius:22px;overflow:hidden}
.lzc-view img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.06);transition:transform .5s cubic-bezier(.23,1,.32,1)}
.lzcam.snap .lzc-view img{transform:scale(1)}
.lzc-view i{position:absolute;width:34px;height:34px;border:3px solid #b8acff}.c1{top:14px;left:14px;border-right:0!important;border-bottom:0!important;border-radius:10px 0 0 0}.c2{top:14px;right:14px;border-left:0!important;border-bottom:0!important;border-radius:0 10px 0 0}.c3{bottom:14px;left:14px;border-right:0!important;border-top:0!important;border-radius:0 0 0 10px}.c4{bottom:14px;right:14px;border-left:0!important;border-top:0!important;border-radius:0 0 10px 0}
.lzc-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}.lzcam.snap .lzc-flash{animation:lzfl .35s ease-out}
@keyframes lzfl{0%{opacity:.85}100%{opacity:0}}
.lzc-msg{font-size:15px;opacity:.85;min-height:20px;text-align:center}
.lzc-row{display:flex;gap:12px}.lzc-row button{font:inherit;font-weight:700;font-size:16px;border:0;border-radius:999px;padding:13px 26px;cursor:pointer}
.lzc-x{background:rgba(255,255,255,.12);color:#fff}.lzc-ok{background:#b8acff;color:#0d0b12;min-width:110px;transition:opacity .2s,transform .12s}.lzc-ok:disabled{opacity:.35}.lzc-ok:active{transform:scale(.97)}`;
document.head.append(css);

addEventListener('DOMContentLoaded',()=>{
  document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(a&&/^(snap|barcode)$/.test(a.dataset.act))MODE=a.dataset.act},true);
  // camera / gallery: Loozy takes a ready photo
  window.photoChoice=async(onFile)=>{const m=MODE;MODE='snap';if(!await shot(m))return;
    if(m==='barcode'){const f=await file('label');go('chat');setTimeout(()=>{PENDING_IMG=f;PENDING_BARCODE='7290011498337';$('#cin').value='Read this nutrition label and save the product to my foods.';updPrev();setTimeout(()=>sendChat(),350)},120);return}
    const f=await file('plate');onFile(f);setTimeout(()=>{if(VIEW==='chat'&&PENDING_IMG)sendChat()},450)};
  // the screen keeps its place while the app redraws (water, fiber, saves)
  const R=window.render;window.render=async function(){const v=VIEW,y=scrollY,b=document.body;b.style.minHeight=document.documentElement.scrollHeight+'px';
    try{return await R.apply(this,arguments)}finally{if(VIEW===v&&Math.abs(scrollY-y)>1)window.scrollTo(0,y);requestAnimationFrame(()=>{b.style.minHeight=''})}};
});
})();
