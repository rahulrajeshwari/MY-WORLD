import {firebaseConfig} from './firebase-config.js';
import {initializeApp,getApps,getApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getFirestore,doc,onSnapshot} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const app=getApps().some(a=>a.name==='[DEFAULT]')?getApp():initializeApp(firebaseConfig);
const root=document.getElementById('mw-notice'),$=id=>document.getElementById(id);
if(root){
 const labels={general:'📢 MY WORLD · NOTICE',important:'⚠ MY WORLD · IMPORTANT',offer:'🎁 MY WORLD · OFFER'};
 function hide(){root.hidden=true;$('mw-notice-title').textContent='';$('mw-notice-message').textContent='';$('mw-notice-date').textContent=''}
 onSnapshot(doc(getFirestore(app),'mwNotices','current'),{includeMetadataChanges:true},snap=>{
  // Do not display an old, withdrawn notice from a local cache.
  if(snap.metadata.fromCache||!snap.exists()){hide();return}
  const v=snap.data();if(typeof v.title!=='string'||typeof v.message!=='string'||!Object.hasOwn(labels,v.kind)){hide();return}
  root.dataset.kind=v.kind;$('mw-notice-label').textContent=labels[v.kind];
  $('mw-notice-title').textContent=v.title;$('mw-notice-message').textContent=v.message;
  const date=v.updatedAt?.toDate?.();$('mw-notice-date').textContent=date?'Updated '+date.toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}):'';
  root.hidden=false;
 },()=>hide());
}
