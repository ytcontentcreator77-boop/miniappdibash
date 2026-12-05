import { render } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import "./styles.css";

declare global { interface Window { Telegram?: { WebApp?: any } } }

const tg = window.Telegram?.WebApp;
const languages = [
["af","Afrikaans"],["sq","Albanian"],["am","Amharic"],["ar","Arabic"],["hy","Armenian"],["az","Azerbaijani"],["eu","Basque"],["be","Belarusian"],["bn","Bengali"],["bs","Bosnian"],["bg","Bulgarian"],["my","Burmese"],["ca","Catalan"],["zh","Chinese"],["hr","Croatian"],["cs","Czech"],["da","Danish"],["nl","Dutch"],["en","English"],["et","Estonian"],["tl","Filipino"],["fi","Finnish"],["fr","French"],["gl","Galician"],["ka","Georgian"],["de","German"],["el","Greek"],["gu","Gujarati"],["ht","Haitian Creole"],["ha","Hausa"],["he","Hebrew"],["hi","Hindi"],["hu","Hungarian"],["is","Icelandic"],["ig","Igbo"],["id","Indonesian"],["ga","Irish"],["it","Italian"],["ja","Japanese"],["jv","Javanese"],["kn","Kannada"],["kk","Kazakh"],["km","Khmer"],["ko","Korean"],["ku","Kurdish"],["ky","Kyrgyz"],["lo","Lao"],["la","Latin"],["lv","Latvian"],["lt","Lithuanian"],["lb","Luxembourgish"],["mk","Macedonian"],["mg","Malagasy"],["ms","Malay"],["ml","Malayalam"],["mt","Maltese"],["mi","Maori"],["mr","Marathi"],["mn","Mongolian"],["ne","Nepali"],["no","Norwegian"],["ps","Pashto"],["fa","Persian"],["pl","Polish"],["pt","Portuguese"],["pa","Punjabi"],["ro","Romanian"],["ru","Russian"],["sm","Samoan"],["sr","Serbian"],["sn","Shona"],["sd","Sindhi"],["si","Sinhala"],["sk","Slovak"],["sl","Slovenian"],["so","Somali"],["es","Spanish"],["su","Sundanese"],["sw","Swahili"],["sv","Swedish"],["ta","Tamil"],["te","Telugu"],["th","Thai"],["tr","Turkish"],["uk","Ukrainian"],["ur","Urdu"],["uz","Uzbek"],["vi","Vietnamese"],["cy","Welsh"],["xh","Xhosa"],["yi","Yiddish"],["yo","Yoruba"],["zu","Zulu"]
] as const;
const uiLangs = [["en","English"],["hi","हिन्दी"],["ne","नेपाली"],["bn","বাংলা"],["ur","اردو"],["ru","Русский"],["ar","العربية"],["es","Español"],["zh","中文"],["ja","日本語"]] as const;
const copy:any = {
en:{tag:"LANGUAGE CONVERTER",title:"Break language barriers.",sub:"Translate naturally with your Telegram translator.",from:"YOUR TEXT",placeholder:"Type or paste anything here…",auto:"Auto detect",to:"TRANSLATE TO",translate:"Translate now",history:"History",settings:"Settings",clear:"Clear",recent:"Recent translations",empty:"Your translations will appear here.",appLang:"App language",target:"Target language",sent:"Sent to your Telegram bot. Your result will arrive in chat.",need:"Open this app from the bot's keyboard button in Telegram.",chars:"characters",secure:"Powered by your original Telegram translation engine"},
hi:{tag:"भाषा अनुवादक",title:"भाषा की सीमाएँ तोड़ें।",sub:"अपने Telegram अनुवादक से आसानी से अनुवाद करें।",from:"आपका टेक्स्ट",placeholder:"यहाँ लिखें या पेस्ट करें…",auto:"अपने आप पहचानें",to:"इस भाषा में अनुवाद",translate:"अभी अनुवाद करें",history:"इतिहास",settings:"सेटिंग्स",clear:"साफ़ करें",recent:"हाल के अनुवाद",empty:"आपके अनुवाद यहाँ दिखाई देंगे।",appLang:"ऐप भाषा",target:"लक्ष्य भाषा",sent:"आपके Telegram बॉट को भेज दिया गया। परिणाम चैट में आएगा।",need:"Telegram में बॉट के कीबोर्ड बटन से ऐप खोलें।",chars:"अक्षर",secure:"आपके मूल Telegram अनुवाद इंजन द्वारा संचालित"},
ne:{tag:"भाषा अनुवादक",title:"भाषाको सीमा हटाउनुहोस्।",sub:"आफ्नो Telegram अनुवादकबाट सजिलै अनुवाद गर्नुहोस्।",from:"तपाईंको पाठ",placeholder:"यहाँ लेख्नुहोस् वा टाँस्नुहोस्…",auto:"स्वचालित पहिचान",to:"अनुवाद गर्ने भाषा",translate:"अहिले अनुवाद गर्नुहोस्",history:"इतिहास",settings:"सेटिङ",clear:"मेटाउनुहोस्",recent:"हालका अनुवाद",empty:"तपाईंका अनुवाद यहाँ देखिनेछन्।",appLang:"एप भाषा",target:"लक्ष्य भाषा",sent:"तपाईंको Telegram बोटमा पठाइयो। नतिजा च्याटमा आउनेछ।",need:"Telegram मा बोटको किबोर्ड बटनबाट एप खोल्नुहोस्।",chars:"अक्षर",secure:"तपाईंको पुरानै Telegram अनुवाद प्रणाली"},
bn:{tag:"ভাষা অনুবাদক",title:"ভাষার বাধা ভেঙে ফেলুন।",sub:"আপনার Telegram অনুবাদক দিয়ে সহজে অনুবাদ করুন।",from:"আপনার লেখা",placeholder:"এখানে লিখুন বা পেস্ট করুন…",auto:"স্বয়ংক্রিয় শনাক্তকরণ",to:"অনুবাদের ভাষা",translate:"এখনই অনুবাদ",history:"ইতিহাস",settings:"সেটিংস",clear:"মুছুন",recent:"সাম্প্রতিক অনুবাদ",empty:"আপনার অনুবাদ এখানে দেখা যাবে।",appLang:"অ্যাপের ভাষা",target:"লক্ষ্য ভাষা",sent:"আপনার Telegram বটে পাঠানো হয়েছে। ফলাফল চ্যাটে আসবে।",need:"Telegram-এ বটের কীবোর্ড বোতাম থেকে অ্যাপ খুলুন।",chars:"অক্ষর",secure:"আপনার মূল Telegram অনুবাদ ইঞ্জিন"},
ur:{tag:"زبان مترجم",title:"زبان کی رکاوٹیں ختم کریں۔",sub:"اپنے Telegram مترجم کے ساتھ آسانی سے ترجمہ کریں۔",from:"آپ کا متن",placeholder:"یہاں لکھیں یا پیسٹ کریں…",auto:"خودکار شناخت",to:"ترجمہ کی زبان",translate:"ابھی ترجمہ کریں",history:"ہسٹری",settings:"ترتیبات",clear:"صاف کریں",recent:"حالیہ تراجم",empty:"آپ کے تراجم یہاں نظر آئیں گے۔",appLang:"ایپ کی زبان",target:"ہدف زبان",sent:"آپ کے Telegram بوٹ کو بھیج دیا گیا۔ نتیجہ چیٹ میں آئے گا۔",need:"Telegram میں بوٹ کے کی بورڈ بٹن سے ایپ کھولیں۔",chars:"حروف",secure:"آپ کے اصل Telegram ترجمہ انجن سے"},
ru:{tag:"ПЕРЕВОДЧИК",title:"Без языковых границ.",sub:"Переводите легко с вашим Telegram-переводчиком.",from:"ВАШ ТЕКСТ",placeholder:"Введите или вставьте текст…",auto:"Определить автоматически",to:"ПЕРЕВЕСТИ НА",translate:"Перевести",history:"История",settings:"Настройки",clear:"Очистить",recent:"Недавние переводы",empty:"Ваши переводы появятся здесь.",appLang:"Язык приложения",target:"Целевой язык",sent:"Отправлено боту Telegram. Результат придёт в чат.",need:"Откройте приложение кнопкой клавиатуры бота в Telegram.",chars:"символов",secure:"Работает на исходном движке перевода Telegram"},
ar:{tag:"مترجم اللغات",title:"اكسر حواجز اللغة.",sub:"ترجم بسهولة باستخدام مترجم Telegram الخاص بك.",from:"النص الخاص بك",placeholder:"اكتب أو الصق النص هنا…",auto:"اكتشاف تلقائي",to:"الترجمة إلى",translate:"ترجم الآن",history:"السجل",settings:"الإعدادات",clear:"مسح",recent:"الترجمات الأخيرة",empty:"ستظهر ترجماتك هنا.",appLang:"لغة التطبيق",target:"اللغة المستهدفة",sent:"تم الإرسال إلى بوت Telegram. ستصل النتيجة في المحادثة.",need:"افتح التطبيق من زر لوحة مفاتيح البوت في Telegram.",chars:"حرف",secure:"يعمل بمحرك الترجمة الأصلي الخاص بك"},
es:{tag:"TRADUCTOR",title:"Rompe las barreras del idioma.",sub:"Traduce fácilmente con tu traductor de Telegram.",from:"TU TEXTO",placeholder:"Escribe o pega tu texto…",auto:"Detectar automáticamente",to:"TRADUCIR A",translate:"Traducir ahora",history:"Historial",settings:"Ajustes",clear:"Borrar",recent:"Traducciones recientes",empty:"Tus traducciones aparecerán aquí.",appLang:"Idioma de la app",target:"Idioma de destino",sent:"Enviado a tu bot de Telegram. El resultado llegará al chat.",need:"Abre la app desde el botón del teclado del bot en Telegram.",chars:"caracteres",secure:"Usa tu motor original de traducción de Telegram"},
zh:{tag:"语言翻译器",title:"打破语言障碍。",sub:"使用你的 Telegram 翻译机器人轻松翻译。",from:"你的文本",placeholder:"在此输入或粘贴…",auto:"自动检测",to:"翻译成",translate:"立即翻译",history:"历史",settings:"设置",clear:"清除",recent:"最近翻译",empty:"你的翻译将显示在这里。",appLang:"应用语言",target:"目标语言",sent:"已发送到 Telegram 机器人。结果将出现在聊天中。",need:"请从 Telegram 机器人键盘按钮打开此应用。",chars:"字符",secure:"由原有 Telegram 翻译引擎提供支持"},
ja:{tag:"言語翻訳",title:"言葉の壁を越えよう。",sub:"Telegram 翻訳ボットで簡単に翻訳できます。",from:"テキスト",placeholder:"ここに入力または貼り付け…",auto:"自動検出",to:"翻訳先",translate:"今すぐ翻訳",history:"履歴",settings:"設定",clear:"クリア",recent:"最近の翻訳",empty:"翻訳履歴がここに表示されます。",appLang:"アプリの言語",target:"翻訳先の言語",sent:"Telegram ボットに送信しました。結果はチャットに届きます。",need:"Telegram のボットキーボードボタンから開いてください。",chars:"文字",secure:"既存の Telegram 翻訳エンジンを使用"}
};

