const productsData=[
{id:1,hi:'MYPODS CORE NB6',en:'MYPODS CORE NB6',price:980,mrp:1999,cat:'audio',tag:'50% OFF'},
{id:2,hi:'मोबाइल टेबल यूनिवर्सल स्टैंड',en:'Professional Mobile Table Universal Stand',price:599,mrp:999,cat:'charging',tag:'40% OFF'},
{id:3,hi:'COOLPODS BT',en:'COOLPODS BT',price:499,mrp:999,cat:'audio',tag:'50% OFF'},
{id:4,hi:'EVM 10000mAh मेगासेफ पावर बैंक',en:'EVM 10000mAh Megasafe Powerbank',price:1649,mrp:3999,cat:'power',tag:'58% OFF'}
];
let lang=localStorage.getItem('myworld-lang')==='en'?'en':'hi',cat='all';const $=id=>document.getElementById(id);
function shopArt(p){
const shapes={1:'<path d="M65 45 C25 80 35 155 100 155 S175 80 135 45" fill="none" stroke="#202938" stroke-width="12" stroke-linecap="round"/><rect x="54" y="35" width="17" height="49" rx="8" fill="#364152"/><rect x="129" y="35" width="17" height="49" rx="8" fill="#364152"/><path d="M63 35 Q45 10 33 25 M137 35 Q155 10 167 25" fill="none" stroke="#202938" stroke-width="3"/><ellipse cx="30" cy="25" rx="10" ry="7" fill="#202938"/><ellipse cx="170" cy="25" rx="10" ry="7" fill="#202938"/>',2:'<ellipse cx="100" cy="160" rx="63" ry="12" fill="#cbd5e1"/><rect x="42" y="148" width="116" height="12" rx="6" fill="#394555"/><path d="M100 150 L100 78 L120 65" stroke="#677487" stroke-width="15" fill="none" stroke-linecap="round"/><g transform="rotate(-15 100 65)"><rect x="64" y="12" width="72" height="110" rx="9" fill="#273444"/><rect x="70" y="19" width="60" height="92" rx="5" fill="#b9d5ee"/><path d="M60 115 H140" stroke="#677487" stroke-width="9" stroke-linecap="round"/></g>',3:'<rect x="43" y="85" width="114" height="73" rx="28" fill="#d5dce5" stroke="#8d9bad"/><path d="M43 105 H157" stroke="#a1adbc"/><g fill="#e8edf4" stroke="#8d9bad"><rect x="62" y="32" width="23" height="61" rx="11"/><ellipse cx="73" cy="35" rx="18" ry="15"/><rect x="115" y="32" width="23" height="61" rx="11"/><ellipse cx="127" cy="35" rx="18" ry="15"/></g>',4:'<rect x="54" y="15" width="92" height="150" rx="18" fill="#394555"/><circle cx="100" cy="75" r="29" fill="none" stroke="#a9b6c8" stroke-width="5"/><rect x="96" y="111" width="8" height="20" rx="4" fill="#a9b6c8"/>'};
const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180"><rect width="200" height="180" fill="#f8fafc"/>'+shapes[p.id]+'</svg>';
return '<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f8fafc"><img alt="'+p.en+' representative illustration" src="data:image/svg+xml,'+encodeURIComponent(svg)+'" style="width:100%;height:calc(100% - 20px);object-fit:contain"><small style="font-size:10px;color:#64748b">'+(lang==='hi'?'सांकेतिक चित्र':'Representative image')+'</small></div>'}
function render(){const q=$('search').value.trim().toLowerCase();const rows=productsData.filter(p=>(cat==='all'||p.cat===cat)&&(p[lang].toLowerCase().includes(q)||p.en.toLowerCase().includes(q))); $('products').innerHTML=rows.map(p=>`<article class="product"><div class="art"><span class="tag">${p.tag}</span>${shopArt(p)}</div><div class="pinfo"><b>${p[lang]}</b><small><s>₹${p.mrp.toLocaleString('en-IN')}</s></small><div class="pfoot"><span class="price">₹${p.price.toLocaleString('en-IN')}</span><a class="add" href="https://rajeshwardigitalsales.smartbiz.in/best-sellers" target="_blank" rel="noopener noreferrer">${lang==='hi'?'खरीदें ↗':'Buy ↗'}</a></div></div></article>`).join('')||(lang==='hi'?'<p>कोई प्रोडक्ट नहीं मिला</p>':'<p>No products found</p>')}
function pop(title,body){$('mt').textContent=title;$('mb').textContent=body;$('modal').showModal()}
const services={
hi:{privatechat:['Customer Private Chat — Coming Soon','यह सुविधा जल्द उपलब्ध होगी।'],recharge:['मोबाइल रिचार्ज — जल्द आ रहा है','यह सुविधा अधिकृत रिचार्ज पार्टनर जुड़ने के बाद उपलब्ध होगी।'],dth:['DTH और बिल — जल्द आ रहा है','यह सुविधा अभी निर्माणाधीन है।'],finance:['फाइनेंस — जल्द आ रहा है','वित्तीय सेवाएँ अधिकृत पार्टनर के माध्यम से शुरू होंगी।'],retailer:['रिटेलर पार्टनर — जल्द आ रहा है','रिटेलर रजिस्ट्रेशन और KYC सुविधा जल्द शुरू होगी।']},
en:{privatechat:['Customer Private Chat — Coming Soon','This feature is coming soon.'],recharge:['Mobile Recharge — Coming Soon','This service will be available after an authorized recharge partner is connected.'],dth:['DTH & Bills — Coming Soon','This service is under development.'],finance:['Finance — Coming Soon','Financial services will be offered through authorized partners.'],retailer:['Retailer Partner — Coming Soon','Retailer registration and KYC will be available soon.']}
};
document.querySelector('.services').addEventListener('click',e=>{const b=e.target.closest('[data-service]');if(b){if(b.dataset.service==='support'){$('help').scrollIntoView({behavior:'smooth'});return}if(b.dataset.service==='repair'){$('repair-dialog').showModal();return}const x=services[lang][b.dataset.service];pop(x[0],x[1])}});
$('search').addEventListener('input',render);document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-cat]').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');cat=b.dataset.cat;render()});
$('explore').onclick=()=>$('services').scrollIntoView({behavior:'smooth'});$('all').onclick=()=>{cat='all';document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('chosen',x.dataset.cat==='all'));$('search').value='';render()};
$('profile').onclick=()=>$('login-dialog').showModal();
document.querySelector('.partner button').onclick=()=>pop(...services[lang].retailer);
document.querySelector('.bottom').addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b)return;document.querySelectorAll('.bottom button').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(b.dataset.nav==='home')scrollTo({top:0,behavior:'smooth'});else if(b.dataset.nav==='shop')$('shop').scrollIntoView({behavior:'smooth'});else if(b.dataset.nav==='account')$('login-dialog').showModal();else window.open('https://rajeshwardigitalsales.smartbiz.in/','_blank','noopener,noreferrer')});

