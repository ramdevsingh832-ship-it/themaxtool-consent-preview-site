const $=id=>document.getElementById(id);
const tools=[
['PDF Editor','PDF','✍️','Edit existing text, sign, whiteout & highlight PDF','pdfedit','./pdf-editor.html'],
['Passport Photo Maker','Image','🪪','Single form photo + 4x6 & A4 print sheets (6–30)','passport','./passport-photo-maker.html'],
['Image Compressor','Image','🗜️','Compress images to 20KB, 50KB, 100KB or 200KB','compress','./image-compressor.html'],
['Signature Resizer','Image','🖋️','Resize exam signature with live preview','signature','./signature-resizer.html'],
['PDF Merge','PDF','📑','Combine multiple PDF files into one','pdfmerge','./pdf-merge.html'],
['PDF Split','PDF','✂️','Extract specific pages from a PDF','pdfsplit','./pdf-split.html'],
['PDF Rotate','PDF','🔄','Rotate PDF pages 90°, 180° or 270°','pdfrotate','./pdf-rotate.html'],
['PDF Page to JPG','PDF','🖼','Convert every PDF page to separate JPG images','pdftojpg','./pdf-to-jpg.html'],
['JPG / PNG to PDF','PDF','📄','Convert images into a single PDF','imgtopdf','./image-to-pdf.html'],
['GST Calculator','Finance','₹','CGST, SGST & IGST calculation','gst','./gst-calculator.html'],
['EMI Calculator','Finance','🏦','Monthly loan EMI & interest chart','emi','./emi-calculator.html'],
['SIP Calculator','Finance','📈','Mutual fund wealth & return estimate','sip','./sip-calculator.html'],
['FD Calculator','Finance','💰','Fixed deposit maturity & interest','fd','./fd-calculator.html'],
['RD Calculator','Finance','🗓️','Recurring deposit maturity estimate','rd','./rd-calculator.html'],
['In-hand Salary','Finance','💼','Estimate take-home after the monthly deductions you enter','salary','./in-hand-salary-calculator.html'],
['Profit, Loss & Discount','Finance','📊','Selling price, margin & discount','profit','./profit-loss-calculator.html'],
['Number to Words (INR)','Finance','🔢','Invoice-style Rupees in words','wordsnum','./number-to-words.html'],
['Image Resizer','Image','📐','Resize image by exact width & height','resize','./image-resizer.html'],
['JPG ↔ PNG Converter','Image','🔁','Convert image format with live preview','convert','./image-format-converter.html'],
['Attendance Calculator','Student','🎓','Check 75% attendance & bunk status','attendance','./attendance-calculator.html'],
['CGPA to Percentage','Student','📋','Convert university CGPA to % marks','cgpa','./cgpa-to-percentage.html'],
['Percentage Calculator','Student','％','Calculate one value as a percentage of another','percent','./percentage-calculator.html'],
['Age Calculator','Student','🎂','Exact age in years, months & days','age','./age-calculator.html'],
['WhatsApp Link Maker','Developer','💬','Create direct wa.me chat link + QR','whatsapp','./whatsapp-link-maker.html'],
['QR Code Generator','Developer','▦','Create QR codes from URL or text','qr','./qr-code-generator.html'],
['Unit Converter','Developer','↔','Convert kg, km, cm, °C/°F & tonnes','unit','./unit-converter.html'],
['JSON Formatter','Developer','{}','Format JSON and check its syntax','json','./json.html'],
['Base64 Encoder / Decoder','Developer','⇄','Encode and decode Base64 strings','base64','./base64-encoder-decoder.html'],
['URL Encoder / Decoder','Developer','🔗','Safely encode or decode web URLs','url','./url-encoder-decoder.html'],
['Color Picker','Developer','🎨','Pick color & copy HEX code live','color','./color-picker.html'],
['Password Generator','Developer','🔐','Generate strong random passwords','password','./password-generator.html'],
['Word Counter','Developer','T','Live words, characters & reading time','words','./word-counter.html']
];const cats=['All','PDF','Image','Finance','Student','Developer'];
const hiCats={All:'सभी',PDF:'PDF',Image:'इमेज',Finance:'फाइनेंस',Student:'स्टूडेंट',Developer:'डेवलपर'};
const hiTools={
pdfedit:['PDF एडिटर','PDF में टेक्स्ट जोड़ें या संपादित करें, साइन करें और हाइलाइट करें'],
passport:['पासपोर्ट फोटो मेकर','फॉर्म फोटो और 4x6 या A4 प्रिंट शीट बनाएं'],
compress:['इमेज कंप्रेसर','फोटो को 20KB, 50KB, 100KB या 200KB लक्ष्य तक छोटा करें'],
signature:['सिग्नेचर रिसाइज़र','परीक्षा फॉर्म के लिए सिग्नेचर का आकार बदलें'],
pdfmerge:['PDF मर्ज','कई PDF फाइलों को एक फाइल में जोड़ें'],
pdfsplit:['PDF स्प्लिट','PDF से चुने हुए पेज निकालें'],
pdfrotate:['PDF रोटेट','PDF पेज को 90°, 180° या 270° घुमाएं'],
pdftojpg:['PDF पेज से JPG','PDF के सभी पेज अलग-अलग JPG इमेज में बदलें'],
imgtopdf:['JPG / PNG से PDF','इमेज को एक PDF फाइल में बदलें'],
gst:['GST कैलकुलेटर','CGST, SGST और IGST की गणना'],
emi:['EMI कैलकुलेटर','लोन की मासिक किस्त और ब्याज का अनुमान'],
sip:['SIP कैलकुलेटर','निवेश की अनुमानित वैल्यू और रिटर्न'],
fd:['FD कैलकुलेटर','फिक्स्ड डिपॉजिट की मैच्योरिटी और ब्याज'],
rd:['RD कैलकुलेटर','रिकरिंग डिपॉजिट की मैच्योरिटी का अनुमान'],
salary:['इन-हैंड सैलरी','आपकी दर्ज की गई मासिक कटौतियों के बाद टेक-होम अनुमान'],
profit:['लाभ, हानि और छूट','सेलिंग प्राइस, मार्जिन और डिस्काउंट'],
wordsnum:['नंबर से शब्द (INR)','रुपये की राशि को शब्दों में बदलें'],
resize:['इमेज रिसाइज़र','इमेज की चौड़ाई और ऊंचाई बदलें'],
convert:['JPG ↔ PNG कन्वर्टर','इमेज फॉर्मेट बदलें'],
attendance:['अटेंडेंस कैलकुलेटर','75% अटेंडेंस और बाकी क्लास का हिसाब'],
cgpa:['CGPA से प्रतिशत','CGPA को प्रतिशत में बदलें'],
percent:['प्रतिशत कैलकुलेटर','एक मान का दूसरे मान के मुकाबले प्रतिशत निकालें'],
age:['उम्र कैलकुलेटर','साल, महीने और दिन में सटीक उम्र'],
whatsapp:['WhatsApp लिंक मेकर','सीधा wa.me चैट लिंक और QR बनाएं'],
qr:['QR कोड जनरेटर','URL या टेक्स्ट से QR कोड बनाएं'],
unit:['यूनिट कन्वर्टर','kg, km, cm, तापमान और टन बदलें'],
json:['JSON फॉर्मेटर','JSON को फॉर्मेट करें और सिंटैक्स जांचें'],
base64:['Base64 एनकोडर / डिकोडर','Base64 टेक्स्ट को एनकोड या डिकोड करें'],
url:['URL एनकोडर / डिकोडर','URL टेक्स्ट को एनकोड या डिकोड करें'],
color:['कलर पिकर','रंग चुनें और HEX कोड कॉपी करें'],
password:['पासवर्ड जनरेटर','मजबूत रैंडम पासवर्ड बनाएं'],
words:['वर्ड काउंटर','शब्द, अक्षर और पढ़ने का अनुमानित समय']
};
function toolName(t){return currentLang==='hi'?(hiTools[t[4]]?.[0]||t[0]):t[0]}
function toolDesc(t){return currentLang==='hi'?(hiTools[t[4]]?.[1]||t[3]):t[3]}

