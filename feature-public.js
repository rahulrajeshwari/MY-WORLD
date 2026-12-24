import {FEATURES,FEATURE_MAP,ROUTES,EMPTY_CONFIG,normalized,stateOf,locallyHidden,routeFeature} from './feature-catalog.js';
const file=location.pathname.split('/').pop()||'index.html';
if(!['office-login.html','rcoin-admin.html'].includes(file)) init();
function init(){
 const $=id=>document.getElementById(id),home=file==='index.html',root=new URL('./index.html',location.href).href,scope=new URL('./',location.href).href;
 const style=document.createElement('style');
 style.textContent='[data-mw-fc-hidden]{display:none!important}[data-mw-fc-maintenance]{opacity:.68!important;position:relative;cursor:not-allowed!important}[data-mw-fc-maintenance]::after{content:"Maintenance";display:block;color:#ab5800;font-size:11px;font-weight:700;margin:3px 0}#mw-customize-btn{margin:10px 0 5px;display:flex;align-items:center;justify-content:space-between;width:100%;padding:13px;border:1px solid #b9cff0;border-radius:14px;background:var(--mw-card,#f6f9ff);color:var(--mw-ink,#142d50);font:700 14px system-ui;cursor:pointer}#mw-feature-dialog,#mw-feature-gate{width:min(480px,92vw);max-height:85vh;overflow:auto;border:0;border-radius:18px;background:#0f203d;color:#eaf2ff;padding:20px;box-shadow:0 20px 70px #0006}#mw-feature-dialog::backdrop,#mw-feature-gate::backdrop{background:#0009}#mw-feature-dialog h2,#mw-feature-gate h2{color:white;margin:0 0 12px;font-size:22px}#mw-feature-dialog input[type=search]{width:100%;padding:11px;border-radius:10px;border:1px solid #425b83;background:#172d50;color:white;box-sizing:border-box}#mw-feature-dialog .mf-row{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #314768;gap:8px;font:14px system-ui}#mw-feature-dialog .mf-row small{display:block;color:#b0c4df;font-size:11px}#mw-feature-dialog input[type=checkbox]{width:20px;height:20px;accent-color:#387dff;flex:none}#mw-feature-dialog button,#mw-feature-gate a{background:#2866d9;color:white;border:0;padding:10px 14px;border-radius:9px;font:700 14px system-ui;text-decoration:none}#mw-feature-list{max-height:50vh;overflow:auto;margin-top:10px}#mw-feature-dialog .mf-actions{display:flex;gap:8px;justify-content:space-between;margin-top:12px}';
 document.head.append(style);
 let config=normalized(EMPTY_CONFIG),personal=new Set(),account='guest',dialog,gate,notice,observer,timer,hasLiveConfig=false;
 const publicKey='mw-feature-settings-cache-v1',key=()=> 'mw-personal-features-v1-'+account;
 try{config=normalized(JSON.parse(localStorage.getItem(publicKey)||'{}'))}catch{}
 function loadPersonal(){try{const a=JSON.parse(localStorage.getItem(key())||'[]');personal=new Set(Array.isArray(a)?a.filter(id=>FEATURE_MAP.has(id)):[])}catch{personal=new Set()}}
 loadPersonal();
 function savePersonal(){try{localStorage.setItem(key(),JSON.stringify([...personal]))}catch{if(notice)notice.textContent='Changes work for this session only; browser storage is unavailable.'}apply()}
 function elementFeature(el){
  if(el.id==='mw-notice')return 'notice';
  if(['rds-shopping-category','shop','all','rds-whatsapp-optin'].includes(el.id))return 'shopping';
  if(el.id==='help')return 'support';
  if(el.classList.contains('partner'))return 'retailer';
  if(el.id==='mw-retailer-dashboard')return 'retailer';
  if(el.id==='rcoin-share'||el.id==='refer')return 'refer';
  const service=el.dataset.service;if(FEATURE_MAP.has(service))return service;
  if(['shop','orders'].includes(el.dataset.nav))return 'shopping';
  if(el.dataset.menu==='my-rewards')return 'rcoin-wallet';
  if(el.dataset.menu==='refer')return 'refer';
  if(el.matches('a[href]')){const href=el.getAttribute('href');if(!href)return null;try{const link=new URL(href,location.href),page=link.pathname.split('/').pop()||'index.html';if(link.origin===location.origin){if(page==='index.html'&&link.hash==='#shop')return 'shopping';if(page==='index.html'&&link.hash==='#help')return 'support';if(page==='rcoin-wallet.html'&&link.hash==='#refer')return 'refer'}}catch{}if(href.startsWith('#'))return null;return routeFeature(href,location.href)}
  return null;
 }
 const selector='a[href],button[data-service],button[data-nav],button[data-menu],#mw-notice,#rds-shopping-category,#shop,#all,#help,.partner,#mw-retailer-dashboard,#rcoin-share,#refer,#rds-whatsapp-optin,[data-mw-fc-hidden],[data-mw-fc-maintenance]';
 function setGate(){
  const service=routeFeature(location.href,location.href);
  // The retailer mode also depends on the recharge service.
  const serviceState=service?stateOf(service,config):'active';
  const state=service==='retailer'&&stateOf('recharge',config)!=='active'?stateOf('recharge',config):serviceState;
  if(state==='active'){if(gate?.open)gate.close();return}
  if(!gate){gate=document.createElement('dialog');gate.id='mw-feature-gate';gate.innerHTML='<h2></h2><p></p><a href="./index.html">Back to MY WORLD</a>';gate.addEventListener('cancel',e=>e.preventDefault());document.body.append(gate)}
  gate.querySelector('h2').textContent=state==='hidden'?'Service temporarily unavailable':'Service under maintenance';
  gate.querySelector('p').textContent=(FEATURE_MAP.get(service)?.title||'This service')+' is temporarily unavailable. Please return to Home.';
  if(!gate.open){try{gate.showModal()}catch{gate.setAttribute('open','')}}
 }
 function apply(){
  if(!document.body)return;
  for(const el of document.querySelectorAll(selector)){
    const id=elementFeature(el);const state=id?stateOf(id,config):'active';const hidden=id&&(state==='hidden'||locallyHidden(id,personal));
    el.toggleAttribute('data-mw-fc-hidden',!!hidden);el.toggleAttribute('data-mw-fc-maintenance',!!id&&!hidden&&state==='maintenance');
  }
  setGate();
  if(dialog?.open)renderDialog();
 }
 function schedule(){if(timer)return;timer=setTimeout(()=>{timer=null;apply()},100)}
 window.addEventListener('click',e=>{
   const el=e.target.closest?.('a[href],button[data-service],button[data-nav],button[data-menu],#all,#mw-retailer-dashboard,#rcoin-share');
   if(!el||el.closest('#mw-feature-dialog,#mw-feature-gate'))return;
   const id=elementFeature(el),state=id?stateOf(id,config):'active';
   if(state!=='active'){e.preventDefault();e.stopImmediatePropagation();alert((FEATURE_MAP.get(id)?.title||'Service')+' is temporarily unavailable.');}
 },true);
 function renderDialog(){
  if(!dialog)return;const list=$('mw-feature-list'),q=$('mw-feature-search').value.trim().toLowerCase();list.replaceChildren();
  for(const f of FEATURES.filter(f=>!q||(f.title+' '+f.group).toLowerCase().includes(q))){
   const label=document.createElement('label');label.className='mf-row';
   const description=document.createElement('span'),heading=document.createElement('strong'),sub=document.createElement('small');heading.textContent=f.title;const state=stateOf(f.id,config);sub.textContent=state==='active'?(locallyHidden(f.id,personal)&&!personal.has(f.id)?f.group+' · parent hidden':f.group):state==='hidden'?'Owner: Hidden':'Owner: Maintenance';description.append(heading,sub);
   const box=document.createElement('input');box.type='checkbox';box.checked=!personal.has(f.id);box.setAttribute('aria-label','Show '+f.title);box.disabled=state!=='active';box.onchange=()=>{if(box.checked)personal.delete(f.id);else personal.add(f.id);savePersonal()};label.append(description,box);list.append(label)
  }
 }
 function makeDialog(){
  if(dialog)return;
  dialog=document.createElement('dialog');dialog.id='mw-feature-dialog';
  dialog.innerHTML='<h2>My Features</h2><p style="font:13px system-ui;color:#b0c4df">Choose what you want to see. Your changes stay on this device. Owner-disabled services cannot be restored here.</p><input id="mw-feature-search" type="search" placeholder="Find a feature" aria-label="Find a feature"><div id="mw-feature-list"></div><p id="mw-feature-save-status" role="status"></p><div class="mf-actions"><button id="mw-feature-reset" type="button">Show all available</button><button id="mw-feature-close" type="button">Done</button></div>';
  document.body.append(dialog);notice=$('mw-feature-save-status');$('mw-feature-search').oninput=renderDialog;$('mw-feature-reset').onclick=()=>{personal.clear();savePersonal();renderDialog()};$('mw-feature-close').onclick=()=>dialog.close();
 }
 function start(){
  if(home){const b=document.createElement('button');b.id='mw-customize-btn';b.type='button';b.textContent='⚙ My Features · Customize';b.onclick=()=>{makeDialog();renderDialog();dialog.showModal()};const notice=$('mw-notice');if(notice)notice.after(b);else document.querySelector('main')?.prepend(b)}
  apply();
  if(home||['game.html','learning.html','social-zone.html','service-zone.html','business-tools.html','creative-zone.html','kids-zone.html','government-zone.html','lifestyle-zone.html','new-version-update.html'].includes(file)){observer=new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.('#mw-feature-dialog,#mw-feature-gate')))schedule()});observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href','data-service','data-nav','data-menu']})}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 addEventListener('storage',e=>{if(e.key===publicKey){try{config=normalized(JSON.parse(e.newValue||'{}'));apply()}catch{}}else if(e.key===key()){loadPersonal();apply()}});
 // Local preferences still work if Firebase fails to load or is offline.
 Promise.all([import('./firebase-config.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js')]).then(([cfg,fb,fs,fa])=>{
  const app=fb.getApps().some(a=>a.name==='[DEFAULT]')?fb.getApp():fb.initializeApp(cfg.firebaseConfig);
  fa.onAuthStateChanged(fa.getAuth(app),u=>{account=u?.uid||'guest';loadPersonal();apply()});
  fs.onSnapshot(fs.doc(fs.getFirestore(app),'mwFeatureConfig','current'),{includeMetadataChanges:true},snap=>{
   if(snap.metadata.fromCache)return;
   config=normalized(snap.exists()?snap.data():EMPTY_CONFIG);hasLiveConfig=true;
   try{localStorage.setItem(publicKey,JSON.stringify(config))}catch{}apply();
  },()=>{if(!hasLiveConfig)apply()});
 }).catch(()=>{});
}
