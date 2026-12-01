"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type Language = "en" | "de" | "af" | "tr" | "fr" | "es" | "it" | "pt" | "nl" | "ar";

const copy: Record<Language, Record<string, string>> = {
  en: { eyebrow:"BOOKING / INTERNATIONAL", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Tell us about your event. For bookings, festivals, clubs and collaborations.", contact:"YOUR DETAILS", event:"EVENT DETAILS", name:"Full name", email:"Email address", company:"Company / promoter", type:"Enquiry type", date:"Event date", city:"City", country:"Country", venue:"Venue / event name", guests:"Expected audience", message:"Tell us about your event", preferred:"Preferred response language", send:"PREPARE BOOKING REQUEST", back:"BACK TO WEBSITE", required:"Required fields are marked", privacy:"Your details will only be used to respond to this enquiry.", sent:"Your request is validated. The secure delivery connection still needs to be configured before requests can be sent.", select:"Select an option", booking:"Artist booking", festival:"Festival", club:"Club / venue", private:"Private event", collaboration:"Collaboration", other:"Other" },
  de: { eyebrow:"BOOKING / INTERNATIONAL", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Erzähl uns von deinem Event. Für Bookings, Festivals, Clubs und Kooperationen.", contact:"DEINE KONTAKTDATEN", event:"EVENT-DETAILS", name:"Vollständiger Name", email:"E-Mail-Adresse", company:"Firma / Veranstalter", type:"Art der Anfrage", date:"Eventdatum", city:"Stadt", country:"Land", venue:"Location / Eventname", guests:"Erwartete Gästezahl", message:"Erzähl uns von deinem Event", preferred:"Bevorzugte Antwortsprache", send:"BOOKING-ANFRAGE VORBEREITEN", back:"ZURÜCK ZUR WEBSITE", required:"Pflichtfelder sind markiert", privacy:"Deine Angaben werden nur zur Bearbeitung dieser Anfrage verwendet.", sent:"Deine Angaben sind geprüft. Die sichere Versandverbindung muss noch eingerichtet werden, bevor Anfragen versendet werden können.", select:"Bitte auswählen", booking:"Künstlerbooking", festival:"Festival", club:"Club / Location", private:"Private Veranstaltung", collaboration:"Kooperation", other:"Sonstiges" },
  af: { eyebrow:"BESPREKING / INTERNASIONAAL", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Vertel ons van jou geleentheid. Vir besprekings, feeste, klubs en samewerkings.", contact:"JOU BESONDERHEDE", event:"GELEENTHEIDBESONDERHEDE", name:"Volle naam", email:"E-posadres", company:"Maatskappy / promotor", type:"Navraagtipe", date:"Geleentheidsdatum", city:"Stad", country:"Land", venue:"Plek / geleentheidsnaam", guests:"Verwagte gehoor", message:"Vertel ons van jou geleentheid", preferred:"Voorkeurtaal vir antwoord", send:"BEREI BESPREKINGSVERSOEK VOOR", back:"TERUG NA WEBWERF", required:"Verpligte velde is gemerk", privacy:"Jou besonderhede word slegs gebruik om op hierdie navraag te reageer.", sent:"Jou besonderhede is nagegaan. Die veilige versendingsverbinding moet nog ingestel word.", select:"Kies 'n opsie", booking:"Kunstenaarbespreking", festival:"Fees", club:"Klub / lokaal", private:"Privaat geleentheid", collaboration:"Samewerking", other:"Ander" },
  tr: { eyebrow:"BOOKING / ULUSLARARASI", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Etkinliğinizden bahsedin. Booking, festivaller, kulüpler ve iş birlikleri için.", contact:"İLETİŞİM BİLGİLERİNİZ", event:"ETKİNLİK BİLGİLERİ", name:"Ad soyad", email:"E-posta adresi", company:"Şirket / organizatör", type:"Talep türü", date:"Etkinlik tarihi", city:"Şehir", country:"Ülke", venue:"Mekân / etkinlik adı", guests:"Beklenen katılımcı", message:"Etkinliğinizden bahsedin", preferred:"Tercih edilen yanıt dili", send:"BOOKING TALEBİNİ HAZIRLA", back:"WEB SİTESİNE DÖN", required:"Zorunlu alanlar işaretlenmiştir", privacy:"Bilgileriniz yalnızca bu talebe yanıt vermek için kullanılacaktır.", sent:"Bilgileriniz doğrulandı. Taleplerin gönderilebilmesi için güvenli gönderim bağlantısının kurulması gerekiyor.", select:"Bir seçenek seçin", booking:"Sanatçı booking", festival:"Festival", club:"Kulüp / mekân", private:"Özel etkinlik", collaboration:"İş birliği", other:"Diğer" },
  fr: { eyebrow:"BOOKING / INTERNATIONAL", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Parlez-nous de votre événement. Bookings, festivals, clubs et collaborations.", contact:"VOS COORDONNÉES", event:"DÉTAILS DE L'ÉVÉNEMENT", name:"Nom complet", email:"Adresse e-mail", company:"Société / organisateur", type:"Type de demande", date:"Date de l'événement", city:"Ville", country:"Pays", venue:"Lieu / nom de l'événement", guests:"Public attendu", message:"Parlez-nous de votre événement", preferred:"Langue de réponse souhaitée", send:"PRÉPARER LA DEMANDE", back:"RETOUR AU SITE", required:"Les champs obligatoires sont indiqués", privacy:"Vos informations seront utilisées uniquement pour répondre à cette demande.", sent:"Vos informations sont validées. La connexion d'envoi sécurisée doit encore être configurée.", select:"Choisir une option", booking:"Booking artiste", festival:"Festival", club:"Club / salle", private:"Événement privé", collaboration:"Collaboration", other:"Autre" },
  es: { eyebrow:"BOOKING / INTERNACIONAL", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Cuéntanos sobre tu evento. Para bookings, festivales, clubes y colaboraciones.", contact:"TUS DATOS", event:"DETALLES DEL EVENTO", name:"Nombre completo", email:"Correo electrónico", company:"Empresa / promotor", type:"Tipo de consulta", date:"Fecha del evento", city:"Ciudad", country:"País", venue:"Lugar / nombre del evento", guests:"Público esperado", message:"Cuéntanos sobre tu evento", preferred:"Idioma de respuesta preferido", send:"PREPARAR SOLICITUD", back:"VOLVER A LA WEB", required:"Los campos obligatorios están marcados", privacy:"Tus datos solo se utilizarán para responder a esta consulta.", sent:"Tus datos están validados. Aún debe configurarse la conexión segura de envío.", select:"Selecciona una opción", booking:"Contratación del artista", festival:"Festival", club:"Club / sala", private:"Evento privado", collaboration:"Colaboración", other:"Otro" },
  it: { eyebrow:"BOOKING / INTERNAZIONALE", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Raccontaci il tuo evento. Per booking, festival, club e collaborazioni.", contact:"I TUOI DATI", event:"DETTAGLI EVENTO", name:"Nome completo", email:"Indirizzo e-mail", company:"Azienda / promoter", type:"Tipo di richiesta", date:"Data dell'evento", city:"Città", country:"Paese", venue:"Locale / nome evento", guests:"Pubblico previsto", message:"Raccontaci il tuo evento", preferred:"Lingua preferita per la risposta", send:"PREPARA RICHIESTA BOOKING", back:"TORNA AL SITO", required:"I campi obbligatori sono contrassegnati", privacy:"I tuoi dati saranno utilizzati solo per rispondere a questa richiesta.", sent:"I dati sono stati verificati. È ancora necessario configurare il collegamento sicuro per l'invio.", select:"Seleziona un'opzione", booking:"Booking artista", festival:"Festival", club:"Club / locale", private:"Evento privato", collaboration:"Collaborazione", other:"Altro" },
  pt: { eyebrow:"BOOKING / INTERNACIONAL", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Conte-nos sobre o seu evento. Para bookings, festivais, clubes e colaborações.", contact:"OS SEUS DADOS", event:"DETALHES DO EVENTO", name:"Nome completo", email:"Endereço de e-mail", company:"Empresa / promotor", type:"Tipo de pedido", date:"Data do evento", city:"Cidade", country:"País", venue:"Local / nome do evento", guests:"Público esperado", message:"Conte-nos sobre o seu evento", preferred:"Idioma preferido para resposta", send:"PREPARAR PEDIDO DE BOOKING", back:"VOLTAR AO SITE", required:"Os campos obrigatórios estão assinalados", privacy:"Os seus dados serão utilizados apenas para responder a este pedido.", sent:"Os seus dados foram validados. A ligação segura de envio ainda precisa de ser configurada.", select:"Selecione uma opção", booking:"Booking de artista", festival:"Festival", club:"Clube / espaço", private:"Evento privado", collaboration:"Colaboração", other:"Outro" },
  nl: { eyebrow:"BOOKING / INTERNATIONAAL", title:"LET'S MAKE IT", accent:"LOUD.", intro:"Vertel ons over je evenement. Voor boekingen, festivals, clubs en samenwerkingen.", contact:"JOUW GEGEVENS", event:"EVENEMENTGEGEVENS", name:"Volledige naam", email:"E-mailadres", company:"Bedrijf / organisator", type:"Soort aanvraag", date:"Evenementdatum", city:"Stad", country:"Land", venue:"Locatie / evenementnaam", guests:"Verwacht publiek", message:"Vertel ons over je evenement", preferred:"Voorkeurstaal voor antwoord", send:"BOEKINGSAANVRAAG VOORBEREIDEN", back:"TERUG NAAR WEBSITE", required:"Verplichte velden zijn gemarkeerd", privacy:"Je gegevens worden alleen gebruikt om op deze aanvraag te reageren.", sent:"Je gegevens zijn gecontroleerd. De beveiligde verzendverbinding moet nog worden ingesteld.", select:"Kies een optie", booking:"Artiestenboeking", festival:"Festival", club:"Club / locatie", private:"Privé-evenement", collaboration:"Samenwerking", other:"Overig" },
  ar: { eyebrow:"الحجوزات / دولي", title:"LET'S MAKE IT", accent:"LOUD.", intro:"أخبرنا عن فعاليتك. للحجوزات والمهرجانات والنوادي والتعاون.", contact:"بيانات التواصل", event:"تفاصيل الفعالية", name:"الاسم الكامل", email:"البريد الإلكتروني", company:"الشركة / المنظم", type:"نوع الطلب", date:"تاريخ الفعالية", city:"المدينة", country:"الدولة", venue:"المكان / اسم الفعالية", guests:"عدد الحضور المتوقع", message:"أخبرنا عن فعاليتك", preferred:"لغة الرد المفضلة", send:"إعداد طلب الحجز", back:"العودة إلى الموقع", required:"الحقول المطلوبة محددة", privacy:"ستُستخدم بياناتك فقط للرد على هذا الطلب.", sent:"تم التحقق من بياناتك. لا يزال يلزم إعداد اتصال الإرسال الآمن.", select:"اختر خيارًا", booking:"حجز الفنان", festival:"مهرجان", club:"نادٍ / مكان", private:"فعالية خاصة", collaboration:"تعاون", other:"أخرى" }
};

const languages: { code: Language; label: string }[] = [
  {code:"en",label:"English"},{code:"de",label:"Deutsch"},{code:"af",label:"Afrikaans"},{code:"tr",label:"Türkçe"},{code:"fr",label:"Français"},{code:"es",label:"Español"},{code:"it",label:"Italiano"},{code:"pt",label:"Português"},{code:"nl",label:"Nederlands"},{code:"ar",label:"العربية"}
];

export default function BookingPage() {
  const [language,setLanguage]=useState<Language>("en");
  const [responseLanguage,setResponseLanguage]=useState<Language>("en");
  const [notice,setNotice]=useState("");
  const t=copy[language];

  useEffect(()=>{
    const code=new URLSearchParams(window.location.search).get("lang") as Language | null;
    const saved=window.localStorage.getItem("vh-site-language") as Language | null;
    const selected=code || saved;
    if(selected && languages.some(item=>item.code===selected)){setLanguage(selected);setResponseLanguage(selected);}
  },[]);

  const changeLanguage=(value:Language)=>{
    setLanguage(value);
    setResponseLanguage(value);
    window.localStorage.setItem("vh-site-language",value);
    document.documentElement.lang=value;
    const url=new URL(window.location.href);
    url.searchParams.set("lang",value);
    window.history.replaceState({}, "", url.toString());
  };

  const submit=(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    setNotice(t.sent);
  };

  return (
    <main className="booking-page" dir={language==="ar"?"rtl":"ltr"}>
      <div className="booking-backdrop" aria-hidden="true" />
      <header className="booking-header">
        <Link href="/" className="booking-brand">VH<span> / </span>VAN HARDEN</Link>
        <div className="booking-header-right">
          <label className="booking-language"><span>LANGUAGE</span><select value={language} onChange={e=>changeLanguage(e.target.value as Language)} aria-label="Website language">{languages.map(item=><option key={item.code} value={item.code}>{item.label}</option>)}</select></label>
          <button type="button" className="booking-back-link" onClick={()=>{const ref=document.referrer;if(ref && new URL(ref).origin===window.location.origin){window.history.back();}else{window.location.href="/";}}}>← {t.back}</button>
        </div>
      </header>

      <section className="booking-intro">
        <p className="booking-eyebrow"><i /> {t.eyebrow}</p>
        <h1>{t.title}<br/><em>{t.accent}</em></h1>
        <p className="booking-lead">{t.intro}</p>
        <div className="booking-meta"><span>DJ VAN HARDEN</span><span>UNDERGROUND DNA</span><span>INTERNATIONAL BOOKINGS</span></div>
      </section>

      <section className="booking-form-section">
        <div className="booking-form-heading"><span>01 / {t.contact}</span><i /></div>
        <form className="booking-form" onSubmit={submit}>
          <div className="booking-form-grid">
            <label><span>{t.name} *</span><input name="name" autoComplete="name" required placeholder=" " /></label>
            <label><span>{t.email} *</span><input name="email" type="email" autoComplete="email" required placeholder=" " /></label>
            <label><span>{t.company}</span><input name="company" autoComplete="organization" placeholder=" " /></label>
            <label><span>{t.type} *</span><select name="type" required defaultValue=""><option value="" disabled>{t.select}</option><option>{t.booking}</option><option>{t.festival}</option><option>{t.club}</option><option>{t.private}</option><option>{t.collaboration}</option><option>{t.other}</option></select></label>
          </div>

          <div className="booking-form-heading"><span>02 / {t.event}</span><i /></div>
          <div className="booking-form-grid">
            <label><span>{t.date}</span><input name="date" type="date" /></label>
            <label><span>{t.city}</span><input name="city" autoComplete="address-level2" placeholder=" " /></label>
            <label><span>{t.country}</span><input name="country" autoComplete="country-name" placeholder=" " /></label>
            <label><span>{t.venue}</span><input name="venue" placeholder=" " /></label>
            <label><span>{t.guests}</span><input name="guests" type="number" min="1" placeholder=" " /></label>
            <label className="booking-response-language"><span>{t.preferred}</span><select value={responseLanguage} onChange={e=>setResponseLanguage(e.target.value as Language)}>{languages.map(item=><option key={item.code} value={item.code}>{item.label}</option>)}</select></label>
          </div>

          <label className="booking-message"><span>{t.message} *</span><textarea name="message" rows={6} required placeholder=" " /></label>
          <p className="booking-privacy">{t.required}. {t.privacy}</p>
          <button className="booking-submit" type="submit"><span>{t.send}</span><b>↗</b></button>
          {notice && <p className="booking-notice" role="status">{notice}</p>}
        </form>
      </section>

      <footer className="booking-footer"><span>DJ VAN HARDEN</span><span>NO COMPROMISE. JUST THE SOUND.</span><span>© 2026 VAN HARDEN</span></footer>
    </main>
  );
}
