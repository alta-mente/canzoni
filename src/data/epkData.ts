import { resolveAssetUrl } from './albumData';

export interface PressPhoto {
  id: string;
  title: string;
  category: 'Ritratto' | 'Live' | 'Copertina' | 'Artwork';
  resolution: string;
  format: string;
  url: string;
  credits: string;
}

export interface PressRelease {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  albumId: string;
  body: string[];
  trackByTrack?: { title: string; notes: string }[];
}

export interface PressQuote {
  id: string;
  quote: string;
  source: string;
  role: string;
  year: string;
}

export interface LiveSetup {
  format: string;
  description: string;
  lineup: string[];
  duration: string;
}

export interface EPKData {
  artist: {
    name: string;
    alias?: string;
    tagline: string;
    role: string;
    location: string;
    origin: string;
    label: string;
    activeSince: string;
    influences: string[];
    genres: string[];
    shortBio: string;
    fullBio: string[];
    artisticManifesto: string;
  };
  fastStats: {
    label: string;
    value: string;
    subtext: string;
  }[];
  photos: PressPhoto[];
  pressReleases: PressRelease[];
  quotes: PressQuote[];
  liveSetups: LiveSetup[];
  techRiderNotes: string[];
  contacts: {
    email: string;
    managementEmail: string;
    pressEmail: string;
    bookingEmail: string;
    location: string;
    socials: {
      spotify?: string;
      instagram?: string;
      youtube?: string;
      email?: string;
    };
  };
}