let current='',active='All',favs=JSON.parse(localStorage.getItem('tmt-favs')||'[]'),recent=JSON.parse(localStorage.getItem('tmt-recent')||'[]'),selectedFiles=[],latestBlob=null,latestFilename='themaxtool-output',libsLoaded=false,currentLang=localStorage.getItem('tmt-lang')==='hi'?'hi':'en';

function renderRecent(){const wrap=$('recentWrap'),valid=recent.map(id=>tools.find(t=>t[4]===id)).filter(Boolean).slice(0,5);if(!valid.length){wrap.classList.add('hidden');return}wrap.classList.remove('hidden');wrap.innerHTML=`<span style="font-size:12px;color:var(--muted);align-self:center;font-weight:700">${currentLang==='hi'?'🕒 हाल ही में:':'🕒 Recent:'}</span>`+valid.map(t=>`<a class="recent-pill" href="${t[5]}" aria-label="Open ${toolName(t)}">${t[2]} ${toolName(t)}</a>`).join('')}

function render(){
  $('cats').innerHTML=cats.map(c=>`<button class="cat ${active===c?'active':''}" data-cat="${c}">${currentLang==='hi'?(hiCats[c]||c):c}</button>`).join('')+`<button class="cat ${active==='Favorites'?'active':''}" data-cat="Favorites">${currentLang==='hi'?'★ पसंदीदा':'★ Favorites'} (${favs.length})</button>`;
  const q=$('search').value.toLowerCase().trim();
  const matches=t=>(t.join(' ')+' '+toolName(t)+' '+toolDesc(t)).toLowerCase().includes(q);
  const list=tools.filter(t=>(active==='All'||(active==='Favorites'?favs.includes(t[4]):t[1]===active))&&matches(t));
  const makeCard=t=>{const isFav=favs.includes(t[4]);return `<div class="card ${current===t[4]?'active-card':''}" data-id="${t[4]}"><a class="card-link" href="${t[5]}" aria-label="Open ${toolName(t)}"><div class="ico">${t[2]}</div><h3>${toolName(t)}</h3><p>${toolDesc(t)}</p><span class="tag">${currentLang==='hi'?'पूरा पेज खोलें →':'Open full page →'}</span></a><button class="star-btn ${isFav?'starred':''}" data-fav="${t[4]}" aria-label="Toggle favourite">${isFav?'★':'☆'}</button></div>`};
  const popularIds=['pdfedit','passport','compress','gst','emi'];
  const popularList=popularIds.map(id=>tools.find(t=>t[4]===id)).filter(Boolean);
  $('popularGrid').innerHTML=popularList.map(makeCard).join('');
  $('popularSection').classList.toggle('hidden',active!=='All'||q.length>0);
  if(active==='All'&&!q){
    const order=['PDF','Image','Finance','Student','Developer'];
    const groupNames=currentLang==='hi'?{PDF:'PDF टूल्स',Image:'इमेज टूल्स',Finance:'फाइनेंस टूल्स',Student:'स्टूडेंट टूल्स',Developer:'डेवलपर टूल्स'}:{};
    $('toolGroups').innerHTML=order.map(cat=>{const items=list.filter(t=>t[1]===cat);return items.length?`<div class="tool-group"><div class="head"><div><h2>${groupNames[cat]||cat+' Tools'}</h2></div></div><div class="grid">${items.map(makeCard).join('')}</div></div>`:''}).join('');
  }else{
    $('toolGroups').innerHTML=list.length?`<div class="grid">${list.map(makeCard).join('')}</div>`:'';
  }
  $('empty').classList.toggle('hidden',!(q.length>0&&list.length===0));
  renderRecent();
}
function handleFavouriteClick(e){
  const fb=e.target.closest('[data-fav]');
  if(fb){
    e.preventDefault();e.stopPropagation();
    const id=fb.dataset.fav;
    favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];
    localStorage.setItem('tmt-favs',JSON.stringify(favs));
    render();
    return;
  }
}
$('popularGrid').onclick=handleFavouriteClick;
$('toolGroups').onclick=handleFavouriteClick;
function trackRecentTool(e){
 const link=e.target.closest('.card-link, .recent-pill');
 if(!link)return;
 const href=link.getAttribute('href');
 const tool=tools.find(t=>t[5]===href);
 if(!tool)return;
 recent=[tool[4],...recent.filter(id=>id!==tool[4])].slice(0,5);
 localStorage.setItem('tmt-recent',JSON.stringify(recent));
}
$('popularGrid').addEventListener('click',trackRecentTool);
$('toolGroups').addEventListener('click',trackRecentTool);
$('recentWrap').addEventListener('click',trackRecentTool);
$('cats').onclick=e=>{let b=e.target.closest('[data-cat]');if(b){active=b.dataset.cat;render()}};

