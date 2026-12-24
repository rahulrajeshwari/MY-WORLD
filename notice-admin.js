import {onAuthStateChanged,getIdTokenResult} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDocFromServer,setDoc,deleteDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export function mountNoticeManager(auth){
 const $=id=>document.getElementById(id),root=$('notice-manager'),form=$('notice-form'),access=$('notice-access'),status=$('notice-status'),publish=$('notice-publish'),remove=$('notice-remove');
 const ref=doc(getFirestore(auth.app),'mwNotices','current');
 let permitted=false,live=false,busy=false,generation=0;
 function controls(){publish.disabled=!permitted||busy;remove.disabled=!permitted||busy||!live}
 function preview(){const kind=$('notice-kind').value;$('notice-preview').dataset.kind=kind;$('notice-preview-title').textContent=$('notice-title').value||'Your notice title';$('notice-preview-message').textContent=$('notice-message').value||'Your message'}
 form.addEventListener('input',preview);form.addEventListener('change',preview);
 $('open-notice-manager').onclick=()=>root.scrollIntoView({behavior:'smooth',block:'start'});
 async function verify(){const u=auth.currentUser;if(!u)throw Error('Sign in required');const token=await getIdTokenResult(u,true);if(auth.currentUser?.uid!==u.uid||token.claims.officeAdmin!==true||token.claims.noticePublisher!==true)throw Error('Owner publisher permission required');return u}
 function explain(e){return e.code==='permission-denied'?'Firebase notice rules are not active, or owner publisher access is missing.':'Unable to complete request. Check connection and owner permission.'}
 onAuthStateChanged(auth,async u=>{
  const seq=++generation;permitted=false;live=false;busy=false;root.hidden=!u;form.hidden=true;form.reset();status.textContent='';preview();controls();if(!u)return;
  access.textContent='Checking owner publisher permission…';
  try{await verify();if(seq!==generation)return;const snap=await getDocFromServer(ref);if(seq!==generation)return;permitted=true;form.hidden=false;live=snap.exists();
   if(live){const v=snap.data();$('notice-kind').value=v.kind;$('notice-title').value=v.title;$('notice-message').value=v.message;access.textContent='A notice is currently visible on the customer Home screen.'}else access.textContent='No live notice. Write and publish one below.';preview();controls();
  }catch(e){if(seq===generation)access.textContent=e.message==='Owner publisher permission required'?'Only the owner account with Notice Publisher permission can manage notices.':explain(e)}
 });
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(!permitted||busy)return;const title=$('notice-title').value.trim(),message=$('notice-message').value.trim(),kind=$('notice-kind').value;
  if(!title||title.length>80||!message||message.length>500||!['general','important','offer'].includes(kind)){status.textContent='Enter a title and message within the character limits.';return}
  const seq=generation;busy=true;controls();status.textContent='Publishing…';
  try{await verify();if(seq!==generation)return;await setDoc(ref,{title,message,kind,updatedAt:serverTimestamp()});if(seq!==generation)return;live=true;status.textContent='Notice published successfully.';access.textContent='A notice is currently visible on the customer Home screen.'}
  catch(e){if(seq===generation)status.textContent='Not published. '+explain(e)}
  finally{if(seq===generation){busy=false;controls()}}
 });
 remove.onclick=async()=>{if(!permitted||busy||!live||!confirm('Remove this notice from all customer Home screens?'))return;const seq=generation;busy=true;controls();status.textContent='Removing…';
  try{await verify();if(seq!==generation)return;await deleteDoc(ref);if(seq!==generation)return;live=false;form.reset();preview();status.textContent='Notice removed.';access.textContent='No live notice. Write and publish one below.'}
  catch(e){if(seq===generation)status.textContent='Not removed. '+explain(e)}
  finally{if(seq===generation){busy=false;controls()}}
 };
}
