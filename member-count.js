import {firebaseConfig} from './firebase-config.js';
import {initializeApp,getApps} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDocFromServer,onSnapshot,setDoc,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {isOfficeOwner} from './office-owner.js?v=236';
const ref=(db,id)=>doc(db,'mwPublicMemberStats',id);
export async function syncMemberCount(db){
 return runTransaction(db,async tx=>{
  const counter=await tx.get(doc(db,'mwCounters','customers')),mirror=await tx.get(ref(db,'total'));
  const count=counter.exists()?counter.data().last:0;
  if(!Number.isSafeInteger(count)||count<0)throw Error('Invalid member counter.');
  if(!mirror.exists()||mirror.data().count<count)tx.set(ref(db,'total'),{count,updatedAt:serverTimestamp()});
  return count;
 });
}
export function mountPublicMemberCount(){
 const root=document.getElementById('mw-public-members'),label=document.getElementById('mw-public-members-count');if(!root||!label)return;
 const db=getFirestore(getApps().find(a=>a.name==='[DEFAULT]')||initializeApp(firebaseConfig));let unsub=null;
 const hide=()=>{root.hidden=true;label.textContent='';if(unsub){unsub();unsub=null}};
 onSnapshot(ref(db,'settings'),{includeMetadataChanges:true},snap=>{
  if(snap.metadata.fromCache||!snap.exists()||snap.data().enabled!==true){hide();return}
  if(unsub)return;
  unsub=onSnapshot(ref(db,'total'),{includeMetadataChanges:true},s=>{
   const count=s.exists()?s.data().count:null;if(s.metadata.fromCache||!Number.isSafeInteger(count)||count<0){root.hidden=true;return}
   label.textContent=new Intl.NumberFormat('en-IN').format(count);root.hidden=false;
  },hide);
 },hide);
}
export function mountMemberCountAdmin(auth){
 const root=document.getElementById('member-count-manager'),status=document.getElementById('member-count-status'),val=document.getElementById('member-count-total'),toggle=document.getElementById('member-count-enabled'),save=document.getElementById('member-count-save'),refresh=document.getElementById('member-count-refresh'),db=getFirestore(auth.app);
 let generation=0;
 async function load(u){const g=++generation;root.hidden=!isOfficeOwner(u);status.textContent='';val.textContent='—';toggle.checked=false;save.disabled=true;refresh.disabled=true;if(root.hidden)return;
  try{const [count,s]=await Promise.all([syncMemberCount(db),getDocFromServer(ref(db,'settings'))]);if(g!==generation||auth.currentUser!==u)return;val.textContent=new Intl.NumberFormat('en-IN').format(count);toggle.checked=s.exists()&&s.data().enabled===true;status.textContent=toggle.checked?'Public count is ON.':'Public count is OFF.';save.disabled=false;refresh.disabled=false}catch(e){if(g===generation)status.textContent='Unable to load member count. Publish the new Firestore Rules.'}
 }
 onAuthStateChanged(auth,load);
 save.onclick=async()=>{const u=auth.currentUser;if(!isOfficeOwner(u))return;save.disabled=true;refresh.disabled=true;try{const count=await syncMemberCount(db);if(auth.currentUser!==u)return;await setDoc(ref(db,'settings'),{enabled:toggle.checked,updatedAt:serverTimestamp()});if(auth.currentUser===u){val.textContent=new Intl.NumberFormat('en-IN').format(count);status.textContent=toggle.checked?'Public count is ON.':'Public count is OFF.'}}catch{status.textContent='Save failed. Check Rules and connection.'}finally{if(auth.currentUser===u){save.disabled=false;refresh.disabled=false}}};
 refresh.onclick=()=>load(auth.currentUser);
}
if(document.getElementById('mw-public-members'))mountPublicMemberCount();
