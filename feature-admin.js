import {FEATURES,normalized,EMPTY_CONFIG,stateOf} from './feature-catalog.js';
import {isOfficeOwner} from './office-owner.js?v=240';
import {onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDocFromServer,setDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export function mountFeatureAdmin(auth){
 const $=id=>document.getElementById(id),root=$('feature-manager'),form=$('feature-manager-form'),list=$('feature-manager-list'),filter=$('feature-manager-search'),group=$('feature-manager-group'),status=$('feature-manager-status'),save=$('feature-manager-save');
 const ref=doc(getFirestore(auth.app),'mwFeatureConfig','current');
 let config=normalized(EMPTY_CONFIG),ready=false,busy=false,generation=0;
 for(const g of [...new Set(FEATURES.map(f=>f.group))]){const o=document.createElement('option');o.value=g;o.textContent=g;group.append(o)}
 function ownState(id){return config.hidden.includes(id)?'hidden':config.maintenance.includes(id)?'maintenance':'active'}
 function setState(id,state){config.hidden=config.hidden.filter(x=>x!==id);config.maintenance=config.maintenance.filter(x=>x!==id);if(state!=='active')config[state].push(id)}
 function render(){
  list.replaceChildren();const q=filter.value.trim().toLowerCase();
  const visible=FEATURES.filter(f=>(!group.value||f.group===group.value)&&(!q||(f.title+' '+f.id).toLowerCase().includes(q)));
  for(const f of visible){const row=document.createElement('div');row.className='fm-row';const left=document.createElement('div'),name=document.createElement('strong'),meta=document.createElement('small');name.textContent=f.title;meta.textContent=f.group+(f.parent?' · Parent: '+(FEATURES.find(x=>x.id===f.parent)?.title||f.parent):'');left.append(name,meta);const select=document.createElement('select');select.setAttribute('aria-label',f.title+' status');for(const [value,label] of [['active','Active'],['hidden','Hidden'],['maintenance','Maintenance']]){const opt=document.createElement('option');opt.value=value;opt.textContent=label;select.append(opt)}select.value=ownState(f.id);select.disabled=!ready||busy;select.onchange=()=>{setState(f.id,select.value);status.textContent='Unsaved changes — press Save & Publish.';render()};row.append(left,select);list.append(row)}
  const hidden=FEATURES.filter(f=>stateOf(f.id,config)==='hidden').length,maintenance=FEATURES.filter(f=>stateOf(f.id,config)==='maintenance').length;
  $('feature-manager-count').textContent=(FEATURES.length-hidden-maintenance)+' Active · '+hidden+' Hidden · '+maintenance+' Maintenance';
  save.disabled=!ready||busy;
 }
 filter.oninput=render;group.onchange=render;
 onAuthStateChanged(auth,async u=>{const seq=++generation;ready=false;busy=false;root.hidden=!u||!isOfficeOwner(u);form.hidden=true;config=normalized(EMPTY_CONFIG);status.textContent='';if(root.hidden)return;status.textContent='Checking live service settings…';try{const snap=await getDocFromServer(ref);if(seq!==generation||!isOfficeOwner(auth.currentUser))return;config=normalized(snap.exists()?snap.data():EMPTY_CONFIG);ready=true;form.hidden=false;status.textContent='Controls ready. Changes are published when you press Save & Publish.';render()}catch(e){if(seq===generation)status.textContent='Feature control needs the latest Firebase Rules. Publish those rules, then sign in again.'}});
 form.onsubmit=async e=>{e.preventDefault();if(!ready||busy||!isOfficeOwner(auth.currentUser))return;const seq=generation;const selected=normalized(config);busy=true;render();status.textContent='Publishing…';try{await setDoc(ref,{...selected,updatedAt:serverTimestamp()});if(seq===generation)status.textContent='Feature settings published for all customers.'}catch(e){if(seq===generation)status.textContent=e.code==='permission-denied'?'Not published. Activate the owner-only Feature Control Rules first.':'Not published. Check your internet connection.'}finally{if(seq===generation){busy=false;render()}}};
}
