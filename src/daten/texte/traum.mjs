// Themenseite Traumdeutung (AP-WT2), Aufbau wie die Ratgeber Tarot und Kaffeesatz (src/components/Ratgeber.astro).
// Deutsch geschrieben, Türkisch von Gemini Pro eigenständig aus dem Deutschen (Nachtrag PL 30.11.2026, 12:40;
// deutung-unterlagen/arbeit/apwt2/wt2.py), muttersprachlich ungeprüft. Die übrigen 10 Sprachen nach
// Alis Ja aus Halt 1 (30.11.2026) über Gemini, siehe unten.
// Abschnitt "symbole": je Symbol die Kennung aus der App (Name und Linienform aus src/daten/traum_symbole.json, erzeugt
// mit tools/traumsymbole_holen.mjs) und ein eigener kurzer Satz, wie die Überlieferung das Bild liest. Bewusst nur ein
// Teil der über 400 Symbole der App. Abschnitt "fragen": häufige Fragen, zugleich FAQPage.
export const traum = {
  de: {
    metaTitel: 'Traumdeutung: was häufige Traumsymbole bedeuten | Tarot Cup',
    metaBeschreibung: 'Traumdeutung nach der Überlieferung: was Schlange, ausfallende Zähne, Wasser und andere häufige Traumsymbole bedeuten und wie Tarot Cup deinen Traum deutet.',
    titel: 'Traumdeutung',
    vorspann: 'Bei der Traumdeutung liest du die Bilder deines Traums so, wie es alte Traumbücher und die Volksüberlieferung tun. Hier steht, woher der Brauch kommt, wie du deinen Traum in Tarot Cup in eigenen Worten erzählst und was 16 häufige Symbole bedeuten.',
    ogTitel: 'Traumdeutung: häufige Traumsymbole',
    brotkrume: 'Traumdeutung',
    inhaltTitel: 'Inhalt',
    uebersichtLink: 'Zur Traumdeutung',
    abschnitte: [
      {
        kennung: 'was-ist-traumdeutung',
        titel: 'Was ist Traumdeutung, und wie alt ist sie?',
        absaetze: [
          'Traumdeutung heißt, die Bilder eines Traums zu lesen und zu fragen, was sie für das eigene Leben bedeuten könnten. Eine Schlange, ein Sturz, ein Haus: Für viele solcher Bilder haben Traumbücher über Jahrhunderte gesammelt, wie man sie versteht.',
          'Der Brauch ist sehr alt. Seine Spuren reichen bis nach Mesopotamien und ins alte Ägypten zurück. Im 2. Jahrhundert schrieb Artemidor von Daldis das älteste erhaltene griechische Traumbuch, und in der islamischen Welt wurden Traumbücher unter dem Namen des Gelehrten Ibn Sirin bekannt. Ende 1899 erschien Sigmund Freuds „Die Traumdeutung“, mit der sich auch die Psychologie den Träumen zuwandte. Mehr dazu steht in der [Geschichte der Traumdeutung](/traumdeutung-geschichte/).',
          'Was ein Bild bedeutet, hängt schon bei Artemidor von der Person ab, die träumt: Derselbe Traum könne für zwei Menschen Verschiedenes heißen. Die Psychologie fragt dazu, wie sich der Traum angefühlt hat. Eine Deutung ist deshalb keine feste Vorhersage, nimm sie als Anlass, über das nachzudenken, was dich gerade beschäftigt.',
        ],
      },
      {
        kennung: 'traum-deuten-mit-tarot-cup',
        art: 'schritte',
        titel: 'Wie deutet Tarot Cup deinen Traum?',
        absaetze: [
          'In der App erzählst du deinen Traum so, wie er dir in Erinnerung ist. Tarot Cup kennt über 400 Traumsymbole, von Tieren und Orten bis zu Farben und Handlungen, und liest jedes so, wie es die Überlieferung tut. So läuft es ab:',
        ],
        schritte: [
          {
            titel: 'Traum in eigenen Worten erzählen',
            text: 'Schreib in das Feld „Erzähl deinen Traum“, was du geträumt hast. Ein paar Worte genügen.',
          },
          {
            titel: 'Erkannte Symbole prüfen',
            text: 'Schon beim Tippen erkennt die App die Symbole in deinem Text und zeigt sie unter dem Feld. Passt eines nicht, nimmst du es mit einem Tippen heraus. Fehlt eines, findest du es unter „Alle Symbole“.',
          },
          {
            titel: 'Gefühl wählen',
            text: 'Wie hat sich der Traum angefühlt? Oft hat die App das Gefühl schon aus deinen Worten vorgewählt. Du kannst es jederzeit ändern.',
          },
          {
            titel: 'Lebensbereich wählen',
            text: 'Unter „Worauf soll die Deutung schauen?“ kannst du einen Lebensbereich wählen, etwa „Für die Liebe“ oder „Für den Beruf“. Dann richtet sich die Deutung danach.',
          },
          {
            titel: 'Deutung lesen',
            text: 'Tippe auf „Traum deuten“. Die Deutung erzählt, was die Überlieferung zu deinen Symbolen sagt, und gibt dir zum Schluss einen Rat mit. Du kannst eine Notiz dazuschreiben und die Deutung mit „Im Verlauf sichern“ aufheben.',
          },
        ],
        nachsatz: 'Das Erkennen der Symbole und die Deutung nach der Überlieferung laufen auf deinem Handy, auch ohne Verbindung. Nur wenn du die automatische Deutung nutzt und eingewilligt hast, geht der Traum, den du dafür aufschreibst, verschlüsselt an den Server in Deutschland und von dort an einen Dienstleister; mehr dazu unter [Fragen](/fragen/).',
      },
      {
        kennung: 'haeufige-traumsymbole',
        art: 'symbole',
        titel: 'Was bedeuten häufige Traumsymbole?',
        absaetze: [
          'Diese 16 Bilder schlagen Menschen besonders oft nach. Die Sätze geben kurz wieder, wie alte Traumbücher und die Volksüberlieferung sie lesen. Wie dein eigener Traum gemeint sein könnte, hängt davon ab, was darin geschah und wie er sich angefühlt hat.',
        ],
        symbole: [
          { id: 'tr_schlange', text: 'Die Überlieferung sieht in ihr meist einen verborgenen Gegner. Wer sie im Traum besiegt, dem verheißt die alte Deutung einen Sieg über diesen Gegner.' },
          { id: 'tr_zaehne', text: 'Artemidor verglich die Zähne mit den Menschen eines Hauses. Fallen sie aus, liest die Überlieferung darin Sorge um die Familie oder einen Einschnitt.' },
          { id: 'tr_fallen', text: 'Ein Sturz gilt als Bild für eine plötzliche Wende oder für das Gefühl, den Halt zu verlieren.' },
          { id: 'tr_verfolgt', text: 'Heute liest man die Flucht im Traum oft als Ausweichen vor einer Aufgabe oder einem Gefühl. Alte Traumbücher sehen in einer gelungenen Flucht Schutz vor einer Gefahr.' },
          { id: 'tr_tod', text: 'Die alten Traumbücher lesen einen Tod im Traum als Wechsel, etwa als Reise oder als neuen Lebensabschnitt.' },
          { id: 'tr_verstorbene', text: 'Eine Begegnung mit Verstorbenen gilt als Bild der Verbundenheit. Schon Artemidor und die islamischen Traumbücher achten darauf, ob die verstorbene Person dir etwas gibt; das gilt als gutes Zeichen.' },
          { id: 'tr_ex', text: 'Ein Ex im Traum steht meist für etwas Unerledigtes: eine Sehnsucht oder eine Frage, die noch offen ist.' },
          { id: 'tr_hochzeit', text: 'Eine Hochzeit gilt als Wendepunkt. Etwas Neues beginnt, und es bringt Verantwortung mit sich.' },
          { id: 'tr_schwangerschaft', text: 'Die Überlieferung sieht darin etwas, das in dir heranwächst, einen Plan oder eine Hoffnung, die bald sichtbar wird.' },
          { id: 'tr_baby', text: 'Ein Baby steht für einen zarten Anfang, der Pflege braucht, manchmal auch für neue Mühe.' },
          { id: 'tr_hund', text: 'Der Hund steht für Treue und Schutz. Ein bissiger Hund deutet nach der Überlieferung auf Streit mit jemandem aus deinem Umfeld.' },
          { id: 'tr_katze', text: 'Alte Traumbücher sehen in der Katze oft List oder einen heimlichen Gegner. Eine ruhige Katze gilt dagegen als Zeichen für eine friedliche Zeit.' },
          { id: 'tr_wasser', text: 'Klares Wasser gilt als Zeichen für Freude und gute Tage, trübes Wasser für Kummer.' },
          { id: 'tr_fliegen', text: 'Im Fliegen sieht die Überlieferung Freiheit, eine Reise oder den Wunsch nach Aufstieg.' },
          { id: 'tr_geld', text: 'Gefundenes Geld gilt in alten Traumbüchern als glückliche Fügung, oft nach einer Zeit kleiner Sorgen.' },
          { id: 'tr_haus', text: 'Das Haus steht für dich selbst und dein Leben. In alten Traumbüchern steht es oft auch für die Familie, die darin wohnt.' },
        ],
        nachsatz: 'Die übrigen der über 400 Symbole stehen in der App, jedes mit seiner Deutung aus der Überlieferung und mit Nebenformen wie „schwarzer Hund“ oder „Welpe“.',
      },
      {
        kennung: 'haeufige-fragen',
        art: 'fragen',
        titel: 'Häufige Fragen zur Traumdeutung',
        fragen: [
          {
            frage: 'Haben Träume eine feste Bedeutung?',
            antwort: [
              'Nein. Traumbücher geben für jedes Bild eine überlieferte Lesart an, doch wie sie auf dich passt, hängt von dir und deinem Traum ab. Darum fragt Tarot Cup nach deinem Gefühl und nach dem Lebensbereich.',
            ],
          },
          {
            frage: 'Sagt ein Traum die Zukunft voraus?',
            antwort: [
              'Dafür gibt es keinen Beleg. In der Überlieferung galten Träume oft als Hinweise auf Kommendes, und die Deutung in der App erzählt, was die Traumbücher dazu sagen.',
            ],
          },
          {
            frage: 'Warum träume ich immer wieder dasselbe?',
            antwort: [
              'Wiederkehrende Träume handeln oft von etwas, das dich länger beschäftigt, zum Beispiel einer Sorge oder einer offenen Frage. Schreib sie auf, wenn du aufwachst; nach einigen Wochen siehst du, was sich wiederholt. Wie das am besten gelingt, steht unter [Träume besser erinnern](/traeume-erinnern/).',
            ],
          },
          {
            frage: 'Muss ich mich an den ganzen Traum erinnern?',
            antwort: [
              'Nein. Für eine Deutung in Tarot Cup reichen ein Symbol, an das du dich erinnerst, etwa ein Tier oder ein Ort, und das Gefühl, mit dem du aufgewacht bist. Je mehr du aufschreibst, desto mehr Symbole findet die App in deinem Text, und bis zu fünf davon gehen in die Deutung ein.',
            ],
          },
        ],
      },
      {
        kennung: 'traum-deuten-in-der-app',
        art: 'app',
        knopf: true,
        titel: 'Deinen Traum mit Tarot Cup deuten',
        absaetze: [
          'Tarot Cup ist eine App für Android auf Deutsch, Türkisch und zehn weiteren Sprachen. Neben der Traumdeutung kannst du darin Tarot legen und Kaffeesatz lesen.',
        ],
      },
    ],
    howto: {
      name: 'Einen Traum in Tarot Cup deuten',
      beschreibung: 'So erzählst du deinen Traum in eigenen Worten und liest, was die Überlieferung zu seinen Symbolen sagt.',
    },
    tuerkischeBegriffe: [],
    suchbegriffe: {
      haupt: ['Traumdeutung'],
      neben: ['Traumsymbole', 'Traumdeutung Schlange', 'Traumdeutung Zähne ausfallen', 'Traum deuten', 'Traumdeutung App'],
    },
  },
  tr: {
    metaTitel: 'Rüya tabirleri ve sık görülen simgelerin anlamı | Tarot Cup',
    metaBeschreibung: 'Geleneksel rüya tabirleri ile rüyada yılan görmek, diş dökülmesi, su ve diğer simgelerin anlamlarını öğren. Tarot Cup rüyanı senin için yorumlar.',
    titel: 'Rüya tabirleri',
    vorspann: 'Rüya tabirleri yaparken rüya görüntülerini eski tabirnamelerin ve halk geleneğinin yaptığı gibi okursun. Burada bu geleneğin nereden geldiğini, rüyanı Tarot Cup uygulamasında kendi kelimelerinle nasıl anlatacağını ve sık karşılaşılan 16 simgenin ne anlama geldiğini okuyabilirsin.',
    ogTitel: 'Rüya tabirleri ve sık görülen simgeler',
    brotkrume: 'Rüya tabirleri',
    inhaltTitel: 'İçindekiler',
    uebersichtLink: 'Rüya tabirlerine git',
    abschnitte: [
      {
        kennung: 'ruya-tabiri-nedir',
        titel: 'Rüya tabiri nedir ve ne kadar eskidir?',
        absaetze: [
          'Rüya tabiri, rüyadaki görüntüleri okumak ve bunların kendi hayatın için ne anlama gelebileceğini sormak demektir. Rüyada yılan görmek, düşmek veya bir ev: Tabirnameler yüzyıllar boyunca bu tür birçok görüntünün nasıl anlaşılacağını bir araya getirmiştir.',
          'Rüyaları yorumlamak insanlığın en eski alışkanlıklarından biridir. İzleri Mezopotamya ve antik Mısır dönemine kadar uzanır. Günümüze ulaşan en eski Yunanca rüya kitabını 2. yüzyılda Daldisli Artemidoros yazdı; İslam dünyasında ise tabirnameler âlim İbn Sîrîn’in adıyla yaygınlaştı. 1899’un sonunda Sigmund Freud’un rüya kitabı yayımlandı ve psikoloji de rüyalara yöneldi. Bu konuda daha fazla bilgiyi [Rüya tabirinin tarihi](/tr/ruya-tabirinin-tarihi/) bölümünde bulabilirsin.',
          'Bir görüntünün ne anlama geldiği Daldisli Artemidoros döneminde bile rüyayı gören kişiye bağlıydı; ona göre aynı rüya iki farklı insan için değişik anlamlar taşıyabilirdi. Psikoloji ise rüyanın nasıl hissettirdiğini sorar. Bu nedenle bir tabir kesin bir tahmin değildir; bunu o an aklını kurcalayan şeyler hakkında düşünmek için bir fırsat olarak görebilirsin.',
        ],
      },
      {
        kennung: 'tarot-cup-ile-ruya-tabiri',
        art: 'schritte',
        titel: 'Tarot Cup rüyanı nasıl yorumlar?',
        absaetze: [
          'Uygulamada rüyanı tam olarak aklında kaldığı gibi anlatırsın. Tarot Cup, hayvanlar ve mekânlardan renklere ve eylemlere kadar 400’den fazla rüya simgesini tanır ve her birini geleneğin yaptığı gibi okur. Süreç şöyle işler:',
        ],
        schritte: [
          {
            titel: 'Rüyayı kendi kelimelerinle anlatmak',
            text: '“Rüyanı anlat” alanına ne gördüğünü yaz. Birkaç kelime yeterli olacaktır.',
          },
          {
            titel: 'Bulunan simgeleri kontrol etmek',
            text: 'Uygulama daha sen yazarken metnindeki simgeleri tanır ve bunları alanın altında gösterir. Eğer uymayan biri varsa dokunarak onu çıkarabilirsin. Bir simge eksikse onu “Tüm simgeler” altında bulabilirsin.',
          },
          {
            titel: 'Duygu seçmek',
            text: 'Rüya nasıl hissettirdi? Uygulama çoğu zaman senin yazdıklarından yola çıkarak duyguyu önceden seçmiş olur. Bunu dilediğin zaman değiştirebilirsin.',
          },
          {
            titel: 'Hayat alanını seçmek',
            text: '“Yorum hangi alana baksın?” altında örneğin “Aşk açısından” veya “İş açısından” gibi bir hayat alanı seçebilirsin. Ardından rüya tabiri buna göre şekillenir.',
          },
          {
            titel: 'Yorumu okumak',
            text: '“Rüyayı yorumla” düğmesine dokun. Yorum sana geleneğin simgelerin hakkında ne söylediğini anlatır ve sonunda sana bir tavsiye verir. Yanına bir not yazabilir ve bu yorumu “Geçmişe kaydet” ile saklayabilirsin.',
          },
        ],
        nachsatz: 'Simgelerin tanınması ve geleneğe göre rüya tabiri işlemi internet bağlantısı olmasa bile telefonunda gerçekleşir. Sadece otomatik yorumlamayı kullanırsan ve onay verirsen, bunun için yazdığın rüya şifrelenmiş olarak Almanya’daki sunucuya ve oradan da bir hizmet sağlayıcıya gider; bu konuda daha fazla bilgiyi [Sorular](/tr/sorular/) altında bulabilirsin.',
      },
      {
        kennung: 'sik-gorulen-ruya-simgeleri',
        art: 'symbole',
        titel: 'Sık görülen rüya simgeleri ne anlama gelir?',
        absaetze: [
          'İnsanlar özellikle bu 16 görüntüyü çok sık araştırır. Cümleler eski tabirnamelerin ve halk geleneğinin bunları nasıl okuduğunu kısaca aktarır. Kendi rüyanın nasıl yorumlanabileceği, içinde nelerin gerçekleştiğine ve rüyanın sana nasıl hissettirdiğine bağlıdır.',
        ],
        symbole: [
          {
            id: 'tr_schlange',
            text: 'Geleneksel tabirlerde bir yılan çoğunlukla gizli bir düşman olarak görülür. Eski tabirlere göre rüyada onu yenen kişi bu düşmana karşı bir zafer kazanır.',
          },
          {
            id: 'tr_zaehne',
            text: 'Daldisli Artemidoros dişleri bir evin içindeki insanlara benzetmiştir. Bir diş dökülmesi görüldüğünde, geleneksel rüya tabiri bunu aileyle ilgili bir endişe veya bir dönüm noktası olarak okur.',
          },
          {
            id: 'tr_fallen',
            text: 'Rüyada düşmek, ani bir değişikliğin veya tutunacak bir şeyi kaybetme hissinin bir görüntüsü olarak kabul edilir.',
          },
          {
            id: 'tr_verfolgt',
            text: 'Günümüzde rüyada kovalanmak veya kaçmak genellikle bir görevden ya da bir duygudan uzaklaşmak olarak okunur. Eski tabirnameler ise başarılı bir kaçışta bir tehlikeden korunma görür.',
          },
          {
            id: 'tr_tod',
            text: 'Eski tabirnameler rüyada görülen bir ölümü, örneğin bir yolculuk veya yeni bir hayat evresi gibi bir değişim olarak okur.',
          },
          {
            id: 'tr_verstorbene',
            text: 'Ölmüş bir yakın ile rüyada karşılaşmak bir bağın görüntüsü olarak kabul edilir. Hem Daldisli Artemidoros hem de İslami tabirnameler ölen kişinin sana bir şey verip vermediğine dikkat eder; bu iyi bir işaret sayılır.',
          },
          {
            id: 'tr_ex',
            text: 'Rüyada görülen eski sevgili çoğunlukla yarım kalmış bir şeyi, bir özlemi veya henüz kapanmamış bir konuyu temsil eder.',
          },
          {
            id: 'tr_hochzeit',
            text: 'Düğün de nişan da bir dönüm noktası olarak kabul edilir. Yeni bir şey başlar ve beraberinde sorumluluk getirir.',
          },
          {
            id: 'tr_schwangerschaft',
            text: 'Geleneksel kaynaklar bir hamilelik durumunda, senin içinde büyüyen ve yakında görünür hale gelecek bir plan veya umut görür.',
          },
          {
            id: 'tr_baby',
            text: 'Bir bebek bakıma muhtaç olan hassas bir başlangıcı ve bazen de yeni çabaları temsil eder.',
          },
          {
            id: 'tr_hund',
            text: 'Bir köpek sadakati ve korumayı temsil eder. Geleneksel tabire göre saldırgan bir köpek, çevrenden biriyle yaşanacak bir tartışmaya işaret eder.',
          },
          {
            id: 'tr_katze',
            text: 'Eski tabirnameler bir kedi görüntüsünde çoğunlukla kurnazlık veya gizli bir düşman görür. Buna karşın sakin bir kedi, huzurlu bir zamanın işareti olarak kabul edilir.',
          },
          {
            id: 'tr_wasser',
            text: 'Berrak bir su neşe ve güzel günlerin, bulanık bir su ise üzüntünün işareti olarak kabul edilir.',
          },
          {
            id: 'tr_fliegen',
            text: 'Gelenekler rüyada uçmak eyleminde bir özgürlük, bir yolculuk veya yükselme arzusu görür.',
          },
          {
            id: 'tr_geld',
            text: 'Bulunan para eski tabirnamelerde genellikle küçük dertlerle geçen bir dönemin ardından gelen mutlu bir tesadüf olarak kabul edilir.',
          },
          {
            id: 'tr_haus',
            text: 'Bir ev seni ve senin hayatını temsil eder. Eski tabirnamelerde bu genellikle içinde yaşayan aileyi de simgeler.',
          },
        ],
        nachsatz: '400’den fazla simgenin geri kalanı, her biri geleneksel kaynaklardan gelen tabiriyle ve “siyah köpek” veya “köpek yavrusu” gibi yan biçimleriyle uygulamada yer almaktadır.',
      },
      {
        kennung: 'sikca-sorulan-sorular',
        art: 'fragen',
        titel: 'Rüya tabirleri hakkında sıkça sorulan sorular',
        fragen: [
          {
            frage: 'Rüyaların kesin bir anlamı var mıdır?',
            antwort: [
              'Hayır. Tabirnameler her görüntü için geleneksel bir okuma biçimi sunar, ancak bunun sana nasıl uyacağı sana ve rüyana bağlıdır. Bu nedenle Tarot Cup duygularını ve hayat alanını sorar.',
            ],
          },
          {
            frage: 'Bir rüya geleceği haber verir mi?',
            antwort: [
              'Buna dair hiçbir kanıt yoktur. Geleneklerde rüyalar çoğunlukla gelecek olana dair ipuçları olarak kabul edilirdi ve uygulamadaki rüya tabiri, tabirnamelerin bu konuda neler söylediğini aktarır.',
            ],
          },
          {
            frage: 'Neden sürekli aynı şeyi rüyamda görüyorum?',
            antwort: [
              'Tekrarlayan rüyalar genellikle seni uzun süredir meşgul eden bir konuyla, örneğin bir endişeyle veya cevapsız bir soruyla ilgilidir. Uyandığında bunları yaz; birkaç hafta sonra nelerin tekrarlandığını göreceksin. Bunun en iyi nasıl yapılacağı [Rüyaları daha iyi hatırlamak](/tr/ruyalari-hatirlamak/) altında yer almaktadır.',
            ],
          },
          {
            frage: 'Bütün rüyayı hatırlamak zorunda mıyım?',
            antwort: [
              'Hayır. Tarot Cup ile bir rüya tabiri için hatırladığın bir simge, örneğin bir hayvan veya bir mekân ve uyandığındaki hislerin yeterlidir. Ne kadar çok yazarsan, uygulama metninde o kadar çok simge bulur ve bunlardan en fazla beşi yoruma dâhil edilir.',
            ],
          },
        ],
      },
      {
        kennung: 'uygulamada-ruya-tabiri',
        art: 'app',
        knopf: true,
        titel: 'Tarot Cup ile rüyanı yorumlamak',
        absaetze: [
          'Tarot Cup, Türkçe ve Almanca dahil on iki dilde kullanılabilen bir Android uygulamasıdır. İçinde rüya tabirlerinin yanında tarot açabilir ve kahve falı bakabilirsin.',
        ],
      },
    ],
    howto: {
      name: 'Tarot Cup uygulamasında rüya tabiri yapmak',
      beschreibung: 'Rüyanı kendi kelimelerinle bu şekilde anlatabilir ve geleneğin rüya simgeleri hakkında ne söylediğini okuyabilirsin.',
    },
    tuerkischeBegriffe: [],
    suchbegriffe: {
      haupt: [
        'rüya tabirleri',
      ],
      neben: [
        'rüya tabiri',
        'rüyada yılan görmek',
        'rüyada diş dökülmesi',
        'rüya yorumu',
        'rüya tabirleri uygulaması',
      ],
    },
  },
};