function App() {
 const [text,setText] = useState("");
 const [target,setTarget] = useState("en");
 const [uiLang,setUiLang] = useState((localStorage.getItem("lc_ui") || tg?.initDataUnsafe?.user?.language_code || "en").slice(0,2));
 const [tab,setTab] = useState("translate");
 const [query,setQuery] = useState("");
 const [notice,setNotice] = useState("");
 const [history,setHistory] = useState<any[]>(()=>{try{return JSON.parse(localStorage.getItem("lc_history")||"[]")}catch{return[]}});
 const t = copy[uiLang] || copy.en;
 const filtered = useMemo(()=>languages.filter(x=>x[1].toLowerCase().includes(query.toLowerCase())||x[0]===query.toLowerCase()),[query]);
 useEffect(()=>{tg?.ready?.();tg?.expand?.(); if(tg?.colorScheme)document.documentElement.dataset.theme=tg.colorScheme;},[]);
 function translate(){
  const value=text.trim(); if(!value){setNotice("Enter text to translate first.");return;}
  const entry={text:value,target,created:Date.now(),status:"sent"};
  const next=[entry,...history].slice(0,50);setHistory(next);localStorage.setItem("lc_history",JSON.stringify(next));
  const payload=JSON.stringify({action:"translate",text:value.replace(/'/g,"\\u0027"),target});
  if(tg?.sendData){tg.sendData(payload);setNotice(t.sent);}
  else {setNotice(t.need);}
 }
 const targetName=languages.find(x=>x[0]===target)?.[1]||target;
 return <main class="app">
  <header class="top"><div class="brand"><div class="logo">文</div><div><b>LANGUAGE CONVERTER</b><small>PRO · TELEGRAM EDITION</small></div></div><button class="avatar" onClick={()=>setTab("settings")}>{(tg?.initDataUnsafe?.user?.first_name||"U").slice(0,1).toUpperCase()}</button></header>
  <nav class="tabs"><button class={tab==="translate"?"active":""} onClick={()=>setTab("translate")}>✦ Translate</button><button class={tab==="history"?"active":""} onClick={()=>setTab("history")}>◷ {t.history}</button><button class={tab==="settings"?"active":""} onClick={()=>setTab("settings")}>⚙ {t.settings}</button></nav>
  {tab==="translate"&&<section class="content">
   <div class="hero"><span class="eyebrow">{t.tag}</span><h1>{t.title}</h1><p>{t.sub}</p><div class="glow">文 <i>↔</i> A</div></div>
   <div class="panel">
    <div class="field-head"><label>{t.from}</label><span class="auto">✦ {t.auto}</span></div>
    <textarea value={text} onInput={(e:any)=>setText(e.currentTarget.value)} placeholder={t.placeholder} maxLength={4000}/>
    <div class="field-foot"><span>{text.length} / 4000 {t.chars}</span><button onClick={()=>setText("")}>Clear text</button></div>
   </div>
   <div class="target-box"><div><label>{t.to}</label><b>◎ {targetName}</b></div><button class="change" onClick={()=>{setQuery("");(document.getElementById("language-picker") as HTMLDialogElement | null)?.showModal()}}>Change language <span>⌄</span></button></div>
   <button class="primary" onClick={translate} disabled={!text.trim()}> <span>✦</span> {t.translate} <span class="arrow">→</span></button>
   {notice&&<div class="notice" role="status">{notice}</div>}
   <div class="trust">🔒 {t.secure}</div>
  </section>}
  {tab==="history"&&<section class="content"><div class="section-title"><span class="eyebrow">{t.tag}</span><h1>{t.recent}</h1></div>{history.length===0?<div class="empty"><div>◷</div><b>{t.empty}</b><small>Completed translations are also saved by your bot.</small></div>:<div class="history">{history.map((item)=><article class="history-item" key={item.created}><div class="hist-top"><span>{new Date(item.created).toLocaleString()}</span><span class="status">Sent to bot</span></div><p>{item.text}</p><small>→ {languages.find(x=>x[0]===item.target)?.[1]||item.target}</small><button onClick={()=>{setText(item.text);setTarget(item.target);setTab("translate")}}>Translate again ↗</button></article>)}</div>}</section>}
  {tab==="settings"&&<section class="content"><div class="section-title"><span class="eyebrow">PREFERENCES</span><h1>{t.settings}</h1></div><div class="setting"><div><b>{t.appLang}</b><small>Choose the interface language</small></div><select value={uiLang} onChange={(e:any)=>{setUiLang(e.currentTarget.value);localStorage.setItem("lc_ui",e.currentTarget.value)}}>{uiLangs.map(x=><option value={x[0]}>{x[1]}</option>)}</select></div><div class="setting"><div><b>{t.target}</b><small>{targetName}</small></div><button onClick={()=>{setQuery("");(document.getElementById("language-picker") as HTMLDialogElement | null)?.showModal()}}>Choose ↗</button></div><div class="setting"><div><b>Translation history</b><small>{history.length} saved on this device</small></div><button class="danger" onClick={()=>{setHistory([]);localStorage.removeItem("lc_history")}}>{t.clear}</button></div><div class="about"><div class="logo large">文</div><b>LANGUAGE CONVERTER [ PRO ]</b><small>Version 1.0 · Powered by your existing TBC translation system</small></div></section>}
  <dialog id="language-picker" class="picker"><div class="picker-head"><b>Choose target language</b><button onClick={()=>(document.getElementById("language-picker") as HTMLDialogElement | null)?.close()}>✕</button></div><input value={query} onInput={(e:any)=>setQuery(e.currentTarget.value)} placeholder="Search 90+ languages…"/><div class="language-list">{filtered.map(x=><button class={target===x[0]?"selected":""} onClick={()=>{setTarget(x[0]);(document.getElementById("language-picker") as HTMLDialogElement | null)?.close()}}><span>{x[1]}</span><small>{x[0].toUpperCase()}</small>{target===x[0]&&<b>✓</b>}</button>)}</div></dialog>
  <footer>MADE FOR TELEGRAM <span>•</span> DIBASH X MOD</footer>
 </main>;
}
render(<App/>,document.getElementById("app")!);
