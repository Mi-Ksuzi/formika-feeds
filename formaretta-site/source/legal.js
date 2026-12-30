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
      ["Cookies and saved molds", ["We have no advertising cookies. Wix sets a few technical ones that keep the site running and safe.", "Google Analytics counts visits for us: the pages, country, device and the site you came from. It sets its own cookies.", "In Europe we ask you first. Elsewhere it runs until you turn it off here. <button class='link' type='button' data-stats-change>Change my choice</button>", "Your saved molds stay in your browser. We do not see the list until you send it."]],
      ["How long we keep it", ["As long as we need it to talk about your enquiry or order, and as long as accounting law requires if you buy.", "You can ask us to delete it sooner."]],
      ["Photos on this site", ["The photos belong to Formaretta.", "If you want to use one, write to us first and tell us where it will appear."], "photos"],
      ["Your rights", [`Write to ${MAIL} to see, correct or delete your details, or to object to their use.`, "You can also complain to the data protection authority in your country."]],
    ], date: "Updated 30 December 2026", ask: "May we count your visit with Google Analytics? It shows us which pages people read and from which country.", yes: "Yes", no: "No", stats: "Visit statistics",
  },
  de: {
    nav: "Kontakt und Datenschutz", meta: ["Kontakt und Datenschutz | Formaretta", "Wer Formaretta betreibt, wie Sie uns erreichen und was mit Ihren Angaben geschieht."],
    h: "Kontakt und Datenschutz", lead: "Wer diese Website betreibt, wie Sie uns erreichen und was wir mit Ihren Angaben machen.",
    form: 'Wir nutzen diese Angaben nur, um Ihnen zu antworten. <a href="%U%">So gehen wir damit um</a>',
    s: [
      ["Wer wir sind", [`Formaretta wird betrieben von ${WHO}, eingetragene Einzelunternehmerin in der Ukraine.`, "Saporischschja, Ukraine", `E-Mail: ${MAIL}`, `Telefon: ${TEL}`]],
      ["Was Sie uns senden", ["Das Formular fragt nach Name, E-Mail, Land und den gewünschten Formen. Den Namen Ihres Geschäfts und einen Link können Sie ergänzen.", "Wir nutzen das, um Ihnen zu antworten, eine Preisliste zu erstellen und eine Bestellung zu besprechen.", "Wir verkaufen die Angaben nicht und senden Ihnen keinen Newsletter."]],
      ["Wer sie noch sieht", [`Website und Formular laufen über Wix. Dort wird Ihre Anfrage für uns gespeichert. ${wix("Datenschutz bei Wix")}`, "Unsere E-Mails laufen über Google Gmail.", "Die Schriften werden von Google geladen, dabei erhält Google Ihre IP-Adresse.", "Links zu Etsy, Faire und Instagram öffnen deren Seiten. Dort gelten deren Regeln."]],
      ["Cookies und Merkliste", ["Wir verwenden keine Werbe-Cookies. Wix setzt einige technische Cookies für Betrieb und Sicherheit.", "Google Analytics zählt für uns die Besuche: Seiten, Land, Gerät und die Website, von der Sie kommen. Dafür setzt es eigene Cookies.", "In Europa fragen wir vorher. In anderen Ländern läuft es, bis Sie es hier ausschalten. <button class='link' type='button' data-stats-change>Auswahl ändern</button>", "Ihre Merkliste bleibt in Ihrem Browser. Wir sehen sie erst, wenn Sie sie senden."]],
      ["Wie lange wir sie behalten", ["So lange, wie wir sie für Ihre Anfrage oder Bestellung brauchen, und bei einem Kauf so lange, wie die Buchhaltung es verlangt.", "Auf Ihren Wunsch löschen wir sie früher."]],
      ["Fotos auf dieser Website", ["Die Fotos gehören Formaretta.", "Wenn Sie ein Foto verwenden möchten, schreiben Sie uns vorher, wo es erscheinen soll."], "photos"],
      ["Ihre Rechte", [`Schreiben Sie an ${MAIL}, um Ihre Angaben einzusehen, zu berichtigen, zu löschen oder der Nutzung zu widersprechen.`, "Sie können sich auch bei der Datenschutzbehörde Ihres Landes beschweren."]],
    ], date: "Stand: 30. Dezember 2026", ask: "Dürfen wir Ihren Besuch mit Google Analytics zählen? So sehen wir, welche Seiten gelesen werden und aus welchem Land.", yes: "Ja", no: "Nein", stats: "Besuchsstatistik",
  },
  fr: {
    nav: "Contact et confidentialité", meta: ["Contact et confidentialité | Formaretta", "Qui gère Formaretta, comment nous joindre et ce que deviennent vos informations."],
    h: "Contact et confidentialité", lead: "Qui gère ce site, comment nous joindre et ce que nous faisons de vos informations.",
    form: 'Ces informations servent uniquement à vous répondre. <a href="%U%">Comment nous les traitons</a>',
    s: [
      ["Qui nous sommes", [`Formaretta est gérée par ${WHO}, entrepreneuse individuelle enregistrée en Ukraine.`, "Zaporijjia, Ukraine", `E-mail : ${MAIL}`, `Téléphone : ${TEL}`]],
      ["Ce que vous nous envoyez", ["Le formulaire demande votre nom, votre e-mail, votre pays et les moules souhaités. Vous pouvez ajouter le nom de votre boutique et un lien.", "Nous nous en servons pour vous répondre, préparer un tarif et parler d'une commande.", "Nous ne vendons pas ces informations et ne vous inscrivons à aucune newsletter."]],
      ["Qui d'autre les voit", [`Le site et le formulaire fonctionnent avec Wix, qui conserve votre demande pour nous. ${wix("Confidentialité chez Wix")}`, "Nos e-mails passent par Google Gmail.", "Les polices sont chargées depuis Google, qui reçoit donc votre adresse IP.", "Les liens vers Etsy, Faire et Instagram ouvrent leurs sites, où leurs propres règles s'appliquent."]],
      ["Cookies et sélection", ["Nous n'avons pas de cookies publicitaires. Wix en pose quelques-uns, techniques, pour le fonctionnement et la sécurité du site.", "Google Analytics compte les visites pour nous : pages, pays, appareil et site d'où vous venez. Il pose ses propres cookies.", "En Europe, nous vous demandons d'abord. Ailleurs, il fonctionne jusqu'à ce que vous le désactiviez ici. <button class='link' type='button' data-stats-change>Modifier mon choix</button>", "Votre sélection reste dans votre navigateur. Nous ne la voyons que si vous l'envoyez."]],
      ["Combien de temps", ["Le temps de traiter votre demande ou votre commande et, en cas d'achat, la durée exigée par la comptabilité.", "Vous pouvez demander leur suppression plus tôt."]],
      ["Photos de ce site", ["Les photos appartiennent à Formaretta.", "Pour en utiliser une, écrivez-nous d'abord en indiquant où elle paraîtra."], "photos"],
      ["Vos droits", [`Écrivez à ${MAIL} pour consulter, corriger ou supprimer vos informations, ou vous opposer à leur utilisation.`, "Vous pouvez aussi saisir l'autorité de protection des données de votre pays."]],
    ], date: "Mis à jour le 30 décembre 2026", ask: "Pouvons-nous compter votre visite avec Google Analytics ? Nous voyons ainsi quelles pages sont lues et depuis quel pays.", yes: "Oui", no: "Non", stats: "Statistiques de visite",
  },
};
