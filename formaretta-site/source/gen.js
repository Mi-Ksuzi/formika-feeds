const MD = "https://static.wixstatic.com/media/";
const fit = (id, w, h) => MD + "3b7122_" + id + "~mv2.jpg/v1/fill/w_" + w + ",h_" + h + ",al_c,q_85,enc_auto/" + id + ".jpg";
const P = { berries: "85a5bc9886ae4fa99b579b452bc5ab60", sweets: "c0f2fe4d3c264a3ca572b4ac97bf9f87", crystal: "3031d21552b043aeace280c7986315f6", lamp: "9e149f0f0fb44e048a0ebba7ebb51912", hen: "a9856423dcb34127958e3a3767e71381", three: "17236310c114469c88e597f98b822aa1" };
const uk = (o) => JSON.parse(JSON.stringify(o).replace(/ \(0\.8 in\)/g, "").replace(/mold(?!s?":)/g, "mould").replace(/Mold(?! Atelier|s?":)/g, "Mould").replace(/gray/g, "grey"));
const en = {
  lang: "en", pre: "", home: "index.html", market: "International",
  nav: ["Collections", "All molds", "Production", "For shops", "Guides"], skip: "Skip to content", foot: "Silicone molds, designed and cast by hand in Ukraine", country: "Country",
  meta: {
    home: ["Formaretta | Silicone Mold Maker from Ukraine", "Formaretta designs and casts deep, glossy silicone molds in Ukraine. See the collections, our production and wholesale options for shops."],
    collections: ["Silicone Mold Collections | Formaretta", "Silicone molds in themed collections: Christmas candies, Easter, miniature jars and shapes for plaster."],
    collection: ["Collection | Formaretta", "A themed collection of silicone molds, made by hand in Ukraine."],
    mold: ["Silicone Mold | Formaretta", "A silicone mold designed and cast by hand in Ukraine."],
    production: ["How We Make Silicone Molds | Formaretta", "From a 3D model to a hand-polished master and a platinum silicone mold. See how Formaretta works."],
    guide: ["How to Work with Silicone Molds | Formaretta", "Pouring, demolding and caring for silicone molds. A guide for shops, workshops and makers."],
    wholesale: ["Wholesale Silicone Molds | Made in Ukraine | Formaretta", "Wholesale silicone molds for craft and resin shops, from our own studio in Ukraine. Request the price list."]
  },
  hero: { photo: "berries", alt: "A deep candy-shaped silicone mold holding red berries and green leaves", h: "Handmade silicone molds for <i>resin and plaster</i>", p: "Designed and cast in our own studio in Ukraine. For shops, workshops and makers.", a: "See the collections", b: "Wholesale prices" },
  colH: "Our collections", colMore: "All collections",
  why: { h: "What sets our molds apart", photo: "crystal", alt: "A clear resin round with dried flowers inside and a crystal edge", l: [["Room inside", "Our deepest figures give you 2 cm (0.8 in). Berries, twigs and dimensional dried flowers fit without being pressed flat."], ["Gloss from the mold", "We polish the master model by hand, and that polish carries over to the casting. Molded sides need no sanding."], ["Our own shapes", "We design every figure ourselves, so your customers will not see it in every other shop."]] },
  focus: { photo: "three", alt: "A silicone mold with three candy shapes", h: "Candies for the Christmas tree", p: "Ukrainian families used to hang real wrapped candies on the tree. We turned that memory into deep molds you can fill with flowers and berries.", a: "See the candies", c: "christmas-candies" },
  shops: { h: "Do you sell to makers?", p: "Tell us about your shop. We will send the wholesale price list and shipping options for your country.", a: "Request the price list", b: "Read the guides" },
  cases: "What makers and shops do with our molds", stock: "Where to find Formaretta",
  prod: { h: "One studio, from sketch to mold", lead: "Nothing here is bought in ready-made. The shape, the master model and the mold all come from our own studio in Ukraine.", steps: [["We design in 3D", "Each figure starts as our own model. Depth, wall thickness and the pouring side are planned for the material you will cast."], ["We print the master", "We print the model on our own printer. That lets us correct a shape before it joins a collection."], ["We polish by hand", "Every scratch on the master would show on your casting, so we sand and polish until the surface is glossy."], ["We cast the mold", "We pour platinum silicone made in Ukraine. It has no smell, does not shrink and stands up to the heat of curing resin."]], h2: "Who we are", p2: "Formaretta is the international name of our studio. It was previously known as Mold Atelier. In Ukraine, our molds are sold through our own store, Formika." },
  guide: { h: "How to work with our molds", lead: "Share this page with your team and your customers. You can print it or save it as a PDF.", print: "Print or save as PDF", s: [
    ["Before you pour", ["Set the mold on a level surface and check that it is clean and dry.", "If the mold is open along one side, spread the edges, place your flowers, close it and wrap it tightly with thin tape.", "Use fully dried flowers. Moisture turns them brown and clouds the resin."]],
    ["Casting epoxy resin", ["Check the resin amount on the mold's page.", "Follow the maximum pour depth given by your resin maker. Deep shapes may need two layers.", "The open top of a candy mold needs a thin doming layer after the first pour has cured.", "Keep UV resin for the finishing layer, small repairs and decoration."]],
    ["Casting plaster", ["Choose a shape marked as suitable for plaster.", "Mix by the instructions on your plaster, pour slowly and tap the mold to release bubbles.", "Let the casting set fully before you bend the mold, then let it dry before painting or sealing."]],
    ["Demolding and care", ["Wait for a full cure. Pull the silicone away from the casting, not the casting out of the silicone.", "Lift cured resin off with clear tape. The mold does not need washing.", "Rinse plaster dust off with lukewarm water and let the mold dry.", "Store molds flat, away from sunlight and sharp tools."]]],
    docH: "Documents", docP: "Do you need a document for import or for your shop? Write to us, and we will tell you what we can provide.", docA: "Ask for a document" },
  whole: { h: "Molds for your shop or workshop", lead: "We make silicone molds in our own studio in Ukraine and supply craft and resin shops worldwide.", h1: "What your customers get", l1: ["Shapes designed by us, in collections that look good together", "Deep figures with room for whole dried flowers", "A glossy finish on every molded side", "Platinum silicone and smooth side edges"], h2: "How it works", l2: ["You choose the designs and can mix them in one order", "We send the price list, production time and shipping options for your country", "You set your own retail price"], one: "Need a single mold? Use the Etsy link on the mold's page.", faire: "Prefer to order on Faire? Open our Faire shop", form: "Request the price list", load: "Loading the form…" },
  form: {},
  t: { all: "All collections", molds: "Molds in this collection", price: "Request wholesale prices", etsy: "Buy one on Etsy", see: "See the collection", size: "Finished piece", cav: "Cavities", resin: "Resin needed", mat: "Material", matv: "Platinum silicone", cast: "Cast with", castR: "Epoxy resin", castP: "Epoxy resin, plaster", more: "More in this collection", err: "This page did not load. Refresh it to try again.", none: "We could not find this page", photo: "Show photo", ferr: "", thanks: "Thank you. We will reply by email.", ffail: "The form did not load. Refresh the page or write to us on Instagram.", opt: "optional", choose: "Choose one", send: "" }
};
Object.assign(en.meta, { molds: ["All Silicone Molds | Formaretta", "Browse every Formaretta silicone mold by material, depth and theme."], saved: ["Your Saved Molds | Formaretta", "The molds you saved, ready to send or to request prices for."] });
Object.assign(en, { phrase: "A flower lasts a week. In resin, it stays.", news: "Our latest collections", past: "Past collections", pastP: "These collections come back every year. The shapes are classic, so molds from past seasons stay relevant and will suit the seasons ahead.", tag: ["Mold manufacturer", "Wholesale catalog"], about: { h: "Why <i>Formaretta</i>", p: "One small studio does everything here: the drawing, the hand-polished master model and the finished mold.", a: "See how we work" }, favs: "Our favorites", moreMolds: "More molds", reviews: "What makers say about our molds", others: "More collections",
  dist: { h: "Become our distributor <i>in your country</i>", p: "Do you sell to makers, or know the shops that do? Tell us about your business. We will reply with the price list and terms for your country.", fill: "I would like to distribute Formaretta molds in my country." },
  savedP: { h: "Your saved molds", p: "The list stays in this browser. Send it to yourself to open it on another device.", none: "Tap the heart on any mold to save it here.", ask: "Request prices for this list", mail: "Email the list", copy: "Copy the link" } });