// Übrige Sprachen (AP-WT2, nach Alis Ja zu Halt 1): von Gemini geschrieben, durchgesehen und eingespielt mit
// tools/texte_einspielen.mjs aus deutung-unterlagen/uebersetzung/<sprache>/website/traum_<sprache>.json (nicht von Hand).
import traumEn from './uebersetzt/traum_en.json' with { type: 'json' };
import traumEs from './uebersetzt/traum_es.json' with { type: 'json' };
import traumBs from './uebersetzt/traum_bs.json' with { type: 'json' };
import traumHr from './uebersetzt/traum_hr.json' with { type: 'json' };
import traumSr from './uebersetzt/traum_sr.json' with { type: 'json' };
import traumRo from './uebersetzt/traum_ro.json' with { type: 'json' };
import traumPt from './uebersetzt/traum_pt.json' with { type: 'json' };
import traumFr from './uebersetzt/traum_fr.json' with { type: 'json' };
import traumId from './uebersetzt/traum_id.json' with { type: 'json' };
import traumHi from './uebersetzt/traum_hi.json' with { type: 'json' };
traum.en = traumEn;
traum.es = traumEs;
traum.bs = traumBs;
traum.hr = traumHr;
traum.sr = traumSr;
traum.ro = traumRo;
traum.pt = traumPt;
traum.fr = traumFr;
traum.id = traumId;
traum.hi = traumHi;
