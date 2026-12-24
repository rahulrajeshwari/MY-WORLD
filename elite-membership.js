import {DEFAULT_TIERS,normalizeTiers,tierFor,lifetime,fmt} from './elite-core.js';
import {getFirestore,doc,onSnapshot,collection,query,where} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
let tiers=normalizeTiers(null),uid=null,user=null,coinBalance=0,lastTier=null,signature='',offers=[],offerState='Sign in to see personal offers.',stopConfig,stopId,stopOffers;
const get=id=>document.getElementById(id);
function safeText(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function insertAfter(el,node){el?.after(node)}
function setup(){
 if(!get('mw-elite-styles')){const link=document.createElement('link');link.id='mw-elite-styles';link.rel='stylesheet';link.href='./elite-membership.css';document.head.append(link)}
 if(get('mw-account-social')&&!get('mw-elite-account')){const d=document.createElement('div');d.id='mw-elite-account';insertAfter(get('mw-account-social'),d)}
 if(get('rcoin-progress')&&!get('mw-elite-wallet')){const section=document.createElement('section');section.id='mw-elite-wallet';insertAfter(get('rcoin-progress').closest('section'),section)}
 if(get('displayName')&&get('avatar')&&!get('mw-elite-social')){const d=document.createElement('div');d.id='mw-elite-social';insertAfter(get('displayName'),d)}
 if(get('mw-side-account')&&!get('mw-elite-side')){const d=document.createElement('span');d.id='mw-elite-side';d.className='mw-elite-side-badge';insertAfter(get('mw-side-account'),d)}
 if(get('mw-menu')&&!get('mw-elite-menu')){const b=document.createElement('button');b.id='mw-elite-menu';b.type='button';b.textContent='♛ MY WORLD ELITE';b.onclick=()=>location.href='./rcoin-wallet.html#mw-elite-wallet';get('mw-menu').append(b)}
}
function resetSubs(){for(const fn of [stopConfig,stopId,stopOffers]){try{fn?.()}catch{}}stopConfig=stopId=stopOffers=null}
export function setEliteUser(next,auth){
 setup();const id=next?.uid||null;
 if(uid===id&&user?.emailVerified===next?.emailVerified){user=next;return}
 resetSubs();uid=id;user=next;coinBalance=0;try{if(uid)coinBalance=Math.max(0,Number(localStorage.getItem('mw-rcoin-demo-'+uid))||0)}catch{}lastTier=null;signature='';offers=[];tiers=normalizeTiers(null);offerState=next?'Checking personal offers…':'Sign in to see personal offers.';
 if(!next){renderElite(null,0);return}
 const db=getFirestore(auth.app),account=id;
 stopConfig=onSnapshot(doc(db,'mwEliteConfig','default'),snap=>{if(uid!==account)return;tiers=normalizeTiers(snap.exists()?snap.data().tiers:null);signature='';renderElite(uid,coinBalance)},()=>{});
 if(!next.emailVerified){offerState='Verify your email to receive private customer offers.';renderElite(uid,coinBalance);return}
 stopId=onSnapshot(doc(db,'mwCustomerIds',account),snap=>{
  if(uid!==account)return;stopOffers?.();offers=[];const number=snap.exists()?snap.data().number:null;
  if(!Number.isSafeInteger(number)){offerState='Open your MY WORLD profile to activate your Customer ID.';signature='';renderElite(uid,coinBalance);return}
  stopOffers=onSnapshot(query(collection(db,'mwEliteOffers'),where('customerNumber','==',number)),result=>{
   if(uid!==account)return;const today=new Date(Date.now()+19800000).toISOString().slice(0,10);
   offers=result.docs.map(d=>d.data()).filter(o=>o.active===true&&(!o.expires||o.expires>=today));
   offerState=offers.length?'':'No personal offers yet.';signature='';renderElite(uid,coinBalance)
  },()=>{if(uid!==account)return;offerState='Personal offers are awaiting secure server activation.';signature='';renderElite(uid,coinBalance)});
 },()=>{if(uid!==account)return;offerState='Unable to verify your Customer ID for offers.';signature='';renderElite(uid,coinBalance)});
}
export function recordEliteEarn(id,amount,balance){return lifetime(id,balance,amount)}
export function eliteActivityReward(id,balance){return tierFor(lifetime(id,balance),tiers).rate}
function notify(t){const d=document.createElement('div');d.setAttribute('role','status');d.textContent='Congratulations! MY WORLD ELITE · '+t.name+' Member';Object.assign(d.style,{position:'fixed',bottom:'145px',left:'50%',transform:'translateX(-50%)',background:'#102745',color:t.color,border:'1px solid '+t.color,padding:'13px 18px',borderRadius:'14px',zIndex:'99999',font:'700 14px system-ui',width:'max-content',maxWidth:'90vw'});document.body.append(d);setTimeout(()=>d.remove(),5500)}
function recordUpgrade(id,t,total,announce){
 try{const k='mw-elite-upgrades-'+id,rows=JSON.parse(localStorage.getItem(k)||'[]');if(rows[0]?.tier!==t.id){rows.unshift({tier:t.id,total,date:new Date().toISOString()});localStorage.setItem(k,JSON.stringify(rows.slice(0,25)));if(announce)notify(t)}}catch{}
}
function emblem(t){return './elite-logos/'+t.id+'.png'}
function levels(){return '<div class="mw-elite-TierList">'+tiers.map(t=>'<div class="mw-elite-tier"><b style="color:'+t.color+'"><img class="mw-elite-mini-logo" src="'+emblem(t)+'" alt=""> '+t.name+'</b><span>'+fmt(t.min)+'+ RC · '+t.rate+'×</span></div>').join('')+'</div>'}
function offerMarkup(){return '<h2 style="font-size:19px;margin:20px 0 8px">Your personal offers</h2><p style="color:#53647d;font-size:14px">'+safeText(offerState)+'</p>'+offers.map(o=>'<article class="mw-elite-offer"><h3>'+safeText(o.title)+'</h3><p>'+safeText(o.details)+'</p>'+(o.expires?'<small>Valid through '+safeText(o.expires)+'</small>':'')+'</article>').join('')}
function card(t,total,balance,full){
 const n=tiers[tiers.indexOf(t)+1],pct=n?Math.max(0,Math.min(100,100*(total-t.min)/(n.min-t.min))):100;
 return '<div class="mw-elite" style="--elite:'+t.color+'"><div class="mw-elite-title">MY WORLD ELITE</div><div class="mw-elite-row"><span class="mw-elite-symbol"><img src="'+emblem(t)+'" alt="'+t.name+' membership logo"></span><div><div class="mw-elite-name">'+t.name.toUpperCase()+' MEMBER</div><div class="mw-elite-sub">'+t.priority+' · Demo membership</div></div></div><div class="mw-elite-stats"><div><span class="mw-elite-sub">Lifetime earned</span><b>'+fmt(total)+' RC</b></div><div><span class="mw-elite-sub">Activity reward</span><b>'+t.rate+'×</b></div></div><div class="mw-elite-track" role="progressbar" aria-label="Membership progress" aria-valuenow="'+Math.round(pct)+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></div><div class="mw-elite-sub">'+(n?fmt(Math.max(0,n.min-total))+' RC to '+n.name:'Highest membership level')+'</div><p class="mw-elite-sub">Demo points on this browser. No automatic cash, discount or verified service entitlement.</p>'+(full?levels():'<a href="./rcoin-wallet.html#mw-elite-wallet">View membership &amp; offers</a>')+'</div>';
}
export function renderElite(id,balance){
 setup();coinBalance=Number(balance)||0;const total=id?lifetime(id,coinBalance):0,t=tierFor(total,tiers);
 const sig=JSON.stringify([id,total,coinBalance,tiers.map(x=>[x.min,x.rate]),offers,offerState]);
 if(sig===signature)return;signature=sig;
 if(id){let previous=null;try{previous=JSON.parse(localStorage.getItem('mw-elite-current-'+id)||'null')}catch{}const oldRank=tiers.findIndex(x=>x.id===(lastTier||previous?.tier));const rank=tiers.indexOf(t);if(oldRank<rank&&oldRank>=0)recordUpgrade(id,t,total,true);else if(oldRank<0)recordUpgrade(id,t,total,false);lastTier=t.id;try{localStorage.setItem('mw-elite-current-'+id,JSON.stringify({tier:t.id,total}))}catch{}}
 const profile=get('mw-account-card'),social=get('mw-elite-social'),wallet=get('mw-elite-wallet'),account=get('mw-elite-account'),side=get('mw-elite-side');
 const frameEls=[get('mw-account-photo'),get('mw-account-initial'),get('profile'),get('avatar')].filter(Boolean);
 for(const e of frameEls){e.classList.toggle('mw-elite-frame',!!id);if(id)e.style.setProperty('--elite-profile',t.color);else e.style.removeProperty('--elite-profile')}
 const emblemHosts=[get('mw-elite-account-avatar'),get('mw-elite-social-avatar'),get('profile')].filter(Boolean);
 for(const host of emblemHosts){
   host.classList.toggle('mw-elite-emblem-host',!!id);
   if(id){host.style.setProperty('--elite-emblem','url("./elite-logos/'+t.id+'.png")');host.title=t.name+' Member · MY WORLD ELITE';}
   else{host.style.removeProperty('--elite-emblem');host.removeAttribute('title');}
 }
 const topProfile=get('profile');if(topProfile)topProfile.setAttribute('aria-label',id?'Account – '+t.name+' Member (demo)':'Account');

 if(profile){profile.style.borderColor=id?t.color:'#dce6f5';profile.style.boxShadow=id?'0 0 15px '+t.color+'44':''}
 if(account)account.innerHTML=id?card(t,total,coinBalance,false):'';
 if(social)social.innerHTML=id?'<span class="mw-elite-badge" style="--elite-profile:'+t.color+'">'+t.symbol+' '+t.name.toUpperCase()+' MEMBER</span>':'';
 if(side)side.innerHTML=id?'<span class="mw-elite-badge" style="--elite-profile:'+t.color+'">'+t.symbol+' '+t.name.toUpperCase()+' MEMBER</span>':'';
 if(wallet){
  wallet.innerHTML=(id?card(t,total,coinBalance,true):'<div class="mw-elite"><div class="mw-elite-title">MY WORLD ELITE</div><h2 style="margin:0;font-size:21px">Five membership levels</h2><p class="mw-elite-sub">Sign in to MY WORLD and earn RCoin to upgrade automatically.</p>'+levels()+'<a href="./index.html">Open MY WORLD &amp; sign in</a></div>')+offerMarkup();
  if(id){let rows=[];try{rows=JSON.parse(localStorage.getItem('mw-elite-upgrades-'+id)||'[]')}catch{}if(rows.length){const box=document.createElement('div');box.innerHTML='<h2 style="font-size:19px">Membership history</h2>'+rows.map(x=>'<p style="font-size:14px">'+safeText(tiers.find(k=>k.id===x.tier)?.name||x.tier)+' · '+fmt(x.total)+' RC · '+safeText(new Date(x.date).toLocaleDateString('en-IN'))+'</p>').join('');wallet.append(box)}}
 }
}
