export const DEFAULT_TIERS=[
 {id:'bronze',name:'Bronze',min:0,rate:1,color:'#e4a16d',symbol:'◆',priority:'Standard'},
 {id:'silver',name:'Silver',min:1000,rate:1.25,color:'#c4d9eb',symbol:'◈',priority:'Silver priority'},
 {id:'gold',name:'Gold',min:5000,rate:1.5,color:'#f8d471',symbol:'♛',priority:'Gold priority'},
 {id:'platinum',name:'Platinum',min:10000,rate:2,color:'#bcb6ff',symbol:'✦',priority:'Premium priority'},
 {id:'diamond',name:'Diamond',min:25000,rate:3,color:'#62e5ff',symbol:'✧',priority:'VIP priority'}
];
export function normalizeTiers(value){
 if(!Array.isArray(value)||value.length!==5)return DEFAULT_TIERS.map(t=>({...t}));
 let previous=-1;
 const result=[];
 for(let i=0;i<5;i++){
  const t=value[i],min=Number(t?.min),rate=Number(t?.rate);
  if(!Number.isSafeInteger(min)||min<0||min<=previous||min>100000000||!Number.isFinite(rate)||rate<1||rate>10||i===0&&min!==0)return DEFAULT_TIERS.map(t=>({...t}));
  previous=min;result.push({...DEFAULT_TIERS[i],min,rate});
 }
 return result;
}
export function tierFor(total,tiers=DEFAULT_TIERS){return [...tiers].reverse().find(t=>total>=t.min)||tiers[0]}
export function lifetime(uid,balance=0,added=0,storage=localStorage){
 if(!uid)return 0;
 const key='mw-elite-lifetime-'+uid;
 let old=0,sum=0;
 try{
  old=Math.max(0,Number(storage.getItem(key))||0);
  const rows=JSON.parse(storage.getItem('mw-rcoin-history-'+uid)||'[]');
  if(Array.isArray(rows))sum=rows.reduce((s,r)=>s+Math.max(0,Number(r.amount)||0),0);
  const total=Math.max(old+Math.max(0,Number(added)||0),Math.max(0,Number(balance)||0),sum);
  storage.setItem(key,String(total));return total;
 }catch{return Math.max(old,Number(balance)||0,sum)}
}
export const fmt=n=>Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