// Full bilingual interface. Translation affects visible copy, not phone numbers, prices or external URLs.
const translations={
'header .brand small':['Founded by Mr. Rahul Kumawat','Founded by Mr. Rahul Kumawat'],
'.hero label':['✦ आपका डिजिटल संसार','✦ YOUR DIGITAL WORLD'],
'.hero p':['रिचार्ज, शॉपिंग और रोज़मर्रा की डिजिटल सेवाएँ — एक ही जगह।','Recharge, shopping and everyday digital services — all in one place.'],
'#explore':['सेवाएँ देखें ↗','Explore services ↗'],
'.stats>div:nth-child(1) b':['तेज़ सेवाएँ','Quick access'],
'.stats>div:nth-child(1) small':['आसान एक्सेस','Easy to use'],
'.stats>div:nth-child(2) b':['सुरक्षित अनुभव','Secure experience'],
'.stats>div:nth-child(2) small':['विश्वसनीय प्लेटफॉर्म','Trusted platform'],
'.stats>div:nth-child(3) b':['एक ही प्लेटफॉर्म','One platform'],
'.stats>div:nth-child(3) small':['कई सुविधाएँ','Many services'],
'#services .heading label':['आपके लिए','MADE FOR YOU'],
'#services .heading h2':['हमारी सर्विसेज़','Our Services'],
'#services .heading>small':['अपनी जरूरत चुनें','Choose a service'],
'[data-service="recharge"] b':['मोबाइल रिचार्ज','Mobile Recharge'],
'[data-service="recharge"] small':['प्रीपेड / पोस्टपेड','Prepaid / Postpaid'],
'[data-service="dth"] b':['DTH और बिल','DTH & Bills'],
'[data-service="dth"] small':['टीवी और यूटिलिटी','TV & Utilities'],
'[data-service="finance"] b':['फाइनेंस','Finance'],
'[data-service="finance"] small':['वित्तीय सेवाएँ','Financial Services'],
'[data-service="retailer"] b':['रिटेलर बनें','Become a Retailer'],
'[data-service="retailer"] small':['बिज़नेस पार्टनर','Business Partner'],
'[data-service="repair"] b':['मोबाइल रिपेयरिंग','Mobile Repairing'],
'[data-service="repair"] small':['रिपेयरिंग रिक्वेस्ट भेजें','Send repair request'],
'[data-service="support"] b':['हेल्प सेंटर','Help Center'],
'[data-service="support"] small':['कॉल और ईमेल सपोर्ट','Call & Email Support'],
'#shop .heading label':['राजेश्वर डिजिटल सेल्स से खरीदें','SHOP FROM RAJESHWAR DIGITAL SALES'],
'#shop .heading h2':['चुनिंदा प्रोडक्ट्स','Featured Products'],
'#all':['सभी देखें ↗','View all ↗'],
'[data-cat="all"]':['सभी','All'],
'[data-cat="audio"]':['ऑडियो','Audio'],
'[data-cat="charging"]':['चार्जिंग','Charging'],
'[data-cat="power"]':['पावर','Power'],
'.shop-note':['प्रोडक्ट की उपलब्धता और अंतिम कीमत वेबसाइट पर जाँचें। खरीदारी के लिए {SHOP} पर जाएँ।','Check availability and final prices on the website. Shop at {SHOP}.'],
'#help .heading label':['हम आपकी सहायता के लिए हैं','WE ARE HERE TO HELP'],
'#help .heading h2':['सहायता और संपर्क','Help & Support'],
'.help-card>p':['किसी भी सहायता या जानकारी के लिए हमसे संपर्क करें।','Contact us for help or information.'],
'.contact-row:nth-of-type(1) b':['कॉल सपोर्ट','Call Support'],
'.contact-row:nth-of-type(2) b':['व्हाट्सऐप चैट','WhatsApp Chat'],
'.contact-row:nth-of-type(2) small':['सीधे WhatsApp पर सहायता लें','Chat with us on WhatsApp'],
'.contact-row:nth-of-type(3) b':['ईमेल सपोर्ट','Email Support'],
'.contact-row:nth-of-type(4) b':['दूसरा ईमेल','Alternate Email'],
'.partner label':['MY WORLD के साथ आगे बढ़ें','GROW WITH MY WORLD'],
'.partner h2':['हमारे रिटेलर पार्टनर बनें','Become a Retail Partner'],
'.partner p':['रिटेलर सुविधा जल्द शुरू होगी।','Retailer services are coming soon.'],
'#about .heading label':['संस्थापक के बारे में','ABOUT THE FOUNDER'],
'#about .heading h2':['हमारे बारे में','About Us'],
'.founder-tag':['संस्थापक','FOUNDER'],
'.about-copy>p:first-of-type':['राजेश्वर मोबाइल पिछले पाँच वर्षों से ई-कॉमर्स क्षेत्र में सक्रिय है और निकट भविष्य में अपना प्लेटफॉर्म शुरू करने का लक्ष्य रखता है। श्री राहुल कुमावत के नेतृत्व में कंपनी ऑफलाइन, ऑनलाइन और गेमिंग—तीन क्षेत्रों में काम करती है।','Rajeshwar Mobile has been active in the e-commerce sector for the past five years and aims to launch its own platform in the near future. The company operates across three categories—offline, online, and gaming platforms—under the strategic leadership of Mr. Rahul Kumawat.'],
'.note':['नोट: MY WORLD पर शॉपिंग के लिए Rajeshwar Digital Sales की लाइव वेबसाइट खुलती है। रिचार्ज, बिल भुगतान, फाइनेंस और अन्य सेवाएँ अधिकृत पार्टनर और सुरक्षित सिस्टम जुड़ने के बाद शुरू होंगी।','Note: Shopping opens the live Rajeshwar Digital Sales website. Recharge, bill payment, finance and other services will launch after authorized partners and secure systems are connected.'],
'[data-nav="home"] small':['होम','Home'],
'[data-nav="shop"] small':['शॉपिंग','Shopping'],
'[data-nav="orders"] small':['ऑर्डर','Orders'],
'[data-nav="account"] small':['अकाउंट','Account'],
'#modal .ok':['समझ गया','Got it'],
'#mw-retailer-dashboard small':['जल्द आ रहा है','Coming Soon'],
'#mw-commission-chart small':['जल्द आ रहा है','Coming Soon']
};
Object.assign(translations,{"a.service-link[href=\"./game.html\"] b":["खेल","Game"],"a.service-link[href=\"./game.html\"] small":["खेल चुनें","Explore options"],"a.service-link[href=\"./explore-ahmedabad.html\"] b":["भारत भ्रमण","Explore India"],"a.service-link[href=\"./explore-ahmedabad.html\"] small":["गुजरात • राजस्थान • तस्वीरें • स्थान","Gujarat • Rajasthan • Photos • Location"],"a.service-link[href=\"./learning.html\"] b":["शिक्षा","Learning"],"a.service-link[href=\"./learning.html\"] small":["पाठ्यक्रम • श्रव्य पाठ • अभ्यास","Courses • Audio • Practice"],"a.service-link[href=\"./social-zone.html\"] b":["सामाजिक सुविधाएँ","Social Tools"],"a.service-link[href=\"./social-zone.html\"] small":["MYGRAM • संदेश साझा करें","MYGRAM • Message Sharing"],"a.service-link[href=\"./business-tools.html\"] b":["व्यापार","Business"],"a.service-link[href=\"./business-tools.html\"] small":["व्यापारिक सुविधाएँ","Business tools"],"a.service-link[href=\"./government-zone.html\"] b":["सरकारी सेवाएँ","Government"],"a.service-link[href=\"./government-zone.html\"] small":["सरकारी आवास","Govt Housing"],"a.service-link[href=\"./creative-zone.html\"] b":["रचनात्मक कार्य","Creative"],"a.service-link[href=\"./creative-zone.html\"] small":["3 विकल्प","3 options"],"a.service-link[href=\"./kg-price-calculator.html\"] b":["गणक","Calculator"],"a.service-link[href=\"./kg-price-calculator.html\"] small":["किलो • रुपये • सेमी • किमी • इकाई परिवर्तन","KG • ₹ • cm • km • Unit Converter"],"a.service-link[href=\"./service-zone.html\"] b":["सेवाएँ","Service"],"a.service-link[href=\"./service-zone.html\"] small":["9 विकल्प","9 options"]," .mw-clean-brand p":["आपका संसार, एक ऐप","Your World, One App"],"#mygram-home small":["संदेश और पोस्ट साझा करें","Message Sharing & Feed"],"#mw-history h2":["मेरा इतिहास","My History"],"#mw-history p":["इस डिवाइस पर खोली गई सेवाएँ","Services opened on this device"],"#mw-clear":["इतिहास मिटाएँ","Clear History"],"#mw-close":["बंद करें","Close"],"#mw-search-dialog h2":["MY WORLD में खोजें","Search MY WORLD"],"#pinned-favorites label":["त्वरित पहुँच","QUICK ACCESS"],"#pinned-favorites h2":["📌 पसंदीदा श्रेणियाँ","📌 Pinned Categories"],"#pinned-favorites .heading>small":["आपकी पसंद सबसे ऊपर","Your favorites first"],".mw-creator-nav small":["निर्माता केंद्र","Creator Studio"],".mw-access summary":["सुगम्यता और आवाज़ मार्गदर्शन","Accessibility & Voice Guide"],"#mw-voice-test":["आवाज़ जाँचें","Test Voice"],"label[for='mw-voice-lang']":["आवाज़ की भाषा","Voice language"],"label[for='mw-app-language']":["🌐 भाषा चुनें","🌐 Select Language"],"#mode-login":["प्रवेश","Login"],"#mode-register":["पंजीकरण","Register"],"label[for='account-name']":["पूरा नाम","Full name"],"label[for='account-phone']":["मोबाइल नंबर (वैकल्पिक)","Mobile number (optional)"],"label[for='account-email']":["ईमेल पता","Email address"],"label[for='account-password']":["गुप्त शब्द","Password"],"#account-reset":["गुप्त शब्द भूल गए?","Forgot password?"],"#account-logout":["बाहर निकलें","Logout"],"#account-verify":["सत्यापन ईमेल भेजें","Send verification email"],"#account-refresh":["सत्यापन स्थिति जाँचें","Refresh verification status"],".account-otp":["मोबाइल सत्यापन · जल्द उपलब्ध","Mobile OTP · Coming Soon"],".account-or span":["या","or"],"#mw-theme-dialog h2":["मेरी तस्वीर की थीम","My Photo Theme"],"label[for='mw-theme-file']":["पृष्ठभूमि की तस्वीर चुनें","Choose your background photo"],"#mw-theme-reset":["मूल थीम","Default Theme"],"#mw-theme-close":["बंद करें","Close"],".repair-eyebrow":["MY WORLD मरम्मत सेवा","MY WORLD REPAIR SERVICE"]});
function setLanguage(next){
if(!['hi','en'].includes(next))return;lang=next;localStorage.setItem('myworld-lang',next);document.documentElement.lang=next;
$('lang').textContent=next==='hi'?'हिंदी / EN':'English / HI';
$('install').textContent=next==='hi'?'ऐप इंस्टॉल करें':'Install App';
if(document.querySelector('.hero h1'))document.querySelector('.hero h1').innerHTML=next==='hi'?'सब कुछ अब<br><em>MY WORLD</em> में':'Everything in<br><em>MY WORLD</em>';
for(const [selector,values] of Object.entries(translations)){
const el=document.querySelector(selector);if(!el)continue;
const value=values[next==='hi'?0:1];
if(selector==='.shop-note'){el.innerHTML=value.replace('{SHOP}','<a href="https://rajeshwardigitalsales.smartbiz.in/" target="_blank" rel="noopener noreferrer">Rajeshwar Digital Sales</a>')}
else el.textContent=value;
}
document.querySelectorAll('.soon').forEach(el=>el.textContent=next==='hi'?'जल्द आ रहा है':'COMING SOON');
document.querySelector('.partner button').textContent=next==='hi'?'जल्द आ रहा है':'COMING SOON';
$('search').placeholder=next==='hi'?'प्रोडक्ट खोजें...':'Search products...';
translateRepair();
const direct={'#mw-customer-id':['MY WORLD पहचान','MY WORLD ID'],'#mw-retailer-dashboard':['विक्रेता केंद्र','Retailer Dashboard'],'#mw-commission-chart':['कमीशन सूची','Commission Chart'],'.mw-search-launch':['सेवाएँ और सुविधाएँ खोजें','Search services, tools & more'],'.mw-quick a:nth-child(1)':['मोबाइल मरम्मत','Mobile Repair'],'.mw-quick a:nth-child(2)':['पैन सेवा','PAN Service'],'.mw-quick a:nth-child(3)':['बिल बनाएँ','Smart Billing'],'.mw-quick a:nth-child(4)':['खरीदारी','Shopping'],'.mw-theme-setting':['स्वचालित थीम बदलाव (2 मिनट)','Auto Theme Change (2 min)']};
for(const [s,v] of Object.entries(direct)){const el=document.querySelector(s);if(!el)continue;const n=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(n)n.textContent=v[next==='hi'?0:1]+' ';}
$('mw-search-input').placeholder=next==='hi'?'खेल, सेवाएँ, पाठ्यक्रम खोजें...':'Search games, services, courses...';
const picker=$('mw-app-language');if(picker)picker.value=next;
render();window.dispatchEvent(new CustomEvent('myworld-language-change',{detail:{lang:next}}));
}
$('lang').onclick=()=>setLanguage(lang==='hi'?'en':'hi');
const repairTexts={
hi:{title:'मोबाइल रिपेयरिंग सर्विस',intro:'अपनी जानकारी भरें। रिक्वेस्ट WhatsApp पर भेजी जाएगी।',name:'ग्राहक का नाम *',phone:'मोबाइल नंबर *',address:'पूरा पता *',model:'मोबाइल कंपनी / मॉडल',problem:'मोबाइल में क्या समस्या है? *',consent:'मैं अपनी दी गई जानकारी रिपेयरिंग सहायता के लिए WhatsApp पर भेजने की सहमति देता/देती हूँ।',note:'आपकी जानकारी इस वेबसाइट पर सेव नहीं होगी। WhatsApp खुलने के बाद Send दबाना होगा।',submit:'WhatsApp पर रिक्वेस्ट भेजें ↗',phonePlaceholder:'10 अंकों का नंबर',modelPlaceholder:'जैसे Samsung A15'},
en:{title:'Mobile Repairing Service',intro:'Enter your details to prepare a repair request for WhatsApp.',name:'Customer name *',phone:'Mobile number *',address:'Full address *',model:'Phone brand / model',problem:'Describe the phone problem *',consent:'I agree to share the information I entered through WhatsApp for repair support.',note:'This website does not save your details. You must tap Send after WhatsApp opens.',submit:'Send request on WhatsApp ↗',phonePlaceholder:'10-digit number',modelPlaceholder:'e.g. Samsung A15'}
};
function translateRepair(){
const t=repairTexts[lang];
for(const [key,id] of Object.entries({title:'repair-title',intro:'repair-intro',name:'repair-name-label',phone:'repair-phone-label',address:'repair-address-label',model:'repair-model-label',problem:'repair-problem-label',consent:'repair-consent-label',note:'repair-note',submit:'repair-submit'}))$(id).textContent=t[key];
$('repair-phone').placeholder=t.phonePlaceholder;$('repair-model').placeholder=t.modelPlaceholder;
}
setLanguage(lang);
$('close-repair').onclick=()=>$('repair-dialog').close();
$('repair-form').addEventListener('submit',e=>{
e.preventDefault();
const form=e.currentTarget;if(!form.reportValidity())return;
const name=$('repair-name').value.trim(),phone=$('repair-phone').value.trim(),address=$('repair-address').value.trim(),model=$('repair-model').value.trim(),problem=$('repair-problem').value.trim();
if(!name||!/^[6-9][0-9]{9}$/.test(phone)||!address||!problem||!$('repair-consent').checked)return;
const message=['MY WORLD - Mobile Repair Request','Customer Name: '+name,'Mobile Number: '+phone,'Address: '+address,'Phone Model: '+(model||'Not specified'),'Problem: '+problem].join('\n');
const url='https://wa.me/917572805685?text='+encodeURIComponent(message);
const opened=window.open(url,'_blank','noopener,noreferrer');
if(!opened)window.location.href=url;
});