Object.assign(en.t, { noun: ["mold", "molds"], save: "Save", close: "Close", prev: "Previous", next: "Next", details: "All details", priceCol: "Prices for this collection", priceAll: "Prices for all collections", allMolds: "All molds", fResin: "For resin", fPlaster: "For plaster", fDeep: "Deep, 2 cm (0.8 in) and more", fMini: "Miniature", theme: "Theme", mailS: "My Formaretta molds", copy: "Copy the link", copied: "Link copied" });
const gb = uk(en);
gb.favs = "Our favourites";
gb.tag = ["Mould manufacturer", "Wholesale catalogue"];
Object.assign(en.t, { fMat: "Material", any: "All", folders: "Past collections" });
Object.assign(gb.t, { fMat: "Material", any: "All", folders: "Past collections" });
Object.assign(gb, { pre: "gb-", home: "gb.html", market: "United Kingdom", form: { "Which molds, and how many": "Which moulds, and how many" } });
gb.meta.home = ["Formaretta UK | Silicone Moulds Handmade in Ukraine", "Deep, glossy silicone moulds for resin artists and craft shops in the UK. Designed, polished and cast by hand in our own studio."];
gb.hero = { photo: "sweets", alt: "Two clear resin sweets with round centres held in a gloved hand", h: "Handmade silicone moulds for <i>flowers in resin</i>", p: "Designed and cast in our own studio in Ukraine. For craft shops, workshops and resin artists.", a: "See the collections", b: "Trade prices" };
gb.focus = { photo: "three", alt: "A silicone mould with three sweet shapes", h: "Wrapped sweets for the Christmas tree", p: "Ukrainian families used to hang real wrapped sweets on the tree. We turned that memory into deep moulds you can fill with flowers and berries.", a: "See the sweets", c: "christmas-candies" };
const de = {
  lang: "de", pre: "de-", home: "de.html", market: "Deutschland",
  nav: ["Kollektionen", "Alle Formen", "Herstellung", "Für Händler", "Anleitungen"], skip: "Zum Inhalt", foot: "Silikonformen, in der Ukraine entworfen und von Hand gegossen", country: "Land",
  meta: {
    home: ["Formaretta Deutschland | Silikonformen für Gips und Epoxidharz", "Silikonformen für Gips und Epoxidharz, in eigener Werkstatt entworfen und gegossen. Kollektionen ansehen und Händlerpreise anfragen."],
    collections: ["Silikonformen in Kollektionen | Formaretta", "Silikonformen für Gips und Epoxidharz in Kollektionen: Ostern, Weihnachten, Deko und Miniaturgläser."],
    collection: ["Kollektion | Formaretta", "Eine Kollektion von Silikonformen, von Hand in der Ukraine gefertigt."],
    mold: ["Silikonform | Formaretta", "Eine Silikonform, in der Ukraine entworfen und von Hand gegossen."],
    production: ["So entstehen unsere Silikonformen | Formaretta", "Vom 3D-Modell über das handpolierte Urmodell bis zur Form aus Platinsilikon. So arbeitet Formaretta."],
    guide: ["Anleitung für Silikonformen: Gips und Epoxidharz | Formaretta", "Gießen, Entformen und Pflege von Silikonformen. Eine Anleitung für Händler, Werkstätten und Kreative."],
    wholesale: ["Silikonformen für Händler | Formaretta", "Silikonformen für Bastel- und Kreativgeschäfte, direkt vom Hersteller. Jetzt Preisliste anfragen."]
  },
  hero: { photo: "lamp", alt: "Leuchtensockel in Steinoptik neben seiner Silikonform", h: "Silikonformen für <i>Gips</i> und Epoxidharz", p: "In eigener Werkstatt in der Ukraine entworfen und von Hand gegossen. Für Händler, Werkstätten und Kreative.", a: "Kollektionen ansehen", b: "Händlerpreise" },
  colH: "Unsere Kollektionen", colMore: "Alle Kollektionen",
  why: { h: "Was unsere Formen auszeichnet", photo: "crystal", alt: "Runder Anhänger aus klarem Harz mit Trockenblumen und Kristallrand", l: [["Saubere Kanten", "Das Urmodell polieren wir von Hand. Diese glatte Oberfläche überträgt sich auf jeden Abguss."], ["Eigene Entwürfe", "Jedes Motiv stammt von uns. Ihre Kundschaft findet es nicht in jedem zweiten Geschäft."], ["Platz für echte Blüten", "Unsere tiefsten Harzformen sind 2 cm tief. Trockenblumen, Beeren und Zweige passen im Ganzen hinein."]] },
  focus: { photo: "hen", alt: "Eierhalter in Hennenform mit eingegossenen Blüten neben Weidenkätzchen", h: "Eierhalter für den Ostertisch", p: "Henne und Hase halten je ein Ei. Gießen Sie sie aus Gips zum Bemalen oder aus Harz mit eingelegten Blüten.", a: "Zur Osterkollektion", c: "easter" },
  shops: { h: "Verkaufen Sie an Kreative?", p: "Erzählen Sie uns von Ihrem Geschäft. Wir schicken Ihnen die Preisliste und die Versandoptionen nach Deutschland.", a: "Preisliste anfragen", b: "Anleitungen lesen" },
  cases: "Was mit unseren Formen entsteht", stock: "Hier finden Sie Formaretta",
  prod: { h: "Eine Werkstatt, vom Entwurf bis zur Form", lead: "Wir kaufen nichts fertig ein. Entwurf, Urmodell und Form entstehen in unserer eigenen Werkstatt in der Ukraine.", steps: [["Wir entwerfen in 3D", "Jede Figur beginnt als eigenes Modell. Tiefe, Wandstärke und Gießseite planen wir passend zum Material."], ["Wir drucken das Urmodell", "Der Druck läuft auf unserem eigenen Drucker. So können wir eine Form nachbessern, bevor sie in eine Kollektion kommt."], ["Wir polieren von Hand", "Jeder Kratzer im Urmodell wäre im Abguss sichtbar, deshalb schleifen und polieren wir bis zum Glanz."], ["Wir gießen die Form", "Wir verwenden Platinsilikon aus ukrainischer Herstellung. Es ist geruchlos, schrumpft nicht und hält der Wärme von aushärtendem Harz stand."]], h2: "Wer wir sind", p2: "Formaretta ist der internationale Name unserer Werkstatt. Früher hießen wir Mold Atelier. In der Ukraine verkaufen wir unsere Formen über unser eigenes Geschäft Formika." },
  guide: { h: "So arbeiten Sie mit unseren Formen", lead: "Geben Sie diese Seite gern an Ihr Team und Ihre Kundschaft weiter. Sie lässt sich drucken oder als PDF speichern.", print: "Drucken oder als PDF speichern", s: [
    ["Gießen mit Gips", ["Wählen Sie eine Form, die für Gips geeignet ist.", "Mischen Sie nach den Angaben auf Ihrem Gips, gießen Sie langsam und klopfen Sie leicht an die Form, damit Blasen aufsteigen.", "Lassen Sie den Abguss ganz abbinden, bevor Sie die Form biegen. Vor dem Bemalen oder Versiegeln muss er trocknen."]],
    ["Gießen mit Epoxidharz", ["Die Harzmenge steht auf der Seite der jeweiligen Form.", "Beachten Sie die maximale Gießhöhe Ihres Harzes. Tiefe Formen brauchen manchmal zwei Schichten.", "Die offene Oberseite der Bonbonformen braucht nach dem Aushärten eine dünne Deckschicht.", "UV-Harz eignet sich für die letzte Schicht, kleine Korrekturen und Dekor."]],
    ["Formen mit seitlicher Öffnung", ["Öffnen Sie die Form, legen Sie die Blüten ein und schließen Sie sie wieder.", "Umwickeln Sie die Form vor dem Gießen fest mit dünnem Klebeband.", "Verwenden Sie nur vollständig getrocknete Blüten. Restfeuchte macht sie braun und das Harz trüb."]],
    ["Entformen und Pflege", ["Warten Sie, bis der Abguss ganz ausgehärtet ist. Ziehen Sie das Silikon vom Abguss, nicht umgekehrt.", "Harzreste nehmen Sie mit Klebeband ab. Waschen ist nicht nötig.", "Gipsstaub spülen Sie mit lauwarmem Wasser ab. Danach die Form trocknen lassen.", "Lagern Sie Formen flach, ohne direkte Sonne und fern von scharfen Werkzeugen."]]],
    docH: "Dokumente", docP: "Brauchen Sie ein Dokument für den Import oder Ihr Geschäft? Schreiben Sie uns, wir sagen Ihnen, was wir bereitstellen können.", docA: "Dokument anfragen" },
  whole: { h: "Formen für Ihr Geschäft oder Ihre Werkstatt", lead: "Wir fertigen Silikonformen in eigener Werkstatt in der Ukraine und liefern an Bastel- und Kreativgeschäfte.", h1: "Das bekommt Ihre Kundschaft", l1: ["Eigene Motive in Kollektionen, die zusammenpassen", "Formen für Gips und für Epoxidharz", "Glatte, glänzende Oberflächen und saubere Kanten", "Platinsilikon aus eigener Fertigung"], h2: "So läuft es ab", l2: ["Sie wählen die Motive und können sie in einer Bestellung mischen", "Wir schicken Preisliste, Fertigungszeit und Versandoptionen", "Ihren Verkaufspreis legen Sie selbst fest"], one: "Sie brauchen nur eine Form? Nutzen Sie den Etsy-Link auf der Seite der Form.", faire: "Lieber über Faire bestellen? Zu unserem Faire-Shop", form: "Preisliste anfragen", load: "Formular wird geladen…" },
  form: { "Your name": "Ihr Name", "Email": "E-Mail", "I am a": "Ich bin", "Shop or business name": "Name des Geschäfts", "Website or Instagram": "Website oder Instagram", "Country": "Land", "Which molds, and how many": "Welche Formen, und wie viele", "Other": "Andere", "Craft or resin shop": "Bastel- oder Harzgeschäft", "Resin artist or maker": "Künstler/in oder Kreative", "Workshop or school": "Werkstatt oder Schule" },
  t: { all: "Alle Kollektionen", molds: "Formen dieser Kollektion", price: "Händlerpreise anfragen", etsy: "Einzeln auf Etsy kaufen", see: "Kollektion ansehen", size: "Fertiges Stück", cav: "Mulden", resin: "Harzmenge", mat: "Material", matv: "Platinsilikon", cast: "Geeignet für", castR: "Epoxidharz", castP: "Epoxidharz, Gips", more: "Mehr aus dieser Kollektion", err: "Die Seite wurde nicht geladen. Bitte laden Sie sie neu.", none: "Diese Seite haben wir nicht gefunden", photo: "Foto zeigen", ferr: "Bitte prüfen Sie dieses Feld.", thanks: "Vielen Dank. Wir antworten Ihnen per E-Mail.", ffail: "Das Formular wurde nicht geladen. Laden Sie die Seite neu oder schreiben Sie uns auf Instagram.", opt: "optional", choose: "Bitte wählen", send: "Anfrage senden" }
};
const fr = {
  lang: "fr", pre: "fr-", home: "fr.html", market: "France",
  nav: ["Collections", "Tous les moules", "Fabrication", "Professionnels", "Guides"], skip: "Aller au contenu", foot: "Moules en silicone, dessinés et coulés à la main en Ukraine", country: "Pays",
  meta: {
    home: ["Formaretta France | Moules en silicone pour résine et fleurs séchées", "Moules en silicone profonds et brillants pour la résine époxy et les fleurs séchées. Dessinés, polis et coulés à la main dans notre atelier."],
    collections: ["Collections de moules en silicone | Formaretta", "Moules en silicone par collections : papillotes de Noël, Pâques, petits bocaux et formes pour le plâtre."],
    collection: ["Collection | Formaretta", "Une collection de moules en silicone, fabriqués à la main en Ukraine."],
    mold: ["Moule en silicone | Formaretta", "Un moule en silicone dessiné et coulé à la main en Ukraine."],
    production: ["Comment naissent nos moules en silicone | Formaretta", "Du modèle 3D au moule en silicone platine, en passant par un polissage à la main. Découvrez l'atelier Formaretta."],
    guide: ["Guide des moules en silicone pour résine | Formaretta", "Couler, démouler et entretenir un moule en silicone. Un guide pour les boutiques, les ateliers et les créateurs."],
    wholesale: ["Moules en silicone pour professionnels | Formaretta", "Moules en silicone pour boutiques de loisirs créatifs et de résine, en direct du fabricant. Demandez la liste de prix."]
  },
  hero: { photo: "crystal", alt: "Médaillon en résine claire avec des fleurs séchées et un bord en cristaux", h: "Moules en silicone pour <i>la résine et les fleurs</i>", p: "Dessinés et coulés à la main dans notre atelier en Ukraine. Pour les boutiques, les ateliers et les créateurs.", a: "Voir les collections", b: "Tarifs professionnels" },
  colH: "Nos collections", colMore: "Toutes les collections",
  why: { h: "Ce qui distingue nos moules", photo: "berries", alt: "Moule en forme de bonbon garni de baies rouges et de feuilles", l: [["De la profondeur", "Nos formes les plus profondes offrent 2 cm. Fleurs séchées en volume, baies et brindilles y tiennent sans être aplaties."], ["Une brillance immédiate", "Nous polissons le modèle original à la main, et ce poli se retrouve sur la résine. Les faces moulées n'ont pas besoin d'être poncées."], ["Nos propres dessins", "Chaque forme est née dans notre atelier. Vos clients ne la verront pas dans toutes les boutiques."]] },
  focus: { photo: "three", alt: "Moule en silicone avec trois formes de bonbon", h: "Des papillotes en résine pour le sapin", p: "En Ukraine, les familles accrochaient de vrais bonbons au sapin. Ce souvenir est devenu une collection de moules à garnir de fleurs et de baies.", a: "Voir les papillotes", c: "christmas-candies" },
  shops: { h: "Vous vendez aux créateurs ?", p: "Parlez-nous de votre boutique. Nous vous enverrons la liste de prix et les options de livraison vers la France.", a: "Demander la liste de prix", b: "Lire les guides" },
  cases: "Ce que l'on crée avec nos moules", stock: "Où trouver Formaretta",
  prod: { h: "Un seul atelier, du dessin au moule", lead: "Nous n'achetons rien de tout fait. Le dessin, le modèle original et le moule naissent dans notre atelier en Ukraine.", steps: [["Nous dessinons en 3D", "Chaque forme commence par notre propre modèle. Nous prévoyons la profondeur, l'épaisseur et le côté de coulée selon la matière."], ["Nous imprimons l'original", "Nous l'imprimons sur notre propre machine. Nous pouvons ainsi corriger une forme avant qu'elle n'entre dans une collection."], ["Nous polissons à la main", "La moindre rayure se verrait sur votre pièce, alors nous ponçons et polissons jusqu'à la brillance."], ["Nous coulons le moule", "Nous utilisons un silicone platine fabriqué en Ukraine. Il est sans odeur, ne rétrécit pas et supporte la chaleur de la résine."]], h2: "Qui sommes-nous", p2: "Formaretta est le nom international de notre atelier. Il s'appelait auparavant Mold Atelier. En Ukraine, nos moules sont vendus dans notre propre boutique, Formika." },
  guide: { h: "Bien travailler avec nos moules", lead: "Partagez cette page avec votre équipe et vos clients. Vous pouvez l'imprimer ou l'enregistrer en PDF.", print: "Imprimer ou enregistrer en PDF", s: [
    ["Avant de couler", ["Posez le moule bien à plat et vérifiez qu'il est propre et sec.", "Si le moule s'ouvre sur le côté, écartez les bords, placez les fleurs, refermez et entourez-le fermement de ruban adhésif fin.", "Utilisez des fleurs parfaitement sèches. L'humidité les brunit et trouble la résine."]],
    ["Couler la résine époxy", ["La quantité de résine est indiquée sur la page de chaque moule.", "Respectez l'épaisseur maximale de coulée de votre résine. Une forme profonde peut demander deux couches.", "Le dessus ouvert des moules bonbon demande une fine couche de finition après durcissement.", "Réservez la résine UV à la dernière couche, aux petites retouches et au décor."]],
    ["Couler le plâtre", ["Choisissez une forme adaptée au plâtre.", "Suivez le dosage indiqué sur votre plâtre, versez lentement et tapotez le moule pour chasser les bulles.", "Attendez la prise complète avant de plier le moule, puis laissez sécher avant de peindre ou de vernir."]],
    ["Démoulage et entretien", ["Attendez le durcissement complet. Écartez le silicone de la pièce, sans tirer sur la pièce.", "Retirez les restes de résine avec du ruban adhésif. Inutile de laver le moule.", "Rincez la poussière de plâtre à l'eau tiède et laissez sécher.", "Rangez les moules à plat, à l'abri du soleil et des outils coupants."]]],
    docH: "Documents", docP: "Vous avez besoin d'un document pour l'importation ou pour votre boutique ? Écrivez-nous, nous vous dirons ce que nous pouvons fournir.", docA: "Demander un document" },
  whole: { h: "Des moules pour votre boutique ou votre atelier", lead: "Nous fabriquons nos moules en silicone dans notre atelier en Ukraine et livrons les boutiques de loisirs créatifs et de résine.", h1: "Ce que reçoivent vos clients", l1: ["Des formes originales, en collections qui vont bien ensemble", "Des figures profondes pour des fleurs séchées entières", "Une finition brillante sur chaque face moulée", "Un silicone platine et des bords nets"], h2: "Comment ça marche", l2: ["Vous choisissez les modèles et pouvez les mélanger dans une commande", "Nous envoyons la liste de prix, le délai de fabrication et les options de livraison", "Vous fixez librement votre prix de vente"], one: "Il vous faut un seul moule ? Suivez le lien Etsy sur la page du moule.", faire: "Vous préférez commander sur Faire ? Voir notre boutique Faire", form: "Demander la liste de prix", load: "Chargement du formulaire…" },
  form: { "Your name": "Votre nom", "Email": "E-mail", "I am a": "Vous êtes", "Shop or business name": "Nom de la boutique", "Website or Instagram": "Site ou Instagram", "Country": "Pays", "Which molds, and how many": "Quels moules, et en quelle quantité", "Other": "Autre", "Craft or resin shop": "Boutique de loisirs créatifs ou de résine", "Resin artist or maker": "Artiste ou créateur", "Workshop or school": "Atelier ou école" },
  t: { all: "Toutes les collections", molds: "Les moules de cette collection", price: "Demander les tarifs professionnels", etsy: "Acheter à l'unité sur Etsy", see: "Voir la collection", size: "Pièce finie", cav: "Empreintes", resin: "Résine nécessaire", mat: "Matière", matv: "Silicone platine", cast: "À couler en", castR: "Résine époxy", castP: "Résine époxy, plâtre", more: "Dans la même collection", err: "La page ne s'est pas chargée. Actualisez-la pour réessayer.", none: "Nous n'avons pas trouvé cette page", photo: "Afficher la photo", ferr: "Vérifiez ce champ.", thanks: "Merci. Nous vous répondrons par e-mail.", ffail: "Le formulaire ne s'est pas chargé. Actualisez la page ou écrivez-nous sur Instagram.", opt: "facultatif", choose: "Choisissez", send: "Envoyer la demande" }
};
Object.assign(de.meta, { molds: ["Alle Silikonformen | Formaretta", "Alle Silikonformen von Formaretta nach Material, Tiefe und Thema."], saved: ["Ihre Merkliste | Formaretta", "Ihre gemerkten Formen, zum Verschicken oder für eine Preisanfrage."] });
Object.assign(de, { phrase: "Eine Blüte hält eine Woche. Im Harz bleibt sie.", news: "Unsere neuesten Kollektionen", past: "Frühere Kollektionen", pastP: "Diese Kollektionen kehren jedes Jahr zurück. Die Motive sind klassisch, deshalb bleiben auch die Formen vergangener Saisons aktuell.", tag: ["Formenhersteller", "Großhandelskatalog"], about: { h: "Warum <i>Formaretta</i>", p: "Bei uns kommt alles aus einer kleinen Werkstatt: der Entwurf, das von Hand polierte Urmodell und die fertige Form.", a: "So arbeiten wir" }, favs: "Unsere Lieblingsformen", moreMolds: "Mehr Formen", reviews: "Was Kreative über unsere Formen sagen", others: "Weitere Kollektionen",
  dist: { h: "Werden Sie unser Vertriebspartner <i>in Ihrem Land</i>", p: "Sie verkaufen an Kreative oder kennen die passenden Geschäfte? Erzählen Sie uns von Ihrem Unternehmen. Wir antworten mit Preisliste und Konditionen für Ihr Land.", fill: "Ich möchte Formaretta in meinem Land vertreiben." },
  savedP: { h: "Ihre Merkliste", p: "Die Liste bleibt in diesem Browser. Schicken Sie sie sich selbst, um sie auf einem anderen Gerät zu öffnen.", none: "Tippen Sie bei einer Form auf das Herz, um sie hier zu merken.", ask: "Preise für diese Liste anfragen", mail: "Liste per E-Mail senden", copy: "Link kopieren" } });
