import type { Metadata } from 'next';
import type { Locale } from '@/lib/i18n';

const owner = {
  name: 'Martin Wyganowski',
  street: 'Robert-Hansen-Straße 60',
  city: '40593 Düsseldorf',
  email: 'contact@wyreweb.de',
};

const copy = {
  en: { privacy: 'Privacy policy', responsible: 'Controller', hosting: 'Access to this website', hostingText: 'When you visit this website, technical connection data, including your IP address, may be processed by the hosting provider to deliver the pages and maintain their security. The legal basis is Art. 6(1)(f) GDPR.', analytics: 'Vercel Web Analytics', analyticsText: 'We use Vercel Web Analytics to understand aggregated page views. According to Vercel, it does not use third-party cookies or store personal identifiers for this purpose. The legal basis is Art. 6(1)(f) GDPR.', contact: 'Contact by email', contactText: 'If you email us, we process your message and contact details to respond. The legal basis is Art. 6(1)(f) GDPR or Art. 6(1)(b) GDPR for pre-contractual enquiries.', rights: 'Your rights', rightsText: 'You may request access, rectification, erasure, restriction or portability of your data, and object to processing. You may also lodge a complaint with a data protection supervisory authority. Contact us using the email above.' },
  de: { privacy: 'Datenschutz', responsible: 'Verantwortlicher', hosting: 'Aufruf dieser Website', hostingText: 'Beim Aufruf dieser Website können technische Verbindungsdaten einschließlich Ihrer IP-Adresse durch den Hosting-Anbieter verarbeitet werden, um die Seiten auszuliefern und deren Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.', analytics: 'Vercel Web Analytics', analyticsText: 'Wir verwenden Vercel Web Analytics, um zusammengefasste Seitenaufrufe auszuwerten. Laut Vercel werden dabei keine Drittanbieter-Cookies eingesetzt und keine personenbezogenen Kennungen gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.', contact: 'Kontakt per E-Mail', contactText: 'Wenn Sie uns eine E-Mail senden, verarbeiten wir Ihre Nachricht und Kontaktdaten zur Beantwortung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO oder bei vorvertraglichen Anfragen Art. 6 Abs. 1 lit. b DSGVO.', rights: 'Ihre Rechte', rightsText: 'Sie haben insbesondere Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit sowie ein Widerspruchsrecht. Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren. Kontaktieren Sie uns über die oben genannte E-Mail-Adresse.' },
  es: { privacy: 'Privacidad', responsible: 'Responsable', hosting: 'Acceso a este sitio', hostingText: 'Al visitar este sitio, el proveedor de alojamiento puede procesar datos técnicos de conexión, incluida su dirección IP, para servir las páginas y garantizar su seguridad. La base jurídica es el art. 6.1.f del RGPD.', analytics: 'Vercel Web Analytics', analyticsText: 'Utilizamos Vercel Web Analytics para analizar visitas agregadas. Según Vercel, no emplea cookies de terceros ni almacena identificadores personales para este fin. La base jurídica es el art. 6.1.f del RGPD.', contact: 'Contacto por correo electrónico', contactText: 'Si nos escribe, procesamos su mensaje y datos de contacto para responder. La base jurídica es el art. 6.1.f del RGPD o el art. 6.1.b para consultas precontractuales.', rights: 'Sus derechos', rightsText: 'Puede solicitar acceso, rectificación, supresión, limitación o portabilidad de sus datos, así como oponerse a su tratamiento. También puede reclamar ante una autoridad de protección de datos. Escríbanos a la dirección indicada arriba.' },
} satisfies Record<Locale, Record<string, string>>;