if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  const sw=navigator.serviceWorker;
  let previous=sw.controller, pending=false, reloading=false, lastActivity=Date.now(), reg, checking=false;
  function safeReload(){
    if(!pending||reloading||document.hidden||Date.now()-lastActivity<15000||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select,[contenteditable=true]'))return;
    reloading=true;location.reload();
  }
  for(const event of ['pointerdown','keydown','input','touchstart'])addEventListener(event,()=>{lastActivity=Date.now()},{passive:true});
  sw.addEventListener('controllerchange',()=>{const next=sw.controller;if(previous&&next&&previous!==next){pending=true;}previous=next;});
  async function checkUpdate(){if(!reg||checking||!navigator.onLine)return;checking=true;try{await reg.update()}catch{}finally{checking=false}}
  async function start(){try{reg=await sw.register('./sw.js',{updateViaCache:'none'});await checkUpdate()}catch{}}
  if(document.readyState==='complete')start();else addEventListener('load',start,{once:true});
  setInterval(()=>{if(!document.hidden)checkUpdate()},60000);
  setInterval(safeReload,3000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkUpdate();safeReload()}});
  addEventListener('online',checkUpdate);
  addEventListener('pageshow',checkUpdate);
}
const installButton=$('install'),displayMode=window.matchMedia('(display-mode: standalone)');
let installComplete=false,installBusy=false,installWaitTimer;
const installDialog=document.createElement('dialog');
installDialog.id='mw-direct-install';
installDialog.innerHTML='<form method="dialog"><button class="x" aria-label="Close">×</button><label>MY WORLD</label><h2 id="mw-install-title"></h2><p id="mw-install-status" role="status" aria-live="polite"></p><button id="mw-install-confirm" type="button" class="ok" hidden>Install App</button><button class="ok" type="submit" id="mw-install-close">Close</button></form>';
document.body.appendChild(installDialog);
const installStatus=$('mw-install-status'),installConfirm=$('mw-install-confirm');
function mwIsInstalled(){return installComplete||displayMode.matches||navigator.standalone===true}
function mwUpdateInstall(){
  installButton.hidden=mwIsInstalled();
  if(mwIsInstalled()&&installDialog.open)installDialog.close();
}
function mwInstallCopy(hi,en){return lang==='hi'?hi:en}
function mwNativeReady(){return !!window.mwInstallEvent||typeof navigator.install==='function'}
function mwShowInstallHelp(message,waiting=false){
  clearTimeout(installWaitTimer);
  $('mw-install-title').textContent=mwInstallCopy('MY WORLD ऐप इंस्टॉल करें','Install MY WORLD');
  $('mw-install-close').textContent=mwInstallCopy('बंद करें','Close');
  installConfirm.textContent=mwInstallCopy('ऐप इंस्टॉल करें','Install App');
  installStatus.textContent=message;
  installConfirm.hidden=!mwNativeReady();
  if(!installDialog.open)installDialog.showModal();
  if(waiting)installWaitTimer=setTimeout(()=>{
    if(installDialog.open&&!mwNativeReady())installStatus.textContent=mwInstallCopy('इंस्टॉल की अनुमति अभी नहीं मिली। Chrome अपडेट करके इस पेज को सामान्य टैब में खोलें। अगर पहले से ऐप इंस्टॉल है, तो होम स्क्रीन से MY WORLD खोलें।','Installation is not ready yet. Update Chrome and open this page in a regular tab. If MY WORLD is already installed, open it from your home screen or apps.');
  },35000);
}
mwUpdateInstall();
displayMode.addEventListener?.('change',mwUpdateInstall);
window.addEventListener('beforeinstallprompt',()=>{
  if(installDialog.open){
    clearTimeout(installWaitTimer);
    installStatus.textContent=mwInstallCopy('ऐप तैयार है। नीचे इंस्टॉल बटन दबाएँ।','MY WORLD is ready. Tap Install App below.');
    installConfirm.hidden=false;
  }
});
window.addEventListener('appinstalled',()=>{installComplete=true;window.mwInstallEvent=null;mwUpdateInstall()});
installDialog.addEventListener('close',()=>clearTimeout(installWaitTimer));
async function mwDirectInstall(){
  if(mwIsInstalled()||installBusy)return;
  const prompt=window.mwInstallEvent;
  const modern=typeof navigator.install==='function';
  if(prompt||modern){
    installBusy=true;
    installButton.disabled=installConfirm.disabled=true;
    if(installDialog.open)installDialog.close();
    try{
      // Use the captured browser prompt on older browsers, or the Web Install API
      // directly in the user's click handler when there is no captured event.
      if(prompt){
        window.mwInstallEvent=null;
        await prompt.prompt();
        const choice=await prompt.userChoice;
        if(choice.outcome==='accepted'){installComplete=true;mwUpdateInstall()}
      }else{
        await navigator.install();
        installComplete=true;mwUpdateInstall();
      }
    }catch(error){
      if(error?.name!=='AbortError')mwShowInstallHelp(mwInstallCopy('ब्राउज़र ने अभी इंस्टॉल की अनुमति नहीं दी। Chrome का नवीनतम संस्करण और सामान्य टैब इस्तेमाल करें।','The browser has not allowed installation. Update Chrome and use a regular tab.'),false);
    }finally{installBusy=false;installButton.disabled=installConfirm.disabled=false}
    return;
  }
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const embedded=/; wv\)|FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent);
  if(ios)mwShowInstallHelp(mwInstallCopy('iPhone में Safari की Share सुविधा से Add to Home Screen चुनें। सीधे वेबसाइट से इंस्टॉल करने का विकल्प iOS पर उपलब्ध नहीं है।','On iPhone use Safari Share, then Add to Home Screen. iOS does not offer direct web installation.'));
  else if(embedded)mwShowInstallHelp(mwInstallCopy('यह लिंक ऐप के अंदर खुले ब्राउज़र में है। इसे सामान्य Chrome टैब में खोलकर Install App दबाएँ।','This is an in-app browser. Open this website in a regular Chrome tab and tap Install App.'));
  else mwShowInstallHelp(mwInstallCopy('इंस्टॉलेशन तैयार हो रहा है। पहली बार Chrome को अनुमति देने में लगभग 30 सेकंड लग सकते हैं। पेज खुला रखें; तैयार होते ही यहाँ इंस्टॉल बटन दिखाई देगा।','Getting installation ready. Chrome may require about 30 seconds of first-time engagement. Keep this page open; the install button will appear here when ready.'),true);
}
installButton.addEventListener('click',mwDirectInstall);
installConfirm.addEventListener('click',mwDirectInstall);

// Informational RCoin value calculator. No wallet balance or issuance is simulated.
const rcoinInput=document.getElementById('rcoin-input');
if(rcoinInput){const updateRCoin=()=>{const raw=Number(rcoinInput.value);const count=Number.isFinite(raw)?Math.max(0,Math.floor(raw)):0;document.getElementById('rcoin-value').textContent='₹'+(count*0.015).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})};rcoinInput.addEventListener('input',updateRCoin);updateRCoin()}