Object.assign(de.t, { noun: ["Form", "Formen"], save: "Merken", close: "Schließen", prev: "Zurück", next: "Weiter", details: "Alle Details", priceCol: "Preise für diese Kollektion", priceAll: "Preise für alle Kollektionen", allMolds: "Alle Formen", fResin: "Für Harz", fPlaster: "Für Gips", fDeep: "Tief, ab 2 cm", fMini: "Miniatur", theme: "Thema", mailS: "Meine Formen von Formaretta", copy: "Link kopieren", copied: "Link kopiert" });
Object.assign(fr.meta, { molds: ["Tous les moules en silicone | Formaretta", "Tous les moules Formaretta par matière, profondeur et thème."], saved: ["Votre sélection | Formaretta", "Les moules que vous avez gardés, à envoyer ou à chiffrer."] });
Object.assign(fr, { phrase: "Une fleur dure une semaine. Dans la résine, elle reste.", news: "Nos dernières collections", past: "Collections précédentes", pastP: "Ces collections reviennent chaque année. Leurs formes sont classiques : les moules des saisons passées restent d'actualité pour les suivantes.", tag: ["Fabricant de moules", "Catalogue de gros"], about: { h: "Pourquoi <i>Formaretta</i>", p: "Tout se fait dans un seul petit atelier : le dessin, le modèle original poli à la main et le moule fini.", a: "Voir notre façon de travailler" }, favs: "Nos favoris", moreMolds: "Plus de moules", reviews: "Ce que les créateurs disent de nos moules", others: "Autres collections",
  dist: { h: "Devenez notre distributeur <i>dans votre pays</i>", p: "Vous vendez aux créateurs ou connaissez les boutiques qui le font ? Parlez-nous de votre entreprise. Nous vous répondrons avec la liste de prix et les conditions pour votre pays.", fill: "Je souhaite distribuer les moules Formaretta dans mon pays." },
  savedP: { h: "Votre sélection", p: "La liste reste dans ce navigateur. Envoyez-la-vous pour l'ouvrir sur un autre appareil.", none: "Touchez le cœur d'un moule pour le garder ici.", ask: "Demander les prix de cette liste", mail: "Envoyer la liste par e-mail", copy: "Copier le lien" } });
