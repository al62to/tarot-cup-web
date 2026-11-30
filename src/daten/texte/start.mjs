// Texte der Startseite (/ und /tr/). AP-W1 Teil B (Entwurf 7.1 und 8.5), neu gestaltet mit AP-W2 nach Entwurf 9.1
// (deutung-unterlagen/design/reihe9/). Jede Aussage über die App ist gegen den Code der Fassung 0.4.0 geprüft
// (deutung-unterlagen/arbeit/apw1/belege_start_fragen_ueber.md, für die Texte aus AP-W2 arbeit/apw2/belege_start.md).
// Überschriften dürfen eine Hervorhebung tragen: *Wort* steht kursiv in Gold oder Kupfer (src/daten/auszeichnung.mjs).
// Türkisch eigenständig geschrieben, nicht übersetzt. Prüfstatus: muttersprachlich ungeprüft.

export const start = {
  de: {
    metaTitel: 'Tarot: Tageskarte ziehen und Kaffeesatz lesen | Tarot Cup',
    metaBeschreibung: 'Lege Tarot mit den 78 Karten von Pamela Colman Smith aus dem Jahr 1909: Tageskarte, Ja oder Nein, Liebe. Und lies den Kaffeesatz selbst. Gratis laden.',
    ogTitel: 'Tarot legen. Kaffeesatz lesen.',
    kopf: {
      zeile: 'Tarot Cup · App für Android',
      zeilen: ['Tarot *in Ruhe* legen.', 'Kaffeesatz *selbst* lesen.'],
      text: 'Zieh deine Tageskarte, frag nach Ja oder Nein oder leg die Karten zur Liebe, alles mit den 78 Karten, die Pamela Colman Smith 1909 gezeichnet hat. Oder lies den Kaffeesatz selbst: Wähle die Zeichen aus deiner Tasse, zeig auf der Tassenkarte, wo sie liegen, und lies, was sie bedeuten können. Die App braucht kein Konto, und fast alles geht auch ohne Internet.',
      knopf: 'Bei Google Play ansehen',
      bald: 'Bald bei Google Play',
      // Zweitknopf zur Anleitung (Ziel: Seite „sogehts“ in src/daten/seiten.mjs).
      anleitung: 'So geht’s',
      // Karte zum Umdrehen. {name}: Name der Karte aus den Daten der App.
      karte: {
        tipp: 'Tipp die Karte an und dreh sie um.',
        satz: 'Ihre Bedeutung, aufrecht und umgekehrt, steht im Lexikon der App.',
        umdrehen: 'Karte umdrehen',
        zurueck: 'Karte „{name}“ wieder umdrehen',
      },
    },
    // Zahlenband unter dem Titelbild.
    zahlen: {
      aria: 'Tarot Cup in Zahlen',
      liste: [
        { zahl: '78', text: 'Tarotkarten, im Lexikon aufrecht und umgekehrt' },
        { zahl: '80', text: 'Zeichen für den Kaffeesatz, mit Suche und Kategorien' },
        { zahl: '12', text: 'Sprachen, von Deutsch und Türkisch bis Französisch und Hindi' },
        { zahl: '0', text: 'Konten, fast alles auch ohne Internet' },
      ],
    },
    wasIst: {
      titel: 'Was ist Tarot Cup?',
      text: 'Tarot Cup ist eine App für Android, mit der du Tarotkarten legst und den Kaffeesatz in deiner Tasse selbst liest. Es gibt sie in zwölf Sprachen; sie startet in der Sprache deines Handys, und umstellen kannst du in der App. Sie ist für Menschen ab 18 Jahren gedacht und braucht kein Konto; fast alles geht auch ohne Internet. Die Deutungen folgen alten Traditionen und sind zur Unterhaltung gedacht.',
    },
    tasse: {
      zeile: 'Das Ritual',
      titel: 'So liest du *deine Tasse*',
      schritte: [
        'Denk an deine Frage und trink den Mokka aus. Stülp die Tasse auf die Untertasse und lass sie abkühlen. Deine Frage behältst du für dich, die App fragt nicht danach.',
        'Dreh die Tasse in Ruhe und such die Formen unter den 80 Zeichen.',
        'Zeig auf der Tassenkarte, wo jedes Zeichen liegt. Mit drei oder mehr Zeichen gibt es die volle Deutung.',
      ],
      link: { text: 'Mehr zum Kaffeesatzlesen', ziel: '/kaffeesatz-lesen/' },
    },
    // Kachel „Die Tassenkarte“ zum Antippen. Namen und Bedeutungen der Bereiche wie in der App 0.4.0
    // (arbeit/apw2/belege_start.md, Abschnitt „Bereiche der Tassenkarte“).
    tassenkarte: {
      titel: 'Die Tassenkarte',
      hinweis: 'Wähl einen Bereich',
      gruppe: 'Bereich der Tasse wählen',
      bereiche: [
        { bereich: 'rand', name: 'Rand', bedeutung: 'nahe Zeit' },
        { bereich: 'mitte', name: 'Mitte', bedeutung: 'jetzt' },
        { bereich: 'boden', name: 'Boden', bedeutung: 'fernere Zeit' },
        { bereich: 'henkelseite', name: 'Henkelseite', bedeutung: 'du, dein Zuhause' },
        { bereich: 'gegenueber', name: 'gegenüber', bedeutung: 'draußen' },
        { bereich: 'untertasse', name: 'Untertasse', bedeutung: 'dein Wunsch' },
      ],
    },
    // Schaukasten: ein Handy, drei Knöpfe. "foto": Name des Bildschirmfotos (src/daten/fotos.mjs, FOTOS_START).
    schaukasten: {
      titel: 'So sieht *Tarot Cup* aus',
      gruppe: 'Bildschirm wählen',
      eintraege: [
        { foto: '01_start_tageskarte', titel: 'Tageskarte', text: 'Eine Karte für den Tag, jeden Tag neu.' },
        { foto: '03_deutung_drei_karten', titel: 'Drei Karten', text: 'Vergangenheit, Gegenwart und Zukunft mit einer Deutung, die alle drei verbindet.' },
        { foto: '05_kaffee_tasse', titel: 'Tassenkarte', text: 'Zeig, wo deine Zeichen in der Tasse liegen.' },
      ],
    },
    // Kachelraster „Was die App kann“.
    koennen: {
      titel: 'Was die App *kann*',
      ruhe: {
        titel: 'Mit Ruhe statt endlos',
        text: 'Jede Legung hat ihren Rhythmus. Dazwischen ruhen die Karten.',
        pillen: [
          { name: 'Tageskarte', takt: 'täglich' },
          { name: 'Ja oder Nein', takt: 'täglich' },
          { name: 'Drei Karten', takt: 'alle 3 Tage' },
          { name: 'Selbst lesen', takt: 'alle 3 Tage' },
          { name: 'Liebe', takt: 'wöchentlich' },
        ],
      },
      // AP-23: zwölf Sprachen; die große Zeile zeigt zwei Schriften (lateinisch und Devanagari), gleich in allen Sprachen
      sprachen: { gross: 'A / अ', titel: 'Zwölf Sprachen', text: 'Deutsch, Türkisch, Englisch, Spanisch, Bosnisch, Kroatisch, Serbisch, Rumänisch, Portugiesisch, Französisch, Indonesisch und Hindi: die ganze App in jeder Sprache.' },
    },
    // Texte unverändert aus AP-W1; "id" ordnet sie den Kacheln zu.
    vorteile: [
      { id: 'bleibt', titel: 'Bleibt bei dir', text: 'Verlauf und Notizen speichert die App auf deinem Handy. Ich habe darauf keinen Zugriff.' },
      { id: 'internet', titel: 'Fast alles ohne Internet', text: 'Legungen, Lexikon und Verlauf gehen ohne Verbindung. Internet braucht die App etwa für die automatische Deutung.' },
      { id: 'konto', titel: 'Ohne Konto', text: 'In der App kein Anmelden und keine E-Mail-Adresse.' },
    ],
    // Abschnitt Traumdeutung mit dem Weg zur App (AP-T2 Teil 3). Wortlaut fertig und geprüft aus
    // deutung-unterlagen/arbeit/apt2/store_web_texte.json (web_titel, web_text), nicht umformulieren.
    traum: {
      titel: 'Deinen Traum deuten',
      text: 'Wie hat sich dein Traum angefühlt, und was kam darin vor? In der App Tarot Cup wählst du das Gefühl, einen Lebensbereich und bis zu fünf von über 400 Traumsymbolen, etwa Katze, Wasser oder Brücke. Daraus entsteht eine Deutung, die erzählt, was die Überlieferung zu jedem Symbol sagt, und dir zum Schluss einen Rat mitgibt.',
    },
    ratgeber: {
      titel: 'Tarot, Kaffeesatz und Träume *verstehen*',
      zeile: 'Ratgeber',
      eintraege: [
        {
          titel: 'Wie legt man Tarot?',
          text: 'Die 78 Karten, aufrecht und umgekehrt, die Legungen der App und das Ritual Schritt für Schritt.',
          link: 'Zum Ratgeber Tarot',
          ziel: '/tarot/',
        },
        {
          titel: 'Wie liest man Kaffeesatz?',
          text: 'Vom Mokka bis zur gelesenen Tasse: das Ritual, die Bereiche der Tasse und häufige Zeichen.',
          link: 'Zum Ratgeber Kaffeesatz',
          ziel: '/kaffeesatz-lesen/',
        },
        {
          titel: 'Was bedeutet mein Traum?',
          text: 'Was alte Traumbücher über häufige Symbole sagen und wie du deinen Traum in eigenen Worten erzählst.',
          link: 'Zur Traumdeutung',
          ziel: '/traumdeutung/',
        },
      ],
    },
    fotos: {
      alt: {
        '01_start_tageskarte': 'Startseite der App mit der aufgedeckten Tageskarte „Der Magier“, darunter die Kacheln „Tarot legen“ und „Kaffeesatz lesen“',
        '03_deutung_drei_karten': 'Legung „Drei Karten“ mit „Die Herrscherin“, „Das Rad des Schicksals“ und „Königin der Kelche“ für Vergangenheit, Gegenwart und Zukunft, darunter der Anfang der Deutung',
        '05_kaffee_tasse': 'Tassenkarte von oben mit Rand, Mitte, Boden, Henkelseite und gegenüber, drei gesetzten Zeichen und der Untertasse darunter',
      },
    },
    fragen: {
      titel: 'Häufige *Fragen*',
      ids: ['zukunft', 'foto-der-tasse', 'tuerkisch'],
      alle: 'Alle Fragen',
    },
  },

  tr: {
    metaTitel: 'Tarot falı, Günün Kartı ve kahve falı | Tarot Cup',
    metaBeschreibung: 'Tarot falını Pamela Colman Smith’in 1909’da çizdiği 78 kartla aç: Günün Kartı, “Evet mi, Hayır mı”, Aşk. Kahve falına da kendin bak. Ücretsiz indir.',
    ogTitel: 'Tarot ve kahve falı, kendi elinle',
    kopf: {
      zeile: 'Tarot Cup · Android uygulaması',
      zeilen: ['Tarot kartlarını *acele etmeden* aç.', 'Fincanını *kendin* yorumla.'],
      text: 'Günün kartını çek, evet mi hayır mı diye sor ya da aşk için kart aç; hepsi Pamela Colman Smith’in 1909’da çizdiği 78 kartla. Dilersen kahve falına da kendin bak: Fincanında gördüğün işaretleri seç, fincan haritasında nerede durduklarını göster ve neler anlatabileceklerini oku. Uygulama üyelik istemez; neredeyse her şey internet olmadan da çalışır.',
      knopf: 'Google Play’de incele',
      bald: 'Yakında Google Play’de',
      anleitung: 'Nasıl kullanılır?',
      karte: {
        tipp: 'Çevirmek için karta dokun.',
        satz: 'Düz ve ters anlamını uygulamadaki Sözlük’te bulabilirsin.',
        umdrehen: 'Kartı çevir',
        zurueck: '{name} kartını yeniden kapat',
      },
    },
    zahlen: {
      aria: 'Rakamlarla Tarot Cup',
      liste: [
        { zahl: '78', text: 'tarot kartı, sözlükte düz ve ters anlamıyla' },
        { zahl: '80', text: 'kahve falı işareti, arama ve kategorilerle' },
        { zahl: '12', text: 'dil, Almanca ve Türkçeden Fransızca ve Hintçeye kadar' },
        { zahl: '0', text: 'üyelik adımı; çoğu şey internetsiz de çalışır' },
      ],
    },
    wasIst: {
      titel: 'Tarot Cup nedir?',
      text: 'Tarot Cup, tarot kartları açtığın ve fincanındaki kahve telvesini kendin okuduğun bir Android uygulamasıdır. On iki dilde sunulur; telefonunun dilinde açılır ve dili uygulama içinden değiştirebilirsin. 18 yaş ve üzeri kişiler için tasarlanmıştır, üyelik istemez ve neredeyse her şey internet olmadan da çalışır. Yorumlar eski geleneklere dayanır ve eğlence amaçlıdır.',
    },
    tasse: {
      zeile: 'Ritüel',
      titel: '*Fincanına* kendin nasıl bakarsın?',
      schritte: [
        'Niyetini tut ve kahveni iç. Fincanı tabağın üzerine kapat, soğumasını bekle. Niyetin sende kalır, uygulama onu sormaz.',
        'Fincanı acele etmeden çevir, gördüğün şekilleri 80 işaret arasında ara.',
        'Fincan haritasında her işaretin yerini göster. Üç ya da daha fazla işaretle tam yorum açılır.',
      ],
      link: { text: 'Kahve falı hakkında daha fazlası', ziel: '/tr/kahve-fali/' },
    },
    tassenkarte: {
      titel: 'Fincan haritası',
      hinweis: 'Bir bölge seç',
      gruppe: 'Fincanın bir bölgesini seç',
      bereiche: [
        { bereich: 'rand', name: 'Ağız', bedeutung: 'yakın zaman' },
        { bereich: 'mitte', name: 'Orta', bedeutung: 'şimdi' },
        { bereich: 'boden', name: 'Dip', bedeutung: 'uzak zaman' },
        { bereich: 'henkelseite', name: 'Kulp tarafı', bedeutung: 'sen, evin' },
        { bereich: 'gegenueber', name: 'Karşı taraf', bedeutung: 'dışarısı' },
        { bereich: 'untertasse', name: 'Tabak', bedeutung: 'dileğin' },
      ],
    },
    schaukasten: {
      titel: '*Tarot Cup*’tan görüntüler',
      gruppe: 'Ekran seç',
      eintraege: [
        { foto: '01_start_tageskarte', titel: 'Günün Kartı', text: 'Gün için tek bir kart, her gün yenisi.' },
        { foto: '03_deutung_drei_karten', titel: 'Üç Kart', text: 'Geçmiş, şimdi ve gelecek için üç kart ve üçünü birbirine bağlayan bir yorum.' },
        { foto: '05_kaffee_tasse', titel: 'Fincan haritası', text: 'İşaretlerin fincanın neresinde durduğunu göster.' },
      ],
    },
    koennen: {
      titel: 'Uygulamayla *neler* yapabilirsin?',
      ruhe: {
        titel: 'Her şeyin bir vakti var',
        text: 'Her açılımın kendi ritmi var. Aradaki günlerde kartlar dinlenir.',
        pillen: [
          { name: 'Günün Kartı', takt: 'her gün' },
          { name: 'Evet mi, Hayır mı', takt: 'her gün' },
          { name: 'Üç Kart', takt: 'üç günde bir' },
          { name: 'Kendin yorumla', takt: 'üç günde bir' },
          { name: 'Aşk', takt: 'haftada bir' },
        ],
      },
      sprachen: { gross: 'A / अ', titel: 'On iki dil', text: 'Almanca, Türkçe, İngilizce, İspanyolca, Boşnakça, Hırvatça, Sırpça, Rumence, Portekizce, Fransızca, Endonezce ve Hintçe: uygulamanın tamamı her dilde.' },
    },
    vorteile: [
      { id: 'bleibt', titel: 'Sende kalır', text: 'Geçmişini ve notlarını uygulama telefonunda saklar. Benim bunlara erişimim yok.' },
      { id: 'internet', titel: 'Çoğu şey internetsiz', text: 'Açılımlar, sözlük ve geçmiş bağlantı olmadan çalışır. İnternet örneğin otomatik yorum için gerekir.' },
      { id: 'konto', titel: 'Üyeliksiz', text: 'Uygulamada kayıt yok, e-posta adresi de gerekmez.' },
    ],
    traum: {
      titel: 'Rüyanı simgeleriyle yorumla',
      text: 'Rüyan sende nasıl bir his bıraktı, içinde neler vardı? Tarot Cup uygulamasında bu hissi, bir hayat alanını ve 400’den fazla rüya simgesinden en fazla beşini seçersin: kedi, su ya da köprü gibi. Karşına her simgenin gelenekte neye yorulduğunu anlatan ve sonunda küçük bir tavsiye de veren bir yorum çıkar.',
    },
    ratgeber: {
      titel: 'Tarotu, kahve falını ve rüyaları *yakından* tanı',
      zeile: 'Rehber',
      eintraege: [
        {
          titel: 'Tarot nasıl açılır?',
          text: '78 kart, düz ve ters anlamlar, uygulamadaki açılımlar ve ritüel adım adım.',
          link: 'Tarot rehberine git',
          ziel: '/tr/tarot/',
        },
        {
          titel: 'Kahve falına nasıl bakılır?',
          text: 'Kahvenin pişirilmesinden fincanın okunmasına kadar ritüel, fincanın bölgeleri ve sık görülen işaretler.',
          link: 'Kahve falı rehberine git',
          ziel: '/tr/kahve-fali/',
        },
        {
          titel: 'Rüyam ne anlama geliyor?',
          text: 'Eski rüya tabirleri kitaplarının sık görülen simgeler hakkında söyledikleri ve rüyanı kendi kelimelerinle nasıl anlatacağın.',
          link: 'Rüya tabiri rehberine git',
          ziel: '/tr/ruya-tabirleri/',
        },
      ],
    },
    fotos: {
      alt: {
        '01_start_tageskarte': 'Uygulamanın ana sayfası: açılmış Günün Kartı “Büyücü”, altında “Tarot aç” ve “Kahve falına bak” kutuları',
        '03_deutung_drei_karten': '“Üç Kart” açılımı: Geçmiş için “İmparatoriçe”, Şimdi için “Kader Çarkı”, Gelecek için “Kadeh Kraliçesi”, altında yorumun başlangıcı',
        '05_kaffee_tasse': 'Yukarıdan görülen fincan haritası: ağız, orta, dip, kulp tarafı ve karşı taraf; üç işaret yerleştirilmiş, altında tabak',
      },
    },
    fragen: {
      titel: 'Sık sorulan *sorular*',
      ids: ['zukunft', 'foto-der-tasse', 'tuerkisch'],
      alle: 'Tüm sorular',
    },
  },
};

// Übersetzungen (en, es seit AP-SPR2; bs, hr, sr, ro, pt, fr, id, hi seit AP-23): erzeugt mit tools/texte_einspielen.mjs aus deutung-unterlagen/uebersetzung/ (nicht von Hand).
import startEn from './uebersetzt/start_en.json' with { type: 'json' };
import startEs from './uebersetzt/start_es.json' with { type: 'json' };
import startBs from './uebersetzt/start_bs.json' with { type: 'json' };
import startHr from './uebersetzt/start_hr.json' with { type: 'json' };
import startSr from './uebersetzt/start_sr.json' with { type: 'json' };
import startRo from './uebersetzt/start_ro.json' with { type: 'json' };
import startPt from './uebersetzt/start_pt.json' with { type: 'json' };
import startFr from './uebersetzt/start_fr.json' with { type: 'json' };
import startId from './uebersetzt/start_id.json' with { type: 'json' };
import startHi from './uebersetzt/start_hi.json' with { type: 'json' };
start.en = startEn;
start.es = startEs;
start.bs = startBs;
start.hr = startHr;
start.sr = startSr;
start.ro = startRo;
start.pt = startPt;
start.fr = startFr;
start.id = startId;
start.hi = startHi;