const details = {
  en: {
    hosting: 'This website is hosted by Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. When pages are requested, Vercel processes technical connection data such as the IP address, requested URL, time of access and browser information to deliver the site and protect its operation. The legal basis is Art. 6(1)(f) GDPR. Data is retained only as long as needed for these purposes or applicable legal obligations. Vercel may process data in the USA and use subprocessors. See Vercel’s privacy notice for details.',
    language: 'Language preference',
    languageText: 'When you choose a language, your browser stores it locally under “chatoverlays-locale” so the site can open in your preferred language next time. You can remove this setting in your browser. The storage supports the language option you requested.',
    retention: 'Retention and data transfers',
    retentionText: 'We delete email enquiries when they are no longer needed, subject to statutory retention duties. Vercel says that the temporary visitor identifier used by Web Analytics expires after 24 hours. Aggregated statistics may remain available according to the Vercel plan. Vercel may process data outside the European Economic Area, including in the USA. Information about transfer safeguards is available in Vercel’s data processing terms.',
  },
  de: {
    hosting: 'Diese Website wird bei Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA, gehostet. Bei Seitenaufrufen verarbeitet Vercel technische Verbindungsdaten wie IP-Adresse, aufgerufene URL, Zeitpunkt und Browserdaten, um die Seite auszuliefern und ihren Betrieb zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden nur so lange aufbewahrt, wie dies für diese Zwecke oder gesetzliche Pflichten nötig ist. Vercel kann Daten in den USA verarbeiten und Unterauftragnehmer einsetzen. Einzelheiten stehen in der Datenschutzerklärung von Vercel.',
    language: 'Sprachwahl',
    languageText: 'Wenn Sie eine Sprache auswählen, speichert Ihr Browser sie unter „chatoverlays-locale“ lokal, damit die Website beim nächsten Besuch in Ihrer bevorzugten Sprache öffnet. Sie können diese Einstellung im Browser löschen. Die Speicherung dient der von Ihnen gewählten Sprachfunktion.',
    retention: 'Speicherdauer und Datenübermittlung',
    retentionText: 'E-Mail-Anfragen löschen wir, sobald sie für die Bearbeitung nicht mehr benötigt werden, soweit keine gesetzlichen Aufbewahrungspflichten bestehen. Laut Vercel verfällt die vorübergehende Besucherkennung von Web Analytics nach 24 Stunden. Zusammengefasste Statistiken können entsprechend dem Vercel-Tarif länger verfügbar bleiben. Vercel kann Daten außerhalb des Europäischen Wirtschaftsraums, auch in den USA, verarbeiten. Informationen zu Schutzmaßnahmen für solche Übermittlungen finden Sie in den Datenschutzbedingungen von Vercel.',
  },
  es: {
    hosting: 'Este sitio se aloja en Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, EE. UU. Al solicitar una página, Vercel procesa datos técnicos como la dirección IP, la URL, la hora y datos del navegador para entregar el sitio y proteger su funcionamiento. La base jurídica es el art. 6.1.f del RGPD. Los datos se conservan mientras sean necesarios para estos fines o por obligación legal. Vercel puede procesarlos en EE. UU. y recurrir a subencargados. Consulte su aviso de privacidad.',
    language: 'Idioma preferido',
    languageText: 'Cuando elige un idioma, su navegador lo guarda localmente con la clave “chatoverlays-locale” para abrir el sitio en ese idioma en futuras visitas. Puede eliminar esta preferencia en el navegador. El almacenamiento sirve a la función de idioma que ha elegido.',
    retention: 'Conservación y transferencias',
    retentionText: 'Eliminamos las consultas por correo cuando ya no son necesarias, salvo obligaciones legales de conservación. Según Vercel, el identificador temporal de Web Analytics caduca a las 24 horas. Las estadísticas agregadas pueden permanecer disponibles según el plan contratado. Vercel puede procesar datos fuera del Espacio Económico Europeo, incluso en EE. UU. Consulte las condiciones de tratamiento de datos de Vercel para conocer las garantías de transferencia.',
  },
} satisfies Record<Locale, Record<string, string>>;

function Contact() {
  return <address>{owner.name}<br/>{owner.street}<br/>{owner.city}<br/>Deutschland<br/><a href={`mailto:${owner.email}`}>{owner.email}</a></address>;
}

export function legalMetadata(locale: Locale, kind: 'imprint' | 'privacy'): Metadata {
  return { title: kind === 'imprint' ? 'Impressum' : copy[locale].privacy, robots: { index: false, follow: true } };
}

export function ImprintPage() {
  return <div className="wrap legal-page"><article className="legal-card"><h1>Impressum</h1><p>Angaben gemäß § 5 DDG</p><Contact/></article></div>;
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const d = details[locale];
  return <div className="wrap legal-page"><article className="legal-card"><h1>{t.privacy}</h1><section><h2>{t.responsible}</h2><Contact/></section><section><h2>{t.hosting}</h2><p>{d.hosting}</p><p><a href="https://vercel.com/legal/privacy-notice">Vercel Privacy Notice</a></p></section><section><h2>{t.analytics}</h2><p>{t.analyticsText}</p><p>{locale === 'de' ? 'ChatStyle-Links öffnen eine kurze Weiterleitungsseite. Deren Aufrufe zeigen uns, wie oft Besucher pro Template zu ChatStyle wechseln.' : locale === 'es' ? 'Los enlaces a ChatStyle abren una breve página de redirección. Sus visitas nos muestran cuántos usuarios van a ChatStyle por plantilla.' : 'ChatStyle links open a short redirect page. Its page views show how many visitors leave for ChatStyle by template.'}</p><p><a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a></p></section><section><h2>{d.language}</h2><p>{d.languageText}</p></section><section><h2>{t.contact}</h2><p>{t.contactText}</p></section><section><h2>{d.retention}</h2><p>{d.retentionText}</p><p><a href="https://vercel.com/legal/dpa">Vercel Data Processing Addendum</a></p></section><section><h2>{t.rights}</h2><p>{t.rightsText}</p></section></article></div>;
}