export const EPK_DATA: EPKData = {
  artist: {
    name: "ALESSANDRO ROCCHI",
    tagline: "Poesia, Scrittura dei Testi & Canzone d'Autore",
    role: "Autore, Paroliere & Cantautore",
    location: "Pesaro (Marche), Italia",
    origin: "Pesaro, Città Creativa della Musica UNESCO",
    label: "Indipendente",
    activeSince: "2024",
    influences: [
      "Fabrizio De André",
      "Lucio Dalla",
      "Rino Gaetano",
      "Franco Battiato"
    ],
    genres: ["Canzone d'Autore", "Indie Rock", "Italian Noir", "Psichedelia Elettronica", "Lo-Fi"],
    shortBio:
      "Nato e cresciuto a Pesaro, Alessandro Rocchi si forma fin dall'infanzia ascoltando i grandi maestri del cantautorato italiano — Fabrizio De André, Lucio Dalla, Rino Gaetano e Franco Battiato. Da sempre autore attento di pensieri, taccuini intimi e poesie, ha dedicato decenni alla scrittura e alla metrica della parola. Il suo concept album, «Non C'è Vita Su Marte», nasce da questo archivio letterario personale: un connubio in cui la forza espressiva del testo, l'introspezione e la cura della parola guidano sonorità avvolgenti e cinematiche.",
    fullBio: [
      "La storia artistica di Alessandro Rocchi affonda le radici a Pesaro, città di mare, vento e secolare tradizione musicale. Fin da bambino, la sua sensibilità è stata educata dalle voci e dalle visioni dei giganti della canzone d'autore italiana: l'umanità viscerale degli ultimi cantata da Fabrizio De André, la libertà melodica e narrativa di Lucio Dalla, la disillusione tagliente e ironica di Rino Gaetano, e la ricerca mistica tra sacro ed elettronica colta di Franco Battiato.",
      "Da quegli anni d'infanzia e adolescenza, Alessandro non ha mai smesso di scrivere. Ha riempito taccuini e fogli sparsi di poesie, riflessioni notturne, istantanee di vita quotidiana e squarci emotivi, custodendo la parola come un laboratorio segreto e necessario dell'anima.",
      "La svolta artistica matura con la decisione di dare voce e forma compiuta a questo patrimonio di testi. Lavorando con rigore sulla metrica, sul peso sillabico e sulla verità emotiva di ogni singolo verso, Alessandro Rocchi plasma un universo sonoro in cui la poesia si fa melodia naturale. Ogni arrangiamento — dalle aperture orchestrali alle chitarre sature, fino ai synth evocativi — è concepito come un abito sartoriale al servizio esclusivo del racconto poetico.",
      "Ne scaturisce il concept album di rara intensità «Non C'è Vita Su Marte», un'odissea sonora di 10 tracce che indaga l'isolamento contemporaneo attraverso la metafora dello spazio profondo. Un percorso dove la nobiltà del testo letterario si fa canzone senza tempo."
    ],
    artisticManifesto:
      "«Le parole c'erano già tutte, scritte e custodite per decenni nei miei quaderni a Pesaro. La musica è nata per mettersi al loro servizio: quando la metrica di una poesia trova il suo ritmo naturale, il testo smette di essere solo inchiostro e comincia a camminare tra la gente.»"
  },
  fastStats: [
    { label: "Origine", value: "Pesaro", subtext: "Città della Musica (PU)" },
    { label: "Concept Album", value: "Non C'è Vita Su Marte", subtext: "10 Brani Inediti • 2026" },
    { label: "Radici", value: "Cantautorato", subtext: "De André • Dalla • Gaetano • Battiato" },
    { label: "Scrittura", value: "Poesia & Testi", subtext: "Metrica e Canzone d'Autore" }
  ],
  photos: [
    {
      id: "photo-cover-mars",
      title: "Cover Ufficiale — Non C'è Vita Su Marte",
      category: "Copertina",
      resolution: "3000 x 3000 px • 300 DPI",
      format: "JPEG / RGB (Print Ready)",
      url: "https://i.scdn.co/image/ab67616d0000b273c0e02085128d6003e58aea55",
      credits: "Artwork: Studio Spaziale 2026"
    },
    {
      id: "photo-cover-fette",
      title: "Cover Ufficiale — Quel Salto Nel Vuoto",
      category: "Copertina",
      resolution: "1024 x 1024 px • 300 DPI",
      format: "JPEG / RGB (Print Ready)",
      url: "/images/albums/fette-biscottate-cover.jpeg",
      credits: "Artwork: Suno / Alessandro Rocchi 2026"
    },
    {
      id: "photo-portrait-1",
      title: "Artwork Traccia 1 — Rosso Marte",
      category: "Artwork",
      resolution: "2048 x 2048 px",
      format: "JPEG HD",
      url: "/images/artwork/track-1.jpeg",
      credits: "Alessandro Rocchi Archive"
    },
    {
      id: "photo-portrait-2",
      title: "Artwork Noir — Colazione Notturna",
      category: "Artwork",
      resolution: "2048 x 2048 px",
      format: "JPEG HD",
      url: "/images/artwork-fette/track-2.jpeg",
      credits: "Alessandro Rocchi Archive"
    },
    {
      id: "photo-portrait-3",
      title: "Artwork Traccia 10 — Balla la Polvere",
      category: "Artwork",
      resolution: "2048 x 2048 px",
      format: "JPEG HD",
      url: "/images/artwork/track-10.jpeg",
      credits: "Alessandro Rocchi Archive"
    },
    {
      id: "photo-portrait-4",
      title: "Artwork — C'è posto qui con me",
      category: "Artwork",
      resolution: "2048 x 2048 px",
      format: "JPEG HD",
      url: "/images/artwork-fette/track-3.jpeg",
      credits: "Alessandro Rocchi Archive"
    }
  ],
  pressReleases: [
    {
      id: "pr-vertigine",
      title: "«UNA VERTIGINE»: IL NUOVO ALBUM DI ALESSANDRO ROCCHI",
      subtitle: "Dieci racconti sospesi tra assenza, magnetismo notturno e verità interiori, ora disponibile su Spotify.",
      date: "7 Dicembre 2026",
      albumId: "una-vertigine",
      body: [
        "Esce su Spotify e sulle piattaforme digitali «Una Vertigine», il nuovo album di dieci tracce del cantautore e paroliere pesarese Alessandro Rocchi.",
        "Dall'apertura intensa di «Dentro le persone» e «Se il buio ti mette paura» fino alla title-track «Una vertigine» e alla chiusura di «Dirti addio», il disco alterna ballate indie rock, sfumature alternative R&B, soul notturno e folk acustico con una scrittura diretta e cinematografica.",
        "«Sono dieci canzoni che parlano dell'equilibrio perduto: quando qualcuno scivola via come una crepa sul vetro, quando un incontro ti toglie il pavimento da sotto i piedi e quando scegli di restare e respirare senza fuggire», racconta Alessandro Rocchi."
      ],
      trackByTrack: [
        { title: "01. Dentro le persone", notes: "«Sotto un cielo senza pace, dietro un vetro illuminato, c’è qualcuno che sorride con il cuore disarmato.»" },
        { title: "02. Se il buio ti mette paura", notes: "«Tu guarda davanti, ti guido, non serve sapere perché: se il buio ti mette paura ci sono io prima di te.»" },
        { title: "03. Sono la cosa migliore che hai", notes: "«Tu tieni la foto col filtro migliore, io quella sfocata, chissà chi ha ragione: sono io la cosa migliore che avrai.»" },
        { title: "04. Sepolto nel tuo gelo", notes: "«Su in cima alla montagna dove il freddo morde i denti, mi hai sepolto nel tuo gelo finché il sole è filtrato.»" },
        { title: "05. Restare", notes: "«La vita è bella quando va piano, quando non devi arrivare lontano: restare, respirare, sentire tutto senza capire.»" },
        { title: "06. Tutto quello che cerchiamo", notes: "«Un piano perfetto per non fallire, basta non scegliere, basta sparire: tengo le porte a metà, per prudenza, chiamo equilibrio la mia assenza.»" },
        { title: "07. Odio questa fase", notes: "«Odio questa fase, questo restare a metà: con un piede sulla porta, che freddo in città.»" },
        { title: "08. Non mi puoi più chiamare", notes: "«Sono a un passo dal dimenticarti, dalla voglia di ricominciare, a un passo da una vita in cui non mi puoi più chiamare.»" },
        { title: "09. Una vertigine", notes: "«Sei l'unico traffico che ho nella testa, e mi chiedo se è il caso di spingermi oltre, se farti vedere la faccia più onesta.»" },
        { title: "10. Dirti addio", notes: "«Non ho fatto in tempo a salutare, a dirti resta o almeno guarda indietro: sei scivolato via senza parlare, come una crepa che attraversa il vetro.»" }
      ]
    },
    {
      id: "pr-mars",
      title: "ALESSANDRO ROCCHI PRESENTA «NON C'È VITA SU MARTE»",
      subtitle: "Dalla poesia d'autore all'odissea sonora: la forza evocativa della parola scritta.",
      date: "3 Ottobre 2026",
      albumId: "non-ce-vita-su-marte",
      body: [
        "Esce «Non C'è Vita Su Marte», il concept album d'esordio del cantautore e autore pesarese Alessandro Rocchi, disponibile su tutte le piattaforme streaming e in edizione speciale vinile.",
        "Nato da un'intensa vocazione poetica coltivata fin dall'infanzia — sulle orme della grande tradizione di De André, Dalla, Gaetano e Battiato —, il disco si compone di 10 brani legati da una trama lirica ed emotiva profonda, dove la scrittura indaga le pieghe della solitudine e della ricerca di senso.",
        "Il disco indaga la desolazione interiore, l'incomunicabilità e il bisogno di verità dell'uomo contemporaneo: «Ho cercato di tradurre in musica la sensazione di galleggiare nello spazio profondo, per scoprire che il vuoto più vertiginoso non si trova nell'universo, ma dentro le nostre stanze interiori», spiega l'artista.",
        "L'opera è corredata da video canvas d'autore sincronizzati per ciascun brano, creando un'esperienza multimediale completa per il vinile e per lo schermo."
      ],
      trackByTrack: [
        { title: "01. Non C'è Vita Su Marte", notes: "«Certe domeniche sembrano infinite: le persone si perdono proprio quando si sono capite.»" },
        { title: "02. Perché Sei Dovuto Andare Via", notes: "«Ho questa strana sensazione di averti perso prima ancora di poterti salutare.»" },
        { title: "03. Rumore", notes: "«Ma quanto costa il silenzio quando sai da che parte stare?»" },
        { title: "04. Non Sono Più Niente.", notes: "«Ostento un rigore da asceta d’oriente, ma basta una tua sillaba e non sono più niente.»" },
        { title: "05. Quello Che Resta", notes: "«Non tutto quello che resta è ancora amore: ci sono eccezioni alle regole.»" },
        { title: "06. Tu Sai Come Si Consola", notes: "«So piegare da solo le lenzuola, ma ti chiamo: tu sai come si consola.»" },
        { title: "07. Mi viene da ridere", notes: "«A consumare il pollice sulle mode, come un rosario quando hai perso la fede.»" },
        { title: "08. Non Respiro Più", notes: "«Il mio nome è difficile da dire: non chiamarmi mentre mi vedi scomparire.»" },
        { title: "09. Sognando di essere sveglio", notes: "«Se ogni confine è una riga tracciata da una mano che non l'ha mai attraversata.»" },
        { title: "10. Balla la polvere", notes: "«Siamo soltanto figure di creta sotto un soffitto di cielo incrinato.»" }
      ]
    },
    {
      id: "pr-galla",
      title: "«LE COSE CHE TORNANO A GALLA»: IL NUOVO ALBUM DI ALESSANDRO ROCCHI",
      subtitle: "10 tracce tra canzone d'autore, atmosfere noir e memorie che riemergono dal silenzio.",
      date: "18 Ottobre 2026",
      albumId: "le-cose-che-tornano-a-galla",
      body: [
        "Con «Le Cose Che Tornano A Galla», il cantautore e paroliere pesarese Alessandro Rocchi firma il suo secondo album ufficiale: un viaggio intimo e notturno di 10 brani inediti.",
        "Dal respiro internazionale e sospeso di «Shanghai» e «Io e Te» fino alla title-track e alle schegge emotive di «C'è posto qui con me», «Pezzi di vetro» e «Fette Biscottate e Marmellata», il disco esplora tutto ciò che il tempo non riesce a cancellare.",
        "«Ci sono giorni in cui il mare restituisce ciò che credevi perduto per sempre: parole, volti, promesse rimaste a metà. Queste dieci canzoni sono nate per dare una casa a quelle memorie», racconta l'autore."
      ],
      trackByTrack: [
        { title: "01. Shanghai", notes: "«Un manifesto lucido e visionario dove la distanza geografica diventa specchio delle contraddizioni del nostro tempo.»" },
        { title: "02. Io e Te", notes: "«Due solitudini che si riconoscono nel rumore del mondo e scelgono di restare.»" },
        { title: "03. Le cose che tornano a galla", notes: "«Ci sono giorni in cui il mare restituisce ciò che credevi perduto per sempre.»" },
        { title: "04. C'è posto qui con me", notes: "«Mi hai lasciato a metà tra una parola e un'emozione.»" },
        { title: "05. Pezzi di vetro", notes: "«Attento a dove cammini a piedi nudi in salotto: a volte le parole si rompono sul pavimento.»" },
        { title: "06. Quel salto nel vuoto", notes: "«Non c'è una meta, non serve una mappa: conta soltanto chi resta e chi scappa.»" },
        { title: "07. Fette Biscottate e Marmellata", notes: "«Sorrido quando serve, poi mi dimentico di togliermelo dal viso.»" },
        { title: "08. Resta ancora un po'", notes: "«Mi racconti una cosa che non avevi mai detto, io rido nel punto sbagliato e tu fai lo stesso.»" },
        { title: "09. Restiamo a guardare", notes: "«Lascia le scarpe vicino all'ingresso, dimmi che il mondo fa schifo lo stesso.»" },
        { title: "10. Tienimi giù", notes: "«Ci feriamo con parole appena sotto la pelle, ma abbastanza a fondo per dover ricucire.»" }
      ]
    },
    {
      id: "pr-fette",
      title: "«QUEL SALTO NEL VUOTO»: IL NOIR METROPOLITANO DI ALESSANDRO ROCCHI",
      subtitle: "14 tracce di dolcezza amara, ombre urbane e ritmiche notturne.",
      date: "Ottobre 2026",
      albumId: "fette-biscottate-e-marmellata",
      body: [
        "A completamento di una feconda stagione creativa, il cantautore pesarese Alessandro Rocchi pubblica «Quel Salto Nel Vuoto», un'opera che vira verso atmosfere noir, confidenziali e urbane.",
        "Il contrasto tra il rito rassicurante della quotidianità e l'impatto vertiginoso con la solitudine notturna fa da sfondo a 14 tracce di rara finezza lirica, dove il timbro cantautorale si sposa con rimshot asciutti, trombe jazzate con sordina, campionamenti foley e un calore analogico avvolgente.",
        "Ancora una volta, i versi nati dalla penna di Rocchi trovano compimento in una scrittura intimista e cinematografica, dove ogni parola, rima e silenzio è dosato per restituire un racconto autentico e coinvolgente."
      ],
      trackByTrack: [
        { title: "01. Quel salto nel vuoto", notes: "«Non c'è una meta, non serve una mappa: conta soltanto chi resta e chi scappa.»" },
        { title: "02. Le cose che tornano a galla (Edit)", notes: "«Ci sono storie che non chiedono il permesso di ritornare, come pezzi di legno dopo la tempesta.»" },
        { title: "03. Fette Biscottate e Marmellata", notes: "«Sorrido quando serve, poi mi dimentico di togliermelo dal viso.»" },
        { title: "04. C'è posto qui con me", notes: "«Mi hai lasciato a metà tra una parola e un'emozione.»" },
        { title: "05. Resta ancora un po'", notes: "«Mi racconti una cosa che non avevi mai detto, io rido nel punto sbagliato e tu fai lo stesso.»" },
        { title: "06. Tienimi giù", notes: "«Ci feriamo con parole appena sotto la pelle, ma abbastanza a fondo per dover ricucire.»" },
        { title: "07. Restiamo a guardare", notes: "«Lascia le scarpe vicino all’ingresso, dimmi che il mondo fa schifo lo stesso.»" },
        { title: "08. Pezzi di vetro", notes: "«Attento a dove cammini a piedi nudi in salotto: a volte le parole si rompono sul pavimento.»" },
        { title: "09. Tutto", notes: "«Chiedere tutto è l'unico modo per non accontentarsi di quello che lasciano gli altri.»" },
        { title: "10. Sepolto nel tuo gelo", notes: "«L'inverno non arriva con la neve, ma quando gli occhi di chi ami non ti riconoscono più.»" },
        { title: "11. Lasciami una luce accesa", notes: "«Quella sul comodino, sul libro aperto, come fanno le madri quando il cuore è incerto.»" },
        { title: "12. Solo Di Passaggio", notes: "«Non lasciare valigie disfare qui: siamo ospiti provvisori della nostra stessa nostalgia.»" },
        { title: "13. Lampo d'Otone", notes: "«Un lampo d'argento, una curva, un rumore: la vita che inciampa nel giro d'un'ora.»" },
        { title: "14. Le cose che tornano a galla", notes: "«Ci sono giorni in cui il mare restituisce ciò che credevi perduto per sempre.»" }
      ]
    }
  ],
  quotes: [
    {
      id: "quote-1",
      quote: "Alessandro Rocchi dimostra come la grande tradizione cantautorale italiana possa rinnovarsi con vigore contemporaneo, mettendo sempre al centro il peso specifico e la nobiltà del testo letterario.",
      source: "Indie Sound Magazine",
      role: "Critica Musicale",
      year: "2026"
    },
    {
      id: "quote-2",
      quote: "Dall'immensità cosmica di Marte all'intimità amara di una tazza di caffè: parole che arrivano da lontano e trovano oggi una veste sonora impeccabile.",
      source: "Canzone & Visioni",
      role: "Editoriale Stampa",
      year: "2026"
    },
    {
      id: "quote-3",
      quote: "Un autore di Pesaro che custodisce l'eredità di De André e Dalla, trasformando la scrittura poetica in canzoni dal respiro universale.",
      source: "Alternative Waves",
      role: "Recensione Album",
      year: "2026"
    }
  ],
  liveSetups: [
    {
      format: "Duo Elettro-Acustico (Club / Teatri / Intimate)",
      description: "Set intimo e suggestivo per club, gallerie e teatri d'autore, focalizzato su voce, chitarre acustiche ed elettriche, loop station e sintetizzatori analogici.",
      lineup: ["Alessandro Rocchi (Voce, Chitarre, Synth, FX)", "Polistrumentista (Basso, Pad, Backing Vocals)"],
      duration: "60 - 75 minuti"
    },
    {
      format: "Full Band (Festival / Club Grandi / Rassegne)",
      description: "Show d'impatto ad alta dinamica con sonorità alternative rock potenti, visual sincronizzati e l'intera riproduzione delle suite dei due album.",
      lineup: [
        "Alessandro Rocchi (Voce solista, Chitarra)",
        "Chitarra solista & Synth",
        "Basso elettrico / Synth bass",
        "Batteria acustica & Trigger pad"
      ],
      duration: "80 - 95 minuti"
    }
  ],
  techRiderNotes: [
    "P.A. adeguato alla capienza della sala con sub-woofer efficienti.",
    "Monitor di palco: 2 o 4 mandate indipendenti (oppure supporto In-Ear Monitor).",
    "Canali mixer: 14 canali (Duo) / 22 canali (Full Band).",
    "Supporto per proiettore / schermo LED per video canvas (opzionale su richiesta)."
  ],
  contacts: {
    email: "arocchi@gmail.com",
    managementEmail: "arocchi@gmail.com",
    pressEmail: "arocchi@gmail.com",
    bookingEmail: "arocchi@gmail.com",
    location: "Pesaro (Marche), Italia",
    socials: {
      spotify: "https://open.spotify.com/artist/4ofkSpzwPAOaANkHl42aMs",
      instagram: "https://instagram.com/alessandrorocchi",
      youtube: "https://youtube.com/@alessandrorocchi",
      email: "arocchi@gmail.com"
    }
  }
};

EPK_DATA.photos = EPK_DATA.photos.map((p) => ({ ...p, url: resolveAssetUrl(p.url) }));