Object.assign(fr.t, { noun: ["moule", "moules"], save: "Garder", close: "Fermer", prev: "Précédent", next: "Suivant", details: "Tous les détails", priceCol: "Tarifs de cette collection", priceAll: "Tarifs de toutes les collections", allMolds: "Tous les moules", fResin: "Pour la résine", fPlaster: "Pour le plâtre", fDeep: "Profonds, 2 cm et plus", fMini: "Miniatures", theme: "Thème", mailS: "Mes moules Formaretta", copy: "Copier le lien", copied: "Lien copié" });
Object.assign(de.t, { fMat: "Material", any: "Alle", folders: "Frühere Kollektionen" });
Object.assign(fr.t, { fMat: "Matière", any: "Tous", folders: "Collections précédentes" });
en.sweets = "Two clear resin candies with round centers held in a gloved hand";
gb.sweets = gb.hero.alt;
de.sweets = "Zwei klare Bonbons aus Epoxidharz mit runder Mitte in einer Hand mit Handschuh";
fr.sweets = "Deux bonbons en résine claire au centre rond, tenus dans une main gantée";
Object.assign(en.t, { faire: "Order a small batch on Faire" });
Object.assign(gb.t, { faire: "Order a small batch on Faire" });
Object.assign(de.t, { faire: "Kleine Menge auf Faire bestellen" });
Object.assign(fr.t, { faire: "Commander un petit lot sur Faire" });
const EN_MAP = (w) => ({ stock: "Where to buy Formaretta", stockNav: "Where to buy", mapAlt: "World map with the shops that sell Formaretta", stockP: `Is your country not on the map yet? Buy a single ${w} with the Etsy link on its page, or <a href="#distributor">become our distributor</a>.` });
Object.assign(en, EN_MAP("mold"));
Object.assign(gb, EN_MAP("mould"));
Object.assign(de, { stock: "Hier kaufen Sie Formaretta", stockNav: "Verkaufsstellen", mapAlt: "Weltkarte mit den Geschäften, die Formaretta verkaufen", stockP: 'Ihr Land ist noch nicht auf der Karte? Eine einzelne Form kaufen Sie über den Etsy-Link auf ihrer Seite, oder <a href="#distributor">werden Sie unser Händler</a>.' });
Object.assign(fr, { stock: "Où acheter Formaretta", stockNav: "Points de vente", mapAlt: "Carte du monde des boutiques qui vendent Formaretta", stockP: 'Votre pays n\'est pas encore sur la carte ? Achetez un seul moule avec le lien Etsy sur sa page, ou <a href="#distributor">devenez notre distributeur</a>.' });
const ALL = [en, gb, de, fr];
const KEYS = ["collections", "molds", "production", "wholesale", "guide"];
const TT = "M1566 709C1566 709 1566 710 1567 710C1568 711 1571 711 1573 712C1578 714 1582 717 1585 722C1605 746 1604 805 1604 836C1604 849 1603 862 1602 874C1602 878 1600 889 1601 892C1602 897 1600 892 1603 895C1603 895 1604 895 1605 894C1607 889 1608 875 1608 869C1610 857 1612 846 1614 835C1620 798 1631 739 1657 711C1664 704 1665 705 1673 700C1674 700 1674 699 1674 698C1674 698 1674 697 1674 697C1672 695 1670 695 1668 694C1663 692 1659 687 1656 682C1639 651 1640 586 1642 551C1642 537 1643 522 1644 507C1645 502 1646 493 1646 487C1646 487 1644 487 1644 486C1644 486 1643 486 1642 486C1640 491 1640 500 1639 506C1637 524 1634 543 1631 561C1624 600 1613 654 1590 686C1586 692 1581 698 1575 702C1573 704 1569 705 1566 707C1566 707 1566 708 1566 709Z";
const sp = (n) => `<svg class="spark s${n}" viewBox="1566 486 108 411" aria-hidden="true"><path d="${TT}"/></svg>`;
const ul = (a) => `<ul class="ticks">${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;

/* Search engines. BASE is the address of the live site; DRAFT keeps every page out of search until the launch. */
const BASE = "https://www.formaretta.com";
const DRAFT = false;
// Markets open to visitors and search engines. The others keep their pages, but nothing links to them. Add "de" and "fr" after proofreading.
const LIVE = ["en", "gb"];
const isLive = (L) => LIVE.includes(L === gb ? "gb" : L.lang);
const GB = [[/mold/g, "mould"], [/Mold(?! Atelier)/g, "Mould"], [/candies/g, "sweets"], [/Candies/g, "Sweets"], [/candy/g, "sweet"], [/Candy/g, "Sweet"], [/\bcenter\b/g, "centre"], [/jewelry/g, "jewellery"], [/-liter/g, "-litre"]];
const SEO = require("./seo.js");
const LEGAL = require("./legal.js");
const speak = (L, v) => (L !== gb ? v
  : Array.isArray(v) ? v.map((x) => speak(L, x))
  : typeof v === "string" ? GB.reduce((t, [a, b]) => t.replace(a, b), v)
  : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, speak(L, x)])));
const words = (L, set) => speak(L, set[L.lang]);
const story = (L, slug) => { const s = SEO.collections[slug]; return s && (L === gb && s.gb ? s.gb : speak(L, s[L.lang])); };
for (const L of ALL) {
  const p = words(L, SEO.pages);
  L.faire = words(L, SEO.faire);
  for (const k of ["molds", "wholesale"]) L.meta[k] = p[k].slice(0, 2);
  L.meta.faire = [L.faire.title, L.faire.desc];
  L.legal = words(L, LEGAL);
  L.meta.privacy = L.legal.meta;
  L.moldsH = p.molds[2];
  L.whole.h = p.wholesale[2];
}
const attr = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const wide = (src) => src + "/v1/fill/w_1200,h_900,al_c,q_85,enc_auto/photo.jpg";
const local = (L, it, f) => {
  const v = (L === de && it[f + "De"]) || (L === fr && it[f + "Fr"]) || it[f] || "";
  return L === gb ? GB.reduce((t, [a, b]) => t.replace(a, b), v) : v;
};
// The same order of measures as in studio.js: inches first only on the international pages.
const metric = (L, v) => {
  const [, cm, inch] = v.match(/^(.*?) \(([^)]*)\)/) || [0, v, ""];
  const m = cm.replace(/ cm (?:long|across|high|wide), /g, " × ").replace(/ (?:long|across|high|wide)$/, "");
  return L === de || L === fr ? m.replace(/(\d)\.(\d)/g, "$1,$2") : L === en && inch ? `${inch} (${m})` : m;
};
// Search results cut long lines, so the brand and the last sentence go first.
const fitMeta = ([t, d]) => [t.length > 70 ? t.replace(" | Formaretta", "") : t, d.length > 165 ? d.replace(/ [^.]+\.$/, "") : d];
function moldMeta(L, m) {
  const t = local(L, m, "title"), [base, ...more] = t.split(/, (?=\d|Neck|Base)/), rest = more.length ? ", " + more.join(", ") : "";
  const size = m.size ? metric(L, m.size) : "", w = L === gb ? "mould" : "mold";
  if (L === de) return [`${t}: Silikonform für Epoxidharz${m.plaster ? " und Gips" : ""} | Formaretta`, `${local(L, m, "summary")}. Handgefertigte Silikonform für Epoxidharz${m.plaster ? " und Gips" : ""}.${size ? ` Fertiges Stück: ${size}.` : ""} Händlerpreise auf Anfrage.`];
  if (L === fr) return [(/^Moule (?!.*cristaux)/.test(base) ? `${base} en silicone pour résine${m.plaster ? " et plâtre" : ""}${rest}` : `${t} : moule en silicone pour résine${m.plaster ? " et plâtre" : ""}`) + " | Formaretta", `${local(L, m, "summary")}. Moule en silicone fait main, pour résine${m.plaster ? " et plâtre" : " époxy"}.${size ? ` Pièce finie : ${size}.` : ""} Tarifs professionnels sur demande.`];
  return [`Silicone ${base} for Resin${m.plaster ? " and Plaster" : ""}${rest} | Formaretta`, `${local(L, m, "summary")}. Handmade silicone ${w} for resin${m.plaster ? " and plaster" : ""}.${size ? ` Finished piece: ${size}.` : ""} Wholesale prices on request.`];
}
// The first sentences that fit into a search result.
const cut = (v) => v.split(/(?<=[.?!]) /).reduce((t, x) => (t && (t + " " + x).length > 165 ? t + "\u0000" : t.endsWith("\u0000") ? t : t ? t + " " + x : x), "").replace(/\u0000+/g, "");
function colMeta(L, c) {
  const t = local(L, c, "title"), i = local(L, c, "intro"), s = story(L, c.slug);
  if (s) {
    const end = words(L, SEO.tail);
    const d = cut(s[2]);
    return [s[0], d.length + end.length < 165 ? d + " " + end : d];
  }
  if (L === de) return [`${t}: Silikonformen | Formaretta`, `${i}. Handgefertigte Silikonformen direkt vom Hersteller, für Geschäfte und Werkstätten.`];
  if (L === fr) return [`${t} : moules en silicone | Formaretta`, `${i}. Moules en silicone faits main, en direct du fabricant, pour boutiques et ateliers.`];
  const w = L === gb ? "mould" : "mold";
  return [`${t}: Silicone ${w === "mold" ? "Molds" : "Moulds"} | Formaretta`, `${i}. Handmade silicone ${w}s straight from the manufacturer, for shops and workshops.`];
}
/* The map of shops. world.json holds the country shapes (made by world-shapes.js); a shop needs code, lat and lng in the Stockists table. */
const WORLD = require("./world.json");
const world = (shops) => {
  const on = new Set(shops.map((s) => s.code));
  const some = (want) => Object.entries(WORLD.shapes).filter(([c]) => on.has(c) === want).map(([, d]) => d).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WORLD.w}" height="${WORLD.h}" viewBox="0 0 ${WORLD.w} ${WORLD.h}" stroke="#fff" stroke-width=".8" stroke-linejoin="round"><path fill="#DDD3C6" d="${WORLD.rest}${some(false)}"/><path fill="#772452" d="${some(true)}"/></svg>`;
};
// Natural Earth projection, the same as in world-shapes.js.
const spot = ({ lat, lng }) => {
  const rad = Math.PI / 180, p = lat * rad, l = (((lng - WORLD.turn + 540) % 360) - 180) * rad, a = p * p, b = a * a;
  const x = l * (0.8707 - 0.131979 * a + b * (-0.013791 + b * (0.003971 * a - 0.001529 * b)));
  const y = p * (1.007226 + a * (0.015085 + b * (-0.044475 + 0.028874 * a - 0.005916 * b)));
  return [(WORLD.x + WORLD.k * x) / WORLD.w * 100, (WORLD.y - WORLD.k * y) / WORLD.h * 100].map((v) => v.toFixed(2));
};
/* cols and molds: the rows of the Wix tables, so every mold and collection gets a page of its own. */
function build({ cols, molds, shops = [] }) {
  const out = [];
  out.push({ path: "world.svg", content: world(shops) });
  const have = [...cols.map((c) => "collection-" + c.slug), ...molds.map((m) => "mold-" + m.slug)];
  for (const L of ALL) {
    const u = (k) => "/" + (k === "home" ? L.home : L.pre + k + ".html");
    const btn = (c, k, t) => `<a class="btn btn-${c}" href="${u(k)}">${t}</a>`;
    const img = (p, w, h, alt, cls) => `<img${cls ? ` class="${cls}"` : ""} src="${fit(P[p], w, h)}" alt="${alt}" width="${w}" height="${h}">`;
    const page = (key, main, own) => {
      // own: a page for one mold or collection. The plain mold and collection pages only serve rows added after the last build.
      const kind = key, it = own && own.it;
      if (it) key = key + "-" + it.slug;
      const [title, desc] = (own ? own.meta : L.meta[key]).map(attr);
      const shot = it ? wide(it.photo || it.cover) : fit(P[L.hero.photo], 1200, 900);
      const file = (M) => (key === "home" ? M.home : M.pre + key + ".html");
      const abs = (M) => BASE + "/" + file(M).replace(/^index\.html$/, "");
      const open = isLive(L) && key !== "saved" && key !== "privacy" && (own || (key !== "mold" && key !== "collection"));
      const crumbs = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
      const org = { "@type": "Organization", "@id": BASE + "/#org", name: "Formaretta", alternateName: "Mold Atelier", url: BASE + "/", logo: BASE + "/logo.svg", description: en.meta.home[1], address: { "@type": "PostalAddress", addressCountry: "UA" }, sameAs: ["https://www.instagram.com/formaretta/"] };
      const graph = key === "home" ? [org, { "@type": "WebSite", "@id": BASE + "/#site", name: "Formaretta", url: BASE + "/", publisher: { "@id": BASE + "/#org" } }]
        : it ? [{ "@type": kind === "mold" ? "ItemPage" : "CollectionPage", url: abs(L), name: own.name, description: own.meta[1], inLanguage: L === gb ? "en-GB" : L.lang, primaryImageOfPage: { "@type": "ImageObject", contentUrl: shot, caption: own.name, creditText: "Formaretta", creator: { "@type": "Organization", name: "Formaretta" }, copyrightNotice: "© Formaretta", license: BASE + u("privacy") + "#photos", acquireLicensePage: BASE + u("privacy") + "#photos" }, publisher: { "@id": BASE + "/#org" } }, crumbs(own.path.concat([[own.name, abs(L)]]))]
        : null;
      const seo = open ? `<link rel="canonical" href="${abs(L)}">
${ALL.filter(isLive).map((M) => `<link rel="alternate" hreflang="${M === gb ? "en-GB" : M.lang}" href="${abs(M)}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${abs(en)}">
<meta property="og:url" content="${abs(L)}">
<meta property="og:locale" content="${{ en: "en_US", de: "de_DE", fr: "fr_FR" }[L === gb ? "" : L.lang] || "en_GB"}">
${graph ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>\n` : ""}` : "";
      const nav = KEYS.map((k, i) => `<a href="${u(k)}"${k === kind ? ' aria-current="page"' : ""}>${L.nav[i]}</a>`).join("");
      const lands = ALL.filter((M) => isLive(M) || M === L).map((M) => `<a href="/${file(M)}" hreflang="${M === gb ? "en-GB" : M.lang}" data-keep${M === L ? ' aria-current="true"' : ""}>${M.market}</a>`).join("");
      out.push({ path: u(key).slice(1), list: !!open, content: `<!doctype html>
<html lang="${L === gb ? "en-GB" : L.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${open && !DRAFT ? '<meta name="robots" content="max-image-preview:large">' : '<meta name="robots" content="noindex">'}
${seo}<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Formaretta">
<meta property="og:image" content="${shot}">
<link rel="icon" href="/tab-icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Belleza&family=Ephesis&family=Figtree:wght@400;500&display=swap">
<link rel="stylesheet" href="/styles.css">
</head>
<body data-page="${kind}">
<a class="skip" href="#main">${L.skip}</a>
<header class="top"><a class="logo" href="${u("home")}"><img src="/mark.svg" alt="Formaretta" width="68" height="68"></a><p class="tag"><b>${L.tag[0]}</b> <span>${L.tag[1]}</span></p><a class="mine" href="${u("saved")}" aria-label="${L.savedP.h}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3C5.4 15.6 3 12.3 3 8.9 3 6.2 5.1 4.2 7.6 4.2c1.8 0 3.4 1 4.4 2.7 1-1.7 2.6-2.7 4.4-2.7 2.5 0 4.6 2 4.6 4.7 0 3.4-2.4 6.7-9 11.4Z"/></svg><span data-count></span></a><button class="burger" type="button" aria-expanded="false" aria-controls="menu">${L === de ? "Menü" : "Menu"}</button><nav id="menu" aria-label="${L === de ? "Menü" : "Menu"}">${nav}<details class="land"><summary>${L.market}</summary><div>${lands}</div></details></nav></header>
<main id="main">
${main}
</main>
<footer class="foot">
<p class="foot-line">${L.foot}</p>
<div class="foot-r"><nav aria-label="Footer">${nav}${shops.length ? `<a href="${u("home")}#where">${L.stockNav}</a>` : ""}<a href="https://www.instagram.com/formaretta/" rel="noopener">Instagram</a><a href="${u("privacy")}">${L.legal.nav}</a></nav><nav class="lands" aria-label="${L.country}">${lands}</nav></div>
</footer>
<div class="stats" data-stats role="region" aria-label="${L.legal.stats}" hidden><p>${L.legal.ask}</p><div><button class="btn" type="button" data-say="yes">${L.legal.yes}</button><button class="btn" type="button" data-say="no">${L.legal.no}</button></div></div>
<script type="application/json" id="i18n">${JSON.stringify({ x: L === de ? "De" : L === fr ? "Fr" : "", gb: L === gb, pre: L.pre, slug: it ? it.slug : undefined, have, t: L.t, form: key === "wholesale" || key === "home" ? L.form : undefined })}</script>
<script type="module" src="/${key === "wholesale" || key === "home" ? "wholesale" : "studio"}.js"></script>
<script type="module" src="/stats.js"></script>
</body>
</html>
` });
    };
    const why = (inner) => `<div class="wrap"><div class="why">${inner}</div></div>`;
    const band = `<section class="band">${why(`<h2>${L.shops.h}</h2><p>${L.shops.p}</p><div class="acts">${btn("blue", "wholesale", L.shops.a)}<a class="more" href="${u("guide")}">${L.shops.b}</a></div>${sp(3)}`)}</section>`;
    const consent = `<p class="note fine">${L.legal.form.replace("%U%", u("privacy"))}</p>`;
    const pins = shops.filter((s) => s.lat && s.lng);
    const where = pins.length ? `<section class="wrap block tight" id="where"><h2>${L.stock}</h2><div class="map${pins.length > 3 ? " many" : ""}"><img src="/world.svg" alt="${L.mapAlt}" width="${WORLD.w}" height="${WORLD.h}" loading="lazy">${pins.map((s) => { const [x, y] = spot(s); return `<a class="pin" style="left:${x}%;top:${y}%" href="${attr(s.link || "#where")}" rel="noopener"><span>${attr(local(L, s, "country"))}<b>${attr(s.title)}</b></span></a>`; }).join("")}</div>
<div class="stock">${shops.map((s) => `<div><strong>${s.link ? `<a href="${attr(s.link)}" rel="noopener">${attr(s.title)}</a>` : attr(s.title)}</strong><b>${attr(local(L, s, "country"))}</b>${s.note ? `<span>${attr(local(L, s, "note"))}</span>` : ""}</div>`).join("")}<p>${L.stockP}</p></div></section>` : "";
    page("home", `<section class="banner">${img(L.hero.photo, 1500, 1100, L.hero.alt)}<div><h1>${L.hero.h}</h1><p>${L.hero.p}</p><div class="acts">${btn("blue", "collections", L.hero.a)}<a class="more" href="${u("wholesale")}">${L.hero.b}</a></div></div></section>
<p class="phrase">${L.phrase}</p>
<section class="news"><h2>${L.news}</h2><div class="air" data-latest></div><p class="mid"><a class="more" href="${u("collections")}">${L.colMore}</a></p></section>
<section class="seasons" data-past hidden><div class="wrap files"><h2>${L.past}</h2><div class="file" data-list></div><p class="again">${L.pastP}</p></div></section>
<section>${why(`<div class="about">${img("sweets", 900, 900, L.sweets)}<div><h2>${L.about.h}</h2><p>${L.about.p}</p><dl class="facts">${L.why.l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl><a class="more" href="${u("production")}">${L.about.a}</a></div></div>`)}</section>
<section class="wrap block" hidden><h2>${L.favs}</h2><div class="grid six" data-favorites></div><p class="mid">${btn("blue", "molds", L.moreMolds)}</p></section>
<section class="wrap block tight" data-reviews hidden><h2>${L.reviews}</h2><div class="quotes"></div></section>
<section class="wrap block tight" data-cases hidden><h2>${L.cases}</h2><div class="grid"></div></section>
${where}
<section class="wrap block tight" id="distributor"><div class="two"><div><h2>${L.dist.h}</h2><p class="lead">${L.dist.p}</p>${sp(3)}</div><div class="panel"><div id="form" data-fill="${L.dist.fill}"><p class="note">${L.whole.load}</p></div>${consent}</div></div></section>`);
    page("collections", `<section class="wrap page"><h1>${L.colH}</h1><div class="tiles" data-collections></div></section>${band}`);
    const colMain = `<section class="wrap page" data-booklet></section><section class="news" data-others hidden><h2>${L.others}</h2><div class="air"></div></section>`;
    const about = (c) => {
      const s = story(L, c.slug), b = words(L, SEO.buy);
      return s ? `<section class="wrap block tight words"><div class="two"><div><h2>${s[1]}</h2><p class="lead">${s[2]}</p></div><div class="panel"><p>${b[0]}</p><div class="acts"><a class="btn btn-blue" href="${u("wholesale")}?mold=${encodeURIComponent(local(L, c, "title"))}">${b[1]}</a><a class="more" href="${u("faire")}">${b[2]}</a></div></div></div></section>` : band;
    };
    page("collection", colMain + band);
    for (const c of cols) page("collection", colMain + about(c), { it: c, name: local(L, c, "title"), meta: colMeta(L, c), path: [["Formaretta", BASE + "/" + L.home.replace(/^index\.html$/, "")], [L.nav[0], BASE + u("collections")]] });
    page("molds", `<section class="wrap page"><div data-gallery><div class="bar"><h1>${L.moldsH}</h1><div class="pick"></div></div><p class="sum" role="status"></p><div class="grid shelf"></div></div></section>${band}`);
    page("saved", `<section class="wrap page" data-saved><h1>${L.savedP.h}</h1><p class="lead">${L.savedP.p}</p><p class="note" data-none hidden>${L.savedP.none}</p><div class="acts" data-do hidden><a class="btn btn-blue" data-ask href="${u("wholesale")}">${L.savedP.ask}</a><a class="more" data-mail href="mailto:">${L.savedP.mail}</a><button class="more" type="button" data-copy>${L.savedP.copy}</button></div><div class="grid"></div></section>`);
    const moldMain = `<div class="wrap page" data-mold-page></div><section class="wrap block tight" data-also hidden><div class="head"><h2>${L.t.more}</h2></div><div class="grid"></div></section>`;
    page("mold", moldMain);
    for (const m of molds) {
      const c = cols.find((x) => x.slug === m.collection);
      page("mold", moldMain, { it: m, name: local(L, m, "title"), meta: fitMeta(moldMeta(L, m)), path: [["Formaretta", BASE + "/" + L.home.replace(/^index\.html$/, "")], [L.nav[0], BASE + u("collections")]].concat(c ? [[local(L, c, "title"), BASE + u("collection-" + c.slug)]] : []) });
    }
    page("production", `<section class="wrap page"><h1>${L.prod.h}</h1><p class="lead">${L.prod.lead}</p><ol class="steps">${L.prod.steps.map(([a, b]) => `<li><h2>${a}</h2><p>${b}</p></li>`).join("")}</ol></section>
<section class="wrap block tight"><div class="focus"><div><h2>${L.prod.h2}</h2><p class="lead">${L.prod.p2}</p></div>${img("sweets", 1000, 1000, L.sweets)}</div></section>${band}`);
    page("guide", `<section class="wrap page guide"><h1>${L.guide.h}</h1><p class="lead">${L.guide.lead}</p><button class="btn btn-blue" type="button" data-print>${L.guide.print}</button><div class="gs">${L.guide.s.map(([a, b]) => `<section><h2>${a}</h2>${ul(b)}</section>`).join("")}</div><section class="docs"><h2>${L.guide.docH}</h2><ul class="ticks" data-documents hidden></ul><p>${L.guide.docP}</p><a class="more" href="${u("wholesale")}">${L.guide.docA}</a></section></section>`);
    const F = L.faire;
    page("faire", `<section class="wrap page"><h1>${F.h}</h1><p class="lead">${F.lead}</p><div class="acts"><a class="btn btn-blue" href="${SEO.LINK}" rel="noopener">${F.a}</a></div></section>
<section class="band">${why(`<h2>${F.benH}</h2><dl class="facts perks">${F.ben.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`)}</section>
<section class="wrap block tight"><div class="two"><div><h2>${F.stepH}</h2><ol class="go">${F.steps.map((x) => `<li>${x}</li>`).join("")}</ol><p>${F.old}</p></div><div class="panel"><h2>${F.whichH}</h2><dl class="facts">${F.which.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl><div class="acts">${btn("blue", "wholesale", F.price)}</div></div></div><p class="note fine">${F.fine}</p></section>`);
    page("wholesale", `<section class="wrap page two"><div><h1>${L.whole.h}</h1><p class="lead">${L.whole.lead}</p><h2 class="h3">${L.whole.h1}</h2>${ul(L.whole.l1)}<h2 class="h3">${L.whole.h2}</h2>${ul(L.whole.l2)}<div class="tip"><h2 class="h3">${L.faire.whole}</h2><p>${L.faire.short}</p>${btn("blue", "faire", words(L, SEO.buy)[2])}</div><p>${L.whole.one}</p></div><div class="panel"><h2>${L.whole.form}</h2><div id="form"><p class="note">${L.whole.load}</p></div>${consent}</div></section>`);
    page("privacy", `<section class="wrap page guide"><h1>${L.legal.h}</h1><p class="lead">${L.legal.lead}</p><div class="gs">${L.legal.s.map(([a, b, id]) => `<section${id ? ` id="${id}"` : ""}><h2>${a}</h2>${ul(b)}</section>`).join("")}</div><p class="note">${L.legal.date}</p></section>`);
  }
  const nf = out.find((f) => f.path === "mold.html").content;
  out.push({ path: "404.html", content: nf.replaceAll(en.meta.mold[0], "Page not found | Formaretta").replaceAll(en.meta.mold[1], "This page does not exist.").replace(/hreflang="[^"]*" data-keep/g, "").replace(/\/(gb-|de-|fr-)?mold\.html/g, (m, a) => "/" + (a ? a.slice(0, 2) : "index") + ".html").replace(/<main id="main">[^]*<\/main>/, `<main id="main"><section class="wrap page"><h1>This page does not exist</h1><p class="lead">The address may have changed.</p><a class="btn btn-blue" href="/collections.html">See the collections</a></section></main>`) });
  // Wix builds the sitemap from this list.
  const st = out.filter((f) => f.list).map((f) => ({ path: f.path === "index.html" ? "/" : "/" + f.path, static: true }));
  out.push({ path: "_wix/pages.json", content: JSON.stringify(st, null, 1) });
  return out;
}
module.exports = { build };
