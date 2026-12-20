const translations={
pl:['Strona główna','Traktorki ogrodowe','Serwis i naprawy','Pielęgnacja zieleni','O nas','Kontakt','Rodzinna firma z Bogorii','Traktorki ogrodowe, serwis i koszenie trawy','Pomagamy zadbać o Twój ogród.','Zobacz traktorki','Skontaktuj się z nami','Sprzedaż traktorków','Serwis i naprawy','Pielęgnacja zieleni','Nasza oferta','Dostępne traktorki','Sprawdź aktualną ofertę. Zapytaj nas o szczegóły wybranego urządzenia.','Serwis i naprawy','Zajmujemy się serwisem i naprawą sprzętu ogrodniczego. Skontaktuj się, aby omówić zakres prac.','Pielęgnacja zieleni','Oferujemy koszenie trawy i pielęgnację terenów zielonych. Zapytaj o termin i wycenę.','Poznaj FHU Trawex','Jesteśmy firmą z Bogorii w województwie świętokrzyskim. Zajmujemy się traktorkami ogrodowymi, naprawami i koszeniem trawy.','Masz pytanie?','Napisz do nas','Skorzystaj z formularza, aby zapytać o traktorek, naprawę lub usługę.','Imię i nazwisko','Adres e-mail','Wiadomość','Wyrażam zgodę na wykorzystanie podanych danych w celu odpowiedzi na moje zapytanie.','Wyślij wiadomość','Zdjęcie poglądowe wygenerowane z pomocą Microsoft Copilot.','Dostępny','Sprzedany','Zapytaj','Obecnie nie opublikowano żadnych traktorków.'],
de:['Startseite','Rasentraktoren','Service und Reparaturen','Grünflächenpflege','Über uns','Kontakt','Familienbetrieb aus Bogoria','Rasentraktoren, Reparaturen und Rasenmähen','Wir helfen bei der Pflege Ihres Gartens.','Rasentraktoren ansehen','Kontakt aufnehmen','Rasentraktorenverkauf','Service und Reparaturen','Grünflächenpflege','Unser Angebot','Verfügbare Rasentraktoren','Entdecken Sie unser aktuelles Angebot und fragen Sie nach Einzelheiten.','Service und Reparaturen','Wir warten und reparieren Gartengeräte. Kontaktieren Sie uns für eine individuelle Anfrage.','Grünflächenpflege','Wir bieten Rasenmähen und Grünflächenpflege an. Fragen Sie nach Termin und Angebot.','Über FHU Trawex','Wir sind ein Unternehmen aus Bogoria in der Woiwodschaft Heiligkreuz. Unsere Bereiche sind Rasentraktoren, Reparaturen und Rasenmähen.','Noch Fragen?','Schreiben Sie uns','Fragen Sie über das Formular nach einem Gerät, einer Reparatur oder einer Dienstleistung.','Name','E-Mail-Adresse','Nachricht','Ich stimme der Verwendung meiner Angaben zur Beantwortung meiner Anfrage zu.','Nachricht senden','Beispielbild mit Microsoft Copilot generiert.','Verfügbar','Verkauft','Anfragen','Derzeit sind keine Rasentraktoren veröffentlicht.'],
en:['Home','Ride-on mowers','Service & repairs','Garden maintenance','About us','Contact','Family business in Bogoria','Ride-on mowers, repairs and lawn mowing','Helping you care for your garden.','View mowers','Contact us','Ride-on mower sales','Service & repairs','Garden maintenance','Our offer','Available mowers','Browse our current selection and ask us about a machine.','Service & repairs','We service and repair garden equipment. Contact us to discuss your needs.','Garden maintenance','We offer lawn mowing and grounds maintenance. Ask for availability and a quote.','About FHU Trawex','We are a business based in Bogoria, Świętokrzyskie, offering ride-on mowers, repairs and lawn mowing.','Have a question?','Write to us','Use the form to ask about a mower, repair or service.','Full name','Email address','Message','I agree to the use of my details to respond to my enquiry.','Send message','Illustrative image generated with Microsoft Copilot.','Available','Sold','Enquire','No mowers are currently listed.'],
uk:['Головна','Садові трактори','Сервіс і ремонт','Догляд за зеленими зонами','Про нас','Контакти','Сімейна компанія з Богорії','Садові трактори, ремонт і косіння трави','Допомагаємо доглядати за вашим садом.','Переглянути трактори','Зв’язатися з нами','Продаж тракторів','Сервіс і ремонт','Догляд за зеленими зонами','Наші пропозиції','Наявні трактори','Перегляньте пропозиції та запитайте про обрану техніку.','Сервіс і ремонт','Обслуговуємо та ремонтуємо садову техніку. Звертайтеся для уточнення деталей.','Догляд за зеленими зонами','Пропонуємо косіння трави та догляд за зеленими зонами. Запитайте про терміни та вартість.','Про FHU Trawex','Ми працюємо в Богорії, Свентокшиське воєводство. Пропонуємо садові трактори, ремонт і косіння трави.','Є запитання?','Напишіть нам','Скористайтеся формою, щоб запитати про техніку, ремонт або послуги.','Ім’я та прізвище','Електронна пошта','Повідомлення','Я погоджуюся на використання моїх даних для відповіді на запит.','Надіслати','Ілюстративне зображення створено за допомогою Microsoft Copilot.','В наявності','Продано','Запитати','Наразі тракторів у каталозі немає.']};
const keys=['home','products','service','garden','about','contact','eyebrow','headline','subhead','see','write','sales','repair','mowing','offer','productsTitle','productsIntro','serviceTitle','serviceText','gardenTitle','gardenText','aboutTitle','aboutText','getInTouch','contactTitle','contactText','name','email','message','privacy','send','visual','available','sold','enquire','empty'];
// Weitere Texte, je Sprache
const extra={
pl:{write_us:"Napisz do nas",call_us:"Zadzwoń do nas",call:"Zadzwoń",hours_open:"Godziny otwarcia",whole_country:"Działamy w całej Polsce",route:"Wyznacz trasę",map_alt:"Mapa okolic Bogorii w promieniu 100 km: Kielce, Sandomierz, Ostrowiec Świętokrzyski, Tarnobrzeg, Mielec, Tarnów, Rzeszów, Radom",more_title:"Pomagamy też w tym",delivery:"Dostawa traktorka",delivery_text:"Przywieziemy kupiony traktorek pod wskazany adres w całej Polsce.",buyback:"Skup używanych traktorków",buyback_text:"Chcesz sprzedać lub wymienić swój traktorek? Opisz go krótko.",pickup:"Odbiór sprzętu do naprawy",pickup_text:"Odbierzemy uszkodzony sprzęt i zabierzemy go do warsztatu.",company:"Dane firmy",privacy_policy:"Polityka prywatności",privacy_short:"Dane z formularza wykorzystamy tylko do odpowiedzi na Twoje zapytanie. Szczegóły:",year:'Rok produkcji',hours:'Motogodziny',about_item:'Zapytanie dotyczy',remove_item:'Usuń wybór',notice:'Formularz w przygotowaniu. Prosimy jeszcze nie wysyłać zapytań.',sending:'Wysyłanie…',sent:'Dziękujemy! Wiadomość została wysłana.',send_error:'Nie udało się wysłać wiadomości. Spróbuj ponownie.',open_gallery:'Otwórz galerię zdjęć',gallery:'Galeria zdjęć',photo:'Zdjęcie',close:'Zamknij',prev:'Poprzednie zdjęcie',next:'Następne zdjęcie'},
de:{write_us:"Schreiben Sie uns",call_us:"Rufen Sie uns an",call:"Anrufen",hours_open:"Öffnungszeiten",whole_country:"Wir sind in ganz Polen tätig",route:"Route planen",map_alt:"Karte der Umgebung von Bogoria im Umkreis von 100 km: Kielce, Sandomierz, Ostrowiec Świętokrzyski, Tarnobrzeg, Mielec, Tarnów, Rzeszów, Radom",more_title:"Dabei helfen wir auch",delivery:"Lieferung des Rasentraktors",delivery_text:"Wir liefern den gekauften Rasentraktor an Ihre Adresse in ganz Polen.",buyback:"Ankauf gebrauchter Rasentraktoren",buyback_text:"Sie möchten Ihren Rasentraktor verkaufen oder tauschen? Beschreiben Sie ihn kurz.",pickup:"Abholung zur Reparatur",pickup_text:"Wir holen Ihr defektes Gerät ab und bringen es in die Werkstatt.",company:"Impressum",privacy_policy:"Datenschutzerklärung",privacy_short:"Wir verwenden die Angaben aus dem Formular nur zur Beantwortung Ihrer Anfrage. Einzelheiten:",year:'Baujahr',hours:'Betriebsstunden',about_item:'Anfrage zu',remove_item:'Auswahl entfernen',notice:'Das Formular ist in Vorbereitung. Bitte noch keine Anfragen senden.',sending:'Wird gesendet…',sent:'Vielen Dank! Ihre Nachricht wurde gesendet.',send_error:'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut.',open_gallery:'Fotogalerie öffnen',gallery:'Fotogalerie',photo:'Foto',close:'Schließen',prev:'Vorheriges Foto',next:'Nächstes Foto'},
en:{write_us:"Write to us",call_us:"Call us",call:"Call",hours_open:"Opening hours",whole_country:"We work throughout Poland",route:"Get directions",map_alt:"Map of the area within 100 km of Bogoria: Kielce, Sandomierz, Ostrowiec Świętokrzyski, Tarnobrzeg, Mielec, Tarnów, Rzeszów, Radom",more_title:"We can also help with",delivery:"Mower delivery",delivery_text:"We deliver the mower you buy to your address anywhere in Poland.",buyback:"We buy used mowers",buyback_text:"Want to sell or trade in your ride-on mower? Describe it briefly.",pickup:"Collection for repair",pickup_text:"We collect your faulty machine and take it to our workshop.",company:"Company details",privacy_policy:"Privacy policy",privacy_short:"We use the details from this form only to answer your enquiry. More information:",year:'Year',hours:'Operating hours',about_item:'Enquiry about',remove_item:'Remove selection',notice:'This form is being set up. Please do not send enquiries yet.',sending:'Sending…',sent:'Thank you! Your message has been sent.',send_error:'Your message could not be sent. Please try again.',open_gallery:'Open photo gallery',gallery:'Photo gallery',photo:'Photo',close:'Close',prev:'Previous photo',next:'Next photo'},
uk:{write_us:"Напишіть нам",call_us:"Зателефонуйте нам",call:"Зателефонувати",hours_open:"Години роботи",whole_country:"Працюємо по всій Польщі",route:"Прокласти маршрут",map_alt:"Мапа околиць Богорії в радіусі 100 км: Кельці, Сандомир, Островець-Свентокшиський, Тарнобжег, Мелець, Тарнів, Ряшів, Радом",more_title:"Також допомагаємо",delivery:"Доставка трактора",delivery_text:"Доставимо придбаний трактор за вашою адресою по всій Польщі.",buyback:"Купуємо вживані трактори",buyback_text:"Хочете продати або обміняти свій трактор? Коротко опишіть його.",pickup:"Забираємо техніку на ремонт",pickup_text:"Заберемо несправну техніку та доставимо її до майстерні.",company:"Дані компанії",privacy_policy:"Політика конфіденційності",privacy_short:"Дані з форми ми використаємо лише для відповіді на ваш запит. Детальніше:",year:'Рік випуску',hours:'Мотогодини',about_item:'Запит щодо',remove_item:'Прибрати вибір',notice:'Форма готується. Будь ласка, поки що не надсилайте запитів.',sending:'Надсилання…',sent:'Дякуємо! Ваше повідомлення надіслано.',send_error:'Не вдалося надіслати повідомлення. Спробуйте ще раз.',open_gallery:'Відкрити галерею',gallery:'Фотогалерея',photo:'Фото',close:'Закрити',prev:'Попереднє фото',next:'Наступне фото'}};
const dict=Object.fromEntries(Object.entries(translations).map(([l,arr])=>[l,{...Object.fromEntries(keys.map((k,i)=>[k,arr[i]])),...extra[l]}]));