/* Favourite clicks are handled by the delegated listeners on popularGrid and toolGroups. */
$('search').addEventListener('input',()=>{active='All';render()});$('searchbtn').addEventListener('click',()=>{active='All';render()});document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{$('search').value=b.dataset.q;active='All';render()});
$('year').textContent=new Date().getFullYear();
$('theme').onclick=()=>{
  const d=document.documentElement.dataset.theme==='dark'?'':'dark';
  document.documentElement.dataset.theme=d;localStorage.setItem('tmt-theme',d);
};
if(localStorage.getItem('tmt-theme')==='dark')document.documentElement.dataset.theme='dark';

function applyLanguage(){
  const hi=currentLang==='hi';
  $('lang').value=currentLang;
  $('eyebrow').textContent=hi?'🇮🇳 भारत के लिए उपयोगी टूल्स। दुनिया भर में आसान इस्तेमाल।':'🇮🇳 Made for India. Ready for the world.';
  $('headline').innerHTML=hi?'रोज़मर्रा के टूल्स।<br><span class="grad">अब सबके लिए बेहद आसान।</span>':'Everyday tools.<br><span class="grad">Made simple for everyone.</span>';
  $('subhead').textContent=hi?'भारतीय परीक्षा फॉर्म के लिए फोटो और सिग्नेचर तैयार करें, सरकारी पोर्टल की फाइल सीमाओं के अनुसार इमेज बदलें और GST या लोन EMI का अनुमान लगाएं।':'Prepare photos and signatures for Indian exam forms, adjust images for government portal limits, and estimate GST or loan EMIs before you apply.';
  $('search').placeholder=hi?`${tools.length} टूल्स खोजें — PDF, फोटो, GST, इमेज, अटेंडेंस...`:`Search ${tools.length} tools — PDF, Photo, GST, Image, Attendance...`;
  $('searchbtn').textContent=hi?'खोजें':'Search';
  $('popular').textContent=hi?'सभी टूल्स देखें':'Explore all tools';
  $('popularToolsHeading').textContent=hi?'लोकप्रिय टूल्स':'Popular tools';
  $('popularToolsSubheading').textContent=hi?'रोज़मर्रा के उपयोगी टूल्स तक तुरंत पहुँच।':'Quick access to useful everyday tools.';
  const trust=document.querySelector('.trust');if(trust)trust.innerHTML=hi?'<span><b>✓</b> PDF एडिटिंग टूल्स</span><span><b>✓</b> पासपोर्ट प्रिंट शीट</span><span><b>✓</b> मुफ्त टूल्स</span><span><b>✓</b> ब्राउज़र में फाइल प्रोसेसिंग</span>':'<span><b>✓</b> PDF editing tools</span><span><b>✓</b> Passport print sheets</span><span><b>✓</b> Free tools</span><span><b>✓</b> Browser-based file processing</span>';
  render();
}
$('lang').onchange=e=>{currentLang=e.target.value;localStorage.setItem('tmt-lang',currentLang);applyLanguage()};

applyLanguage();
const startTool=new URLSearchParams(location.search).get('tool');
if(startTool){
  const legacyTool=tools.find(t=>t[4]===startTool);
  if(legacyTool&&legacyTool[5])location.replace(new URL(legacyTool[5],location.href).href);
  else if(startTool==='pdfedit')location.replace(new URL('./pdf-editor.html',location.href).href);
}
