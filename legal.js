// Seiten "Dane firmy" und "Polityka prywatności": Angaben kommen aus der Verwaltung.
const labels={
pl:{title:'Dane firmy',legal_name:'Nazwa firmy',owner:'Właściciel',address:'Adres',phone:'Telefon',email:'E-mail',nip:'NIP',regon:'REGON',hours:'Godziny otwarcia',back:'Powrót na stronę',draft:'Strona w przygotowaniu. Dane zostaną jeszcze uzupełnione.'},
de:{title:'Impressum',legal_name:'Firmenname',owner:'Inhaber',address:'Adresse',phone:'Telefon',email:'E-Mail',nip:'Steuernummer (NIP)',regon:'Statistiknummer (REGON)',hours:'Öffnungszeiten',back:'Zurück zur Homepage',draft:'Seite in Vorbereitung. Die Angaben werden noch ergänzt.',only:'Die Datenschutzerklärung ist derzeit nur auf Polnisch verfügbar.'},
en:{title:'Company details',legal_name:'Company name',owner:'Owner',address:'Address',phone:'Phone',email:'Email',nip:'Tax number (NIP)',regon:'Statistical number (REGON)',hours:'Opening hours',back:'Back to the website',draft:'This page is being prepared. Details will be added.',only:'The privacy policy is currently available in Polish only.'},
uk:{title:'Дані компанії',legal_name:'Назва компанії',owner:'Власник',address:'Адреса',phone:'Телефон',email:'Електронна пошта',nip:'Податковий номер (NIP)',regon:'Статистичний номер (REGON)',hours:'Години роботи',back:'Повернутися на сайт',draft:'Сторінка готується. Дані ще буде доповнено.',only:'Політика конфіденційності наразі доступна лише польською мовою.'}};
const wanted=new URLSearchParams(location.search).get('lang');
const lang=labels[wanted]?wanted:'pl',t=labels[lang],byId=id=>document.getElementById(id);
document.querySelectorAll('[data-home]').forEach(a=>{a.href='/?lang='+lang});
document.querySelectorAll('[data-back]').forEach(a=>{a.textContent=t.back});
if(byId('companyTitle')){document.documentElement.lang=lang;byId('companyTitle').textContent=t.title;document.title=t.title+' | FHU Trawex'}
if(byId('onlyPolish')&&t.only){byId('onlyPolish').textContent=t.only;byId('onlyPolish').hidden=false}
fetch('company.json').then(r=>r.json()).then(c=>{
  const address=[c.street,[c.postal_code,c.city].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  byId('draft').textContent=t.draft;byId('draft').hidden=!c.in_preparation;
  if(byId('companyList')){
    const rows=[['legal_name',c.legal_name],['owner',c.owner],['address',address],['phone',c.phone],['email',c.email],['nip',c.nip],['regon',c.regon],['hours',c['opening_hours_'+lang]||c.opening_hours]];
    for(const [key,value] of rows){if(!value)continue;const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=t[key];dd.textContent=value;byId('companyList').append(dt,dd)}
  }
  if(byId('controller')){
    byId('controller').textContent=[c.legal_name,c.owner,address].filter(Boolean).join(', ');
    const contact=[c.email,c.phone&&'tel. '+c.phone].filter(Boolean).join(', ');
    byId('controllerContact').textContent=contact?'Kontakt: '+contact+'.':'';
  }
}).catch(()=>{});