const wanted=new URLSearchParams(location.search).get('lang');
let lang=dict[wanted]?wanted:'pl';
let company={in_preparation:true,phone:'',postal_code:'28-210',city:'Bogoria'};
let products=[];
let selected=null;    // Thema der Anfrage: {name} für Geräte, {key} für Leistungen
let formState='';     // '', 'sending', 'sent' oder 'send_error'
let galleryClose=null;
const $=selector=>document.querySelector(selector);
const text=key=>dict[lang][key]||dict.pl[key]||key;
const nameOf=p=>[p.brand,p.model].filter(Boolean).join(' ');
function make(tag,className,content){const el=document.createElement(tag);if(className)el.className=className;if(content!==undefined)el.textContent=content;return el}

// Kleine Bilder aus dem Build; fehlen sie, werden die Originale gezeigt.
function photosOf(p){
  if(Array.isArray(p.photos)&&p.photos.length)return p.photos;
  return (p.images||[]).filter(Boolean).map(src=>({thumb:src,medium:src,large:src}));
}

// Telefon: erst ab einer vollständigen Nummer anrufbar, vorher nur Text.
function phoneDigits(){const d=String(company.phone||'').replace(/\D/g,'').replace(/^0048/,'48');return d.length===9?'48'+d:d.length>=11?d:''}
function callButton(className){
  if(!company.phone)return null;
  const digits=phoneDigits();
  const el=make(digits?'a':'span','btn call '+className,'📞 '+text('call')+': '+company.phone);
  if(digits)el.href='tel:+'+digits;
  return el;
}

