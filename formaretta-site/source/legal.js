/* Contacts and privacy page. The repository is public, so the contacts are marks here;
   they get their values only while the site is being uploaded to Wix. */
const WHO = '<strong>%%OWNER%%</strong>', MAIL = '<a href="mailto:%%EMAIL%%">%%EMAIL%%</a>', TEL = '<a href="tel:%%PHONE%%">%%PHONE%%</a>';
const wix = (t) => `<a href="https://www.wix.com/about/privacy" rel="noopener">${t}</a>`;
module.exports = {
  en: {
    nav: "Contact and privacy", meta: ["Contact and privacy | Formaretta", "Who runs Formaretta, how to reach us, and what happens to the details you send."],
    h: "Contact and privacy", lead: "Who runs this site, how to reach us, and what we do with the details you send.",
    form: 'We use these details only to answer you. <a href="%U%">How we handle them</a>',
    s: [
      ["Who we are", [`Formaretta is run by ${WHO}, a sole proprietor registered in Ukraine.`, "Zaporizhzhia, Ukraine", `Email: ${MAIL}`, `Phone: ${TEL}`]],
      ["What you send us", ["The enquiry form asks for your name, email, country and the molds you need. You can add your shop name and a link.", "We use this to answer you, prepare a price list and discuss an order.", "We do not sell it, and we do not add you to a newsletter."]],
      ["Who else sees it", [`The site and the form run on Wix, which stores the enquiry for us. ${wix("Wix privacy policy")}`, "Our email runs on Google Gmail.", "The fonts load from Google, so Google receives your IP address.", "Links to Etsy, Faire and Instagram open their sites, where their own rules apply."]],
      ["Cookies and saved molds", ["We have no advertising or analytics cookies. Wix sets a few technical ones that keep the site running and safe.", "Your saved molds stay in your browser. We do not see the list until you send it."]],
      ["How long we keep it", ["As long as we need it to talk about your enquiry or order, and as long as accounting law requires if you buy.", "You can ask us to delete it sooner."]],
      ["Photos on this site", ["The photos belong to Formaretta.", "If you want to use one, write to us first and tell us where it will appear."], "photos"],
      ["Your rights", [`Write to ${MAIL} to see, correct or delete your details, or to object to their use.`, "You can also complain to the data protection authority in your country."]],
    ], date: "Updated 29 December 2026",
  },
  de: {
    nav: "Kontakt und Datenschutz", meta: ["Kontakt und Datenschutz | Formaretta", "Wer Formaretta betreibt, wie Sie uns erreichen und was mit Ihren Angaben geschieht."],
    h: "Kontakt und Datenschutz", lead: "Wer diese Website betreibt, wie Sie uns erreichen und was wir mit Ihren Angaben machen.",
    form: 'Wir nutzen diese Angaben nur, um Ihnen zu antworten. <a href="%U%">So gehen wir damit um</a>',
    s: [
      ["Wer wir sind", [`Formaretta wird betrieben von ${WHO}, eingetragene Einzelunternehmerin in der Ukraine.`, "Saporischschja, Ukraine", `E-Mail: ${MAIL}`, `Telefon: ${TEL}`]],
      ["Was Sie uns senden", ["Das Formular fragt nach Name, E-Mail, Land und den gewünschten Formen. Den Namen Ihres Geschäfts und einen Link können Sie ergänzen.", "Wir nutzen das, um Ihnen zu antworten, eine Preisliste zu erstellen und eine Bestellung zu besprechen.", "Wir verkaufen die Angaben nicht und senden Ihnen keinen Newsletter."]],
      ["Wer sie noch sieht", [`Website und Formular laufen über Wix. Dort wird Ihre Anfrage für uns gespeichert. ${wix("Datenschutz bei Wix")}`, "Unsere E-Mails laufen über Google Gmail.", "Die Schriften werden von Google geladen, dabei erhält Google Ihre IP-Adresse.", "Links zu Etsy, Faire und Instagram öffnen deren Seiten. Dort gelten deren Regeln."]],
      ["Cookies und Merkliste", ["Wir verwenden keine Werbe- oder Analyse-Cookies. Wix setzt einige technische Cookies für Betrieb und Sicherheit.", "Ihre Merkliste bleibt in Ihrem Browser. Wir sehen sie erst, wenn Sie sie senden."]],
      ["Wie lange wir sie behalten", ["So lange, wie wir sie für Ihre Anfrage oder Bestellung brauchen, und bei einem Kauf so lange, wie die Buchhaltung es verlangt.", "Auf Ihren Wunsch löschen wir sie früher."]],
      ["Fotos auf dieser Website", ["Die Fotos gehören Formaretta.", "Wenn Sie ein Foto verwenden möchten, schreiben Sie uns vorher, wo es erscheinen soll."], "photos"],
      ["Ihre Rechte", [`Schreiben Sie an ${MAIL}, um Ihre Angaben einzusehen, zu berichtigen, zu löschen oder der Nutzung zu widersprechen.`, "Sie können sich auch bei der Datenschutzbehörde Ihres Landes beschweren."]],
    ], date: "Stand: 29. Dezember 2026",
  },
  fr: {
    nav: "Contact et confidentialité", meta: ["Contact et confidentialité | Formaretta", "Qui gère Formaretta, comment nous joindre et ce que deviennent vos informations."],
    h: "Contact et confidentialité", lead: "Qui gère ce site, comment nous joindre et ce que nous faisons de vos informations.",
    form: 'Ces informations servent uniquement à vous répondre. <a href="%U%">Comment nous les traitons</a>',
    s: [
      ["Qui nous sommes", [`Formaretta est gérée par ${WHO}, entrepreneuse individuelle enregistrée en Ukraine.`, "Zaporijjia, Ukraine", `E-mail : ${MAIL}`, `Téléphone : ${TEL}`]],
      ["Ce que vous nous envoyez", ["Le formulaire demande votre nom, votre e-mail, votre pays et les moules souhaités. Vous pouvez ajouter le nom de votre boutique et un lien.", "Nous nous en servons pour vous répondre, préparer un tarif et parler d'une commande.", "Nous ne vendons pas ces informations et ne vous inscrivons à aucune newsletter."]],
      ["Qui d'autre les voit", [`Le site et le formulaire fonctionnent avec Wix, qui conserve votre demande pour nous. ${wix("Confidentialité chez Wix")}`, "Nos e-mails passent par Google Gmail.", "Les polices sont chargées depuis Google, qui reçoit donc votre adresse IP.", "Les liens vers Etsy, Faire et Instagram ouvrent leurs sites, où leurs propres règles s'appliquent."]],
      ["Cookies et sélection", ["Nous n'avons ni cookies publicitaires ni cookies de mesure d'audience. Wix en pose quelques-uns, techniques, pour le fonctionnement et la sécurité du site.", "Votre sélection reste dans votre navigateur. Nous ne la voyons que si vous l'envoyez."]],
      ["Combien de temps", ["Le temps de traiter votre demande ou votre commande et, en cas d'achat, la durée exigée par la comptabilité.", "Vous pouvez demander leur suppression plus tôt."]],
      ["Photos de ce site", ["Les photos appartiennent à Formaretta.", "Pour en utiliser une, écrivez-nous d'abord en indiquant où elle paraîtra."], "photos"],
      ["Vos droits", [`Écrivez à ${MAIL} pour consulter, corriger ou supprimer vos informations, ou vous opposer à leur utilisation.`, "Vous pouvez aussi saisir l'autorité de protection des données de votre pays."]],
    ], date: "Mis à jour le 29 décembre 2026",
  },
};