function renderCompany(){
  const digits=phoneDigits();
  $('#callBox').hidden=!company.phone;
  const phone=make(digits?'a':'span','phone',company.phone||'');
  if(digits)phone.href='tel:+'+digits;
  $('#phoneSlot').replaceChildren(phone);
  const chat=$('#whatsapp');
  chat.hidden=!(company.whatsapp&&digits);
  if(digits)chat.href='https://wa.me/'+digits;
  const hours=company['opening_hours_'+lang]||company.opening_hours||'';
  $('#hoursBox').hidden=!hours;$('#hoursText').textContent=hours;
  $('#emailSlot').hidden=!company.email;
  $('#emailSlot').textContent=company.email||'';$('#emailSlot').href='mailto:'+(company.email||'');
  const address=[company.street,[company.postal_code,company.city].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  $('#addressText').textContent=address;
  $('#routeLink').href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(address+', Polska');
  $('#mapImage').alt=text('map_alt');
  document.querySelectorAll('[data-option]').forEach(el=>{el.hidden=!company[el.dataset.option]});
  $('#more').hidden=!['delivery','buyback','pickup'].some(key=>company[key]);
  document.querySelectorAll('[data-call]').forEach(slot=>slot.replaceChildren(...[callButton('on-color')].filter(Boolean)));
  document.querySelectorAll('[data-page]').forEach(a=>{a.href=a.dataset.page+'?lang='+lang});
  $('.form-notice').hidden=!company.in_preparation;
}

function productCard(p){
  const sold=p.status==='sold';
  const card=make('article','product'+(sold?' is-sold':''));
  const photos=photosOf(p);
  if(photos.length){
    const gallery=make('div','gallery');
    const main=make('button','gallery-main');
    main.type='button';main.setAttribute('aria-label',text('open_gallery')+': '+nameOf(p));
    const img=make('img');img.loading='lazy';img.src=photos[0].medium;img.alt=nameOf(p);
    main.append(img);main.addEventListener('click',()=>openGallery(p,0));gallery.append(main);
    if(photos.length>1){
      const thumbs=make('div','gallery-thumbs');
      photos.slice(0,5).forEach((photo,i)=>{
        const b=make('button');b.type='button';b.setAttribute('aria-label',text('photo')+' '+(i+1));
        const im=make('img');im.loading='lazy';im.src=photo.thumb;im.alt='';
        b.append(im);b.addEventListener('click',()=>openGallery(p,i));thumbs.append(b);
      });
      gallery.append(thumbs);
    }
    card.append(gallery);
  }
  const body=make('div','body');
  body.append(make('span','badge'+(sold?' sold':''),text(sold?'sold':'available')));
  body.append(make('h3','',nameOf(p)));
  const facts=[['year',p.year],['hours',p.hours]].filter(([,value])=>value);
  if(facts.length){
    const list=make('dl','facts');
    for(const [key,value] of facts){const row=make('div');row.append(make('dt','',text(key)),make('dd','',String(value)));list.append(row)}
    body.append(list);
  }
  const description=p['description_'+lang]||p.description_pl;
  if(description)body.append(make('p','description',description));
  if(p.price)body.append(make('div','price',Number(p.price).toLocaleString('pl-PL')+' zł'));
  if(!sold){
    const link=make('a','btn green',text('enquire'));link.href='#contact';
    link.addEventListener('click',()=>{selected={name:nameOf(p)};formState='';renderForm()});
    const actions=make('div','card-actions');actions.append(link);
    const call=callButton('outline');if(call)actions.append(call);
    body.append(actions);
  }
  card.append(body);
  return card;
}

function renderForm(){
  $('#productRow').hidden=!selected;
  // Der Eigentümer bekommt das Thema immer auf Polnisch.
  const topic=selected?selected.name||dict.pl[selected.key]:'';
  $('#productName').textContent=selected?selected.name||text(selected.key):'';
  $('#productField').value=topic;
  $('#productRemove').setAttribute('aria-label',text('remove_item'));
  $('#subjectField').value=topic?'Zapytanie: '+topic:'Nowe zapytanie ze strony FHU Trawex';
  $('#languageField').value=lang.toUpperCase();
  const status=$('#formStatus');
  status.textContent=formState?text(formState):'';
  status.className='form-status '+formState;
  $('#contactForm [type=submit]').disabled=formState==='sending';
}

function render(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=text(el.dataset.t)});
  document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  const isSold=p=>p.status==='sold'?1:0;
  const visible=products.filter(p=>p.visible!==false).sort((a,b)=>isSold(a)-isSold(b)||(a.order||0)-(b.order||0));
  $('#productGrid').replaceChildren(...(visible.length?visible.map(productCard):[make('p','',text('empty'))]));
  renderCompany();
  renderForm();
}

document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;render()}));
$('#menu').addEventListener('click',()=>$('#nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
document.querySelectorAll('[data-topic]').forEach(a=>a.addEventListener('click',()=>{selected={key:a.dataset.topic};formState='';renderForm()}));
$('#productRemove').addEventListener('click',()=>{selected=null;renderForm()});

$('#contactForm').addEventListener('submit',async event=>{
  event.preventDefault();
  if(formState==='sending')return;
  const form=event.currentTarget;
  formState='sending';renderForm();
  try{
    const response=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
    if(!response.ok)throw new Error('HTTP '+response.status);
    form.reset();selected=null;formState='sent';
  }catch(error){console.error(error);formState='send_error'}
  renderForm();
});

// Fotogalerie: Pfeiltasten, Wischen am Handy, Escape schließt.
function openGallery(product,start){
  if(galleryClose)galleryClose();
  const photos=photosOf(product);
  if(!photos.length)return;
  const before=document.activeElement;
  let index=start,touch=null;
  const overlay=make('div','photo-overlay');
  overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',text('gallery'));
  const photo=make('img');photo.alt=nameOf(product);photo.draggable=false;
  const counter=make('span','photo-counter');
  const button=(key,symbol,action)=>{const b=make('button','',symbol);b.type='button';b.setAttribute('aria-label',text(key));b.addEventListener('click',action);return b};
  const update=()=>{
    photo.src=photos[index].large;
    counter.textContent=(index+1)+' / '+photos.length;
    if(photos.length>1)new Image().src=photos[(index+1)%photos.length].large;
  };
  const step=delta=>{if(photos.length<2)return;index=(index+delta+photos.length)%photos.length;update()};
  const onKey=e=>{if(e.key==='Escape')close();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};
  const close=()=>{document.removeEventListener('keydown',onKey);document.body.classList.remove('no-scroll');overlay.remove();galleryClose=null;if(before&&before.focus)before.focus({preventScroll:true})};
  galleryClose=close;
  overlay.addEventListener('touchstart',e=>{touch=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
  overlay.addEventListener('touchend',e=>{
    if(!touch||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;touch=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);
  });
  const bar=make('div','photo-bar');bar.append(button('close','✕',close));
  const row=make('div','photo-row');
  if(photos.length>1)row.append(button('prev','‹',()=>step(-1)));
  row.append(photo);
  if(photos.length>1)row.append(button('next','›',()=>step(1)));
  overlay.append(bar,row,counter);
  overlay.addEventListener('click',e=>{if(e.target===overlay||e.target===row)close()});
  document.body.append(overlay);document.body.classList.add('no-scroll');
  document.addEventListener('keydown',onKey);
  bar.querySelector('button').focus();update();
}

render();
fetch('company.json').then(r=>r.ok?r.json():null).then(data=>{if(data){company=data;render()}}).catch(()=>{});
fetch('products.json').then(r=>r.ok?r.json():[]).then(data=>{products=Array.isArray(data)?data:[];render()}).catch(()=>{});
