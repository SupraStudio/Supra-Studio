// Traductions EN / IT des deux articles qui n'en avaient pas encore :
// « Pourquoi choisir Supra Studio » et « Les étapes d'une rénovation d'appartement à Paris ».
type Tr = {
  title?: string; metaTitle?: string; excerpt?: string; category?: string; readingTime?: string; intro?: string;
  sections?: { heading: string; paragraphs: string[]; image?: { src: string; caption?: string; afterParagraph?: number } }[];
  keywords?: string[];
};
type Extra = Record<string, Partial<Record<"en" | "it", Tr>>>;

const CAL = "https://calendly.com/paul-cohen-suprastudio/30min";

export const JOURNAL_I18N_EXTRA: Extra = {
  "pourquoi-choisir-supra-studio-architecte-interieur-paysagiste-paris": {
    en: {
      title: "Why choose Supra Studio? One intention for the interior, the landscape and the furniture",
      metaTitle: "Why Choose Supra Studio, Interior Architect in Paris",
      excerpt:
        "A French-Italian duo, one intention for interior architecture, landscape and bespoke furniture: what sets Supra Studio apart, and which projects it suits best.",
      category: "Advice & expertise",
      readingTime: "7 min",
      intro:
        "Choosing an interior architect in Paris means entrusting the place where you live, and often a large share of your budget, to someone you only know through a few images. Rather than piling up promises, we prefer to say simply how we work, what sets us apart, and which projects our approach suits best. It is up to you to judge whether it matches what you are looking for.",
      sections: [
        {
          heading: "One intention, from the interior to the garden",
          paragraphs: [
            "In a renovation project, you often have to coordinate several people: an architect for the structure, an interior architect for the spaces, a landscape designer for the outdoors, a joiner for the furniture. Each does their job well, but their visions do not always agree, and the client ends up, unwillingly, as the conductor.",
            "Supra Studio was born from the opposite conviction: thinking about space as a whole. Interior architecture, landscape and bespoke furniture are designed by the same team, with the same intention. The living room speaks to the terrace, the threshold between the living space and the garden is drawn as a moment in its own right, and the bespoke bookcase or kitchen extends the architecture instead of being added to it afterwards.",
          ],
          image: {
            src: "/assets/images/jardin-piscine-villa-sabaudia-italie.webp",
            caption: "Giardino De Ninno, Sabaudia (Italy): landscape redesign of a garden around an existing pool, project in design, Supra Studio",
          },
        },
        {
          heading: "A French-Italian duo, two outlooks that complement each other",
          paragraphs: [
            "Supra Studio brings together Paul Cohen and Beatrice Congiu. Paul trained in Bordeaux in interior architecture and landscape design, and is a certified landscape designer (D.E.). Beatrice graduated from La Sapienza in Rome and holds the HMONP licence in Paris. Both have worked in well-known firms, on projects ranging from housing to public facilities, from interior fit-out to landscape, with experience in design, site supervision and coordination of contractors.",
            "They met while working together on a competition project and found they shared the same idea of architecture: simplicity, balance, sophistication. Their way of working rests on an openly acknowledged balance: Paul brings plenty of ideas, Beatrice brings the link with the concrete. The aim is the most fitting and distinctive project possible, carried out with rigorous, rational technique.",
          ],
        },
        {
          heading: "Simplicity as a form of sophistication",
          paragraphs: [
            "Our approach is discreet. We do not seek effect: we seek rightness. Natural materials, balanced colours, simple lines, and particular attention to thresholds, those places where you pass from inside to outside, from one material to an atmosphere, from a use to an emotion.",
            "This simplicity is only possible if the detail is mastered. A well-handled detail, like a piece of jewellery, can on its own elevate a line, a volume or a perspective, and create that small silence of observation that makes a place feel obvious. This is where, in our view, the difference lies between a well-decorated interior and a space that elevates everyday life.",
          ],
          image: {
            src: "/assets/images/casa-duy-rome-renovation-appartement-salon.webp",
            caption: "Casa Duy, Rome: renovation of an 81 m² apartment, project in design, Supra Studio",
          },
        },
        {
          heading: "A clear method, from the first visit to handover",
          paragraphs: [
            "A successful project is first of all one whose stages you understand. At Supra Studio, everything starts with a free on-site visit, to understand the place, your uses and your constraints. Then comes the feasibility study: what is possible within the building, within the co-ownership rules and within your budget, before committing to a design.",
            "The design covers the sketch and then the preliminary design: plans, volumes, materials, light and bespoke furniture, presented so that you can judge and adjust them. We then prepare the technical file and consult contractors, and follow the site through to completion. At each phase you know what has been decided, what remains to be decided, and what it means for the budget and the schedule.",
            "If cost is on your mind, we explain how [interior architect fees in Paris](/en/journal/honoraires-architecte-interieur-paris) are calculated, as well as the [full budget of an apartment renovation](/en/journal/cout-renovation-appartement-paris-budget-complet).",
          ],
        },
        {
          heading: "A direct contact, from design to site",
          paragraphs: [
            "At Supra Studio, you deal with the two people who design your project, from the first sketch to the handover of the site, and not with a team that changes from one phase to the next. This continuity avoids loss of information, misunderstandings and decisions made without you.",
            "The projects shown on this site illustrate how we think: an apartment renovation in Rome, the transformation of a former garage into a family home in Bordeaux, the refurbishment of a brasserie in Paris, Left Bank, the redesign of a garden around a pool in Italy. Each starts from a real place, real uses and real constraints, and ends with plans and perspectives that you can judge before committing.",
            "The studio is covered by professional liability and ten-year insurance, and we rely on our site experience to coordinate contractors and keep control of the budget and the schedule.",
          ],
          image: {
            src: "/assets/images/brasserie-paris-salle-restaurant-renovee.webp",
            caption: "Refurbishment of a brasserie, Paris Left Bank: project in design, Supra Studio",
          },
        },
        {
          heading: "Which projects is Supra Studio the right choice for?",
          paragraphs: [
            "Our approach is most relevant when the project truly engages the space: renovating an apartment or a house, re-planning rooms, creating a link between the home and its terrace, balcony or garden, or designing bespoke furniture integrated into the architecture. We work in Paris, Bordeaux and Rome.",
            "Conversely, if you simply want to refresh a room or choose a few pieces of furniture, other solutions will probably be better suited and less expensive. At the first conversation, we tell you frankly whether your project justifies an architect's support, and in what form.",
            `**Have a renovation or interior project in Paris?** [Book an appointment](${CAL}) for a first conversation, or [get in touch](/en/contact) to tell us about it. Our [interior architect support in Paris](/en/services) covers every stage, from the first visit to handover.`,
          ],
        },
        {
          heading: "Frequently asked questions",
          paragraphs: [
            "**Why bring an interior architect and a landscape designer together on one project?** Because the quality of a home is often decided where the interior meets the exterior: light, views, circulation, continuity of materials. A single outlook on the whole avoids mismatches between several contractors and makes the result more coherent. To go further, read our article on [visual continuity between interior and garden](/en/journal/continuite-visuelle-interieur-jardin-architecture-in-out).",
            "**Does Supra Studio only work in Paris?** Our studio is based in Paris, in the 12th arrondissement, and we work in Paris, Bordeaux and Rome, in line with the origins and experience of each of the two partners.",
            "**How does working with Supra Studio go?** It starts with an on-site visit, followed by a feasibility study, then design (sketch and preliminary design), consultation of contractors and site supervision through to completion. Each phase can be detailed in a clear quote before you commit.",
            "**How do you choose an interior architect beyond their images?** By looking at how they think: do they start with your daily life, do they explain their choices, do they separate their own taste from your uses? We detail these criteria in our article on [how to choose your interior architect in Paris](/en/journal/choisir-architecte-interieur-paris).",
          ],
        },
      ],
      keywords: [
        "Why choose Supra Studio",
        "Interior architect Paris",
        "Landscape designer Paris",
        "Interior architect and landscape designer",
        "Bespoke furniture Paris",
        "French-Italian architecture studio",
      ],
    },
    it: {
      title: "Perché scegliere Supra Studio? Un'unica intenzione per interni, paesaggio e arredi",
      metaTitle: "Perché Scegliere Supra Studio, Architetto d'Interni a Parigi",
      excerpt:
        "Un duo franco-italiano, un'unica intenzione per architettura d'interni, paesaggio e arredi su misura: cosa distingue Supra Studio e per quali progetti è adatto.",
      category: "Consigli & competenze",
      readingTime: "7 min",
      intro:
        "Scegliere un architetto d'interni a Parigi significa affidare il luogo in cui si vive, e spesso una parte importante del proprio budget, a qualcuno che si conosce ancora solo attraverso qualche immagine. Piuttosto che moltiplicare le promesse, preferiamo dire semplicemente come lavoriamo, cosa ci distingue e per quali progetti il nostro approccio è più adatto. Sta a voi giudicare se corrisponde a ciò che cercate.",
      sections: [
        {
          heading: "Un'unica intenzione, dall'interno al giardino",
          paragraphs: [
            "In un progetto di ristrutturazione capita spesso di dover coordinare più interlocutori: un architetto per la struttura, un architetto d'interni per gli spazi, un paesaggista per l'esterno, un falegname per gli arredi. Ognuno fa bene il proprio mestiere, ma le loro visioni non sempre coincidono, e il cliente finisce, suo malgrado, per fare il direttore d'orchestra.",
            "Supra Studio nasce dalla convinzione opposta: pensare lo spazio nella sua totalità. Architettura d'interni, paesaggio e arredi su misura sono progettati dallo stesso team, con la stessa intenzione. Il soggiorno dialoga con la terrazza, la soglia tra la zona giorno e il giardino è disegnata come un momento a sé, e la libreria o la cucina su misura prolunga l'architettura invece di aggiungersi a posteriori.",
          ],
          image: {
            src: "/assets/images/jardin-piscine-villa-sabaudia-italie.webp",
            caption: "Giardino De Ninno, Sabaudia (Italia): riqualificazione paesaggistica di un giardino intorno a una piscina esistente, progetto in fase di progettazione, Supra Studio",
          },
        },
        {
          heading: "Un duo franco-italiano, due sguardi complementari",
          paragraphs: [
            "Supra Studio riunisce Paul Cohen e Beatrice Congiu. Paul si è formato a Bordeaux in architettura d'interni e paesaggio ed è paesaggista progettista D.E. Beatrice si è laureata alla Sapienza di Roma ed è abilitata HMONP a Parigi. Entrambi hanno lavorato in studi riconosciuti, su progetti che vanno dall'edilizia residenziale alle attrezzature pubbliche, dall'allestimento interno al paesaggio, con esperienza di progettazione, direzione lavori e coordinamento delle imprese.",
            "Si sono conosciuti lavorando insieme a un progetto di concorso e hanno scoperto di condividere la stessa idea di architettura: semplicità, equilibrio, raffinatezza. Il loro modo di lavorare si regge su un equilibrio dichiarato: Paul porta molte idee, Beatrice il rapporto con il concreto. L'obiettivo è il progetto più giusto e singolare possibile, realizzato con una tecnica rigorosa e razionale.",
          ],
        },
        {
          heading: "La semplicità come forma di raffinatezza",
          paragraphs: [
            "Il nostro approccio è discreto. Non cerchiamo l'effetto: cerchiamo la giustezza. Materiali naturali, colori equilibrati, linee semplici e un'attenzione particolare alle soglie, quei luoghi in cui si passa dall'interno all'esterno, da una materia a un'atmosfera, da un uso a un'emozione.",
            "Questa semplicità è possibile solo se il dettaglio è padroneggiato. Un dettaglio ben risolto, come un gioiello, può da solo esaltare una linea, un volume o una prospettiva e creare quel piccolo silenzio di osservazione che fa sembrare un luogo ovvio. È qui che si gioca, secondo noi, la differenza tra un interno ben arredato e uno spazio che eleva la vita quotidiana.",
          ],
          image: {
            src: "/assets/images/casa-duy-rome-renovation-appartement-salon.webp",
            caption: "Casa Duy, Roma: ristrutturazione di un appartamento di 81 m², progetto in fase di progettazione, Supra Studio",
          },
        },
        {
          heading: "Un metodo chiaro, dalla prima visita alla consegna",
          paragraphs: [
            "Un progetto riuscito è prima di tutto un progetto di cui si comprendono le fasi. Da Supra Studio tutto comincia con un sopralluogo gratuito, che permette di capire il luogo, i vostri usi e i vostri vincoli. Segue la fattibilità: ciò che è possibile nell'edificio, nel condominio e nel vostro budget, prima di impegnarsi nella progettazione.",
            "La progettazione comprende lo schizzo e poi il progetto preliminare: piante, volumi, materiali, luce e arredi su misura, presentati in modo che possiate valutarli e modificarli. Prepariamo poi il dossier tecnico e consultiamo le imprese, quindi seguiamo il cantiere fino al collaudo. In ogni fase sapete cosa è deciso, cosa resta da decidere e cosa comporta per budget e tempi.",
            "Se il costo vi preoccupa, spieghiamo come si calcolano gli [onorari di un architetto d'interni a Parigi](/it/journal/honoraires-architecte-interieur-paris) e il [budget completo di una ristrutturazione](/it/journal/cout-renovation-appartement-paris-budget-complet).",
          ],
        },
        {
          heading: "Un interlocutore diretto, dalla progettazione al cantiere",
          paragraphs: [
            "Da Supra Studio avete di fronte le due persone che progettano il vostro lavoro, dal primo schizzo alla consegna del cantiere, e non un team che cambia da una fase all'altra. Questa continuità evita perdite di informazioni, malintesi e scelte fatte senza di voi.",
            "I progetti presentati su questo sito illustrano il nostro modo di ragionare: la ristrutturazione di un appartamento a Roma, la trasformazione di un ex garage in casa di famiglia a Bordeaux, la riqualificazione di una brasserie a Parigi, Rive Gauche, la sistemazione di un giardino intorno a una piscina in Italia. Ognuno parte da un luogo, da usi e da vincoli reali e approda a piante e prospettive che potete valutare prima di impegnarvi.",
            "Lo studio è coperto da responsabilità civile professionale e da garanzia decennale, e ci appoggiamo alla nostra esperienza di cantiere per coordinare le imprese e mantenere il controllo di budget e tempi.",
          ],
          image: {
            src: "/assets/images/brasserie-paris-salle-restaurant-renovee.webp",
            caption: "Riqualificazione di una brasserie, Parigi Rive Gauche: progetto in fase di progettazione, Supra Studio",
          },
        },
        {
          heading: "Per quali progetti Supra Studio è la scelta giusta?",
          paragraphs: [
            "Il nostro approccio è più pertinente quando il progetto coinvolge davvero lo spazio: la ristrutturazione di un appartamento o di una casa, la ridistribuzione delle stanze, la creazione di un legame tra l'abitazione e la sua terrazza, il balcone o il giardino, oppure la progettazione di arredi su misura integrati nell'architettura. Interveniamo a Parigi, a Bordeaux e a Roma.",
            "Al contrario, se desiderate soltanto rinfrescare una stanza o scegliere qualche mobile, altre soluzioni saranno probabilmente più adatte e meno costose. Al primo colloquio vi diciamo con franchezza se il vostro progetto giustifica l'affiancamento di un architetto e in quale forma.",
            `**Avete un progetto di ristrutturazione o di sistemazione a Parigi?** [Prenotate un appuntamento](${CAL}) per un primo colloquio, oppure [contattateci](/it/contact) per presentarcelo. Il nostro [affiancamento di architetto d'interni a Parigi](/it/services) copre ogni fase, dalla prima visita alla consegna.`,
          ],
        },
        {
          heading: "Domande frequenti",
          paragraphs: [
            "**Perché riunire architetto d'interni e paesaggista nello stesso progetto?** Perché la qualità di un'abitazione si gioca spesso nel punto d'incontro tra interno ed esterno: luce, viste, percorsi, continuità dei materiali. Un unico sguardo sull'insieme evita le discrepanze tra più professionisti e rende il risultato più coerente. Per approfondire, leggete il nostro articolo sulla [continuità visiva tra interno e giardino](/it/journal/continuite-visuelle-interieur-jardin-architecture-in-out).",
            "**Supra Studio interviene solo a Parigi?** Il nostro studio ha sede a Parigi, nel 12° arrondissement, e interveniamo a Parigi, a Bordeaux e a Roma, in linea con le origini e l'esperienza dei due soci.",
            "**Come si svolge una collaborazione con Supra Studio?** Comincia con un sopralluogo, seguito da uno studio di fattibilità, poi dalla progettazione (schizzo e progetto preliminare), dalla consultazione delle imprese e dalla direzione lavori fino al collaudo. Ogni fase può essere dettagliata in un preventivo chiaro prima di impegnarsi.",
            "**Come scegliere il proprio architetto d'interni al di là delle immagini?** Osservando il suo modo di ragionare: parte dalla vostra vita quotidiana, spiega le sue scelte, distingue i propri gusti dai vostri usi? Questi criteri sono illustrati nel nostro articolo su [come scegliere l'architetto d'interni a Parigi](/it/journal/choisir-architecte-interieur-paris).",
          ],
        },
      ],
      keywords: [
        "Perché scegliere Supra Studio",
        "Architetto d'interni Parigi",
        "Paesaggista Parigi",
        "Architetto d'interni e paesaggista",
        "Arredi su misura Parigi",
        "Studio di architettura franco-italiano",
      ],
    },
  },
  "etapes-renovation-appartement-paris-par-ou-commencer": {
    en: {
      title: "Renovating an apartment in Paris: the stages of a project, from the idea to the handover of the keys",
      metaTitle: "Apartment Renovation Paris: The Stages, Where to Start?",
      excerpt:
        "January is a good time to start a project. Here are the stages of an apartment renovation in Paris, from the first idea to the handover of the keys: feasibility, design, co-ownership, contractors, site and completion.",
      category: "Advice & expertise",
      readingTime: "8 min",
      intro:
        "A new year begins, and with it the wish to finally redo your apartment. But where to start: an architect, contractor quotes, co-ownership approval, a budget? The confusion is normal. A renovation is a series of stages that follow one another in a precise order, and most bad surprises come from a stage that was skipped, or tackled too late. Here is how an apartment renovation project in Paris unfolds, from the first idea to the handover of the keys, and what has to be decided at each moment.",
      sections: [
        {
          heading: "First of all: say what you expect from your home",
          paragraphs: [
            "Before talking about materials or budget, the first stage takes place at home, on a sheet of paper. Who lives in the apartment, and how? Do you need an office, an extra bedroom, more storage, a kitchen open to the living room? What already works, and what do you want to keep? What bothers you day to day?",
            "It is better to describe uses than solutions. “I would like to knock down the kitchen wall” is a solution; “I want to cook without turning my back on my guests” is a need, to which an architect can propose several answers. Also note three things: the budget you are ready to commit to the project, the date by which you would like to be finished, and what matters most if not everything can be done. To size the budget, our article on the [cost of renovating an apartment in Paris](/en/journal/cout-renovation-appartement-paris-budget-complet) gives benchmarks.",
          ],
        },
        {
          heading: "Stage 1: the visit and the feasibility study",
          paragraphs: [
            "Every serious project starts on site. A visit helps you understand the place: the light at different times of day, the volumes, the general condition, the structure, the position of the services. Above all, it tells you whether what you imagine is possible within the building, within the co-ownership rules and within your budget.",
            "This is the feasibility stage: a short, well-defined step before committing to a detailed design. It identifies the points that condition everything else: a load-bearing wall, a drainage stack, a ceiling height, a co-ownership rule. If you have not yet bought your property, this stage is even more useful before signing: we explain it in our article on [why to call on an architect before buying](/en/journal/architecte-avant-achat-appartement-paris-faisabilite).",
          ],
        },
        {
          heading: "Stage 2: design, from sketch to preliminary design",
          paragraphs: [
            "Design comes next. It begins with the sketch: the main intentions, the layout of rooms, circulation, light. Then the preliminary design refines everything: detailed plans, volumes, choice of materials and colours, lighting, bespoke furniture, presented in plans and perspectives so that you can judge what you are going to get.",
            "This is the phase where it is easiest, and cheapest, to change your mind. Moving a partition on a plan only costs a little drawing time; moving it once it is built costs days of contractors' work and materials. Taking the time to adjust the project at this stage is the best investment in a renovation.",
          ],
          image: {
            src: "/assets/images/conception-renovation-appartement-paris-architecte-plans-materiaux.webp",
            caption: "Design: plans, material samples and perspectives, before any work starts",
            afterParagraph: 0,
          },
        },
        {
          heading: "Stage 3: co-ownership and permits",
          paragraphs: [
            "In Paris, almost all apartments are in co-ownership, and this is the stage that most often comes as a surprise. Work limited to the inside of your unit does not generally require approval, but you must respect the co-ownership rules: site hours, protection of common areas, use of the lift, removal of rubble. However, as soon as the project touches common parts (structure, façade, stacks, external appearance), co-ownership approval is required, and it is voted on at a general meeting.",
            "This is where the schedule can stretch: a general meeting is in principle held only once a year, unless an extraordinary meeting is requested. It must therefore be anticipated, and the file prepared with clear plans to make the decision easier. Depending on the nature of the work, a planning procedure may also be required, for example to change windows or a façade: everything is detailed in our article on the [prior declaration of works in Paris](/en/journal/declaration-prealable-travaux-paris).",
          ],
        },
        {
          heading: "Stage 4: the technical file and consulting contractors",
          paragraphs: [
            "Once the project is validated, the technical file is prepared: construction plans and a detailed description of the work, trade by trade (demolition, masonry, electrics, plumbing, joinery, floors, painting, bespoke furniture). This is the document that lets you request comparable quotes.",
            "Several contractors are then consulted on the same basis. This precision is essential: comparing two quotes written differently, one detailed and the other summary, is meaningless, and the cheapest is not always the one that covers everything. The architect analyses the offers with you, points out what is missing or overpriced, and helps you choose contractors on price but also on reliability and availability. This phase largely explains the famous [invisible part of the works budget](/en/journal/budget-travaux-renovation-paris-part-invisible), the part you can no longer see once the work is finished.",
          ],
        },
        {
          heading: "Stage 5: the site",
          paragraphs: [
            "The site follows a logical order, which avoids redoing what has just been finished. It starts with stripping out and demolition, then any structural reinforcement; next come the services (electrics, plumbing, ventilation), partitions and linings, joinery, floors, then painting, and finally the fitting of bespoke furniture, the kitchen and the finishing touches.",
            "Throughout this time, supervision matters as much as design: regular site meetings, checking what is built against the project, and decisions taken in time. A site without surprises almost never exists, especially in an old building: a wall hiding a surprise, a service in poor condition. What matters is to deal with each surprise without delay, to know what it changes in the budget and the schedule, and to have changes validated in writing before committing to them.",
          ],
          image: {
            src: "/assets/images/chantier-cloisons-reseaux-appartement-haussmannien-paris.webp",
            caption: "During works: partition framing, services visible before closing up, and bespoke joinery waiting to be fitted",
            afterParagraph: 0,
          },
        },
        {
          heading: "Stage 6: acceptance and handover of the keys",
          paragraphs: [
            "At the end of the work comes acceptance: a detailed visit of the home, room by room, to check that everything matches the project and note any defects. These are listed in an acceptance report, as reservations that the contractors must clear within an agreed period. This is also when payment of the balance is arranged.",
            "Acceptance opens the legal guarantees: the guarantee of perfect completion, lasting one year, which obliges contractors to repair the defects reported, and the ten-year guarantee, which covers for ten years the most serious damage affecting the soundness of the works. It is therefore important not to accept lightly, and to check that each contractor is properly insured before the site begins.",
          ],
          image: {
            src: "/assets/images/appartement-haussmannien-renove-parquet-verriere-remise-des-cles.webp",
            caption: "Handover of the keys: a renovated Haussmannian apartment, with a glazed partition and bespoke storage",
          },
        },
        {
          heading: "How much time should you allow?",
          paragraphs: [
            "The duration of a project depends on its scale, and it would be misleading to give a figure without knowing the property. For a complete apartment renovation, you need to think in months, not weeks, adding up design, permits, consultation of contractors and the site itself.",
            "What lengthens the schedule: a project that touches the structure, a co-ownership approval to obtain, a planning procedure, late choices or changes during the works, bespoke pieces to order. What secures it: a project decided before the site, a complete technical file, contractors consulted early and regular supervision. Our advice is to start from the date by which you want to be finished, then work back through the schedule, stage by stage, to know when you really need to begin.",
          ],
        },
        {
          heading: "Where to start, concretely, this month?",
          paragraphs: [
            "Four simple steps are enough to launch a project on a sound footing. Write down your uses and priorities, on one page. Gather the property's documents: plans, co-ownership rules, minutes of the latest general meetings. Set a realistic works budget, keeping a margin for the unexpected. And book an appointment with an architect for a first visit.",
            `**Have a renovation project in Paris?** [Book an appointment](${CAL}) for a free on-site visit, or [get in touch](/en/contact) to present your project. Our [interior architect support in Paris](/en/services) covers every stage described here, from feasibility to completion of the site, and in one article we explain how [interior architect fees](/en/journal/honoraires-architecte-interieur-paris) are calculated.`,
          ],
        },
        {
          heading: "Frequently asked questions",
          paragraphs: [
            "**Do you need an architect to renovate an apartment?** The law does not require an architect for most interior work in an apartment. But as soon as the project changes the spaces, touches the structure, requires co-ownership approval or involves several trades, the architect's role is valuable: they design, prepare the technical file, consult contractors and supervise the site. Our article on [how to choose your interior architect in Paris](/en/journal/choisir-architecte-interieur-paris) details the criteria.",
            "**How long before the site starts?** Between the first visit and the first day on site, allow several months for a complete renovation: design, any permits, consultation of contractors and scheduling of their work.",
            "**Can you live in the apartment during the works?** For a complete renovation, it is strongly discouraged: dust, noise, water and electricity cuts, contractors coming and going. For work limited to one or two rooms, it is possible with good organisation.",
            "**When should you talk about budget?** From the start. A realistic budget conditions design choices, and comparing it with a first estimate lets you adjust the project before drawing too far. Our articles on the [budget of a renovation in Paris](/en/journal/cout-renovation-appartement-paris-budget-complet) and on the [invisible part of the works budget](/en/journal/budget-travaux-renovation-paris-part-invisible) help you anticipate.",
          ],
        },
      ],
      keywords: [
        "Apartment renovation stages Paris",
        "Where to start apartment renovation",
        "Apartment renovation Paris 2027",
        "Renovation schedule",
        "How a renovation project unfolds",
        "Interior architect Paris",
      ],
    },
    it: {
      title: "Ristrutturare un appartamento a Parigi: le fasi di un progetto, dall'idea alla consegna delle chiavi",
      metaTitle: "Ristrutturazione Appartamento Parigi: Le Fasi, Da Dove Iniziare?",
      excerpt:
        "Gennaio è il momento giusto per avviare un progetto. Ecco le fasi di una ristrutturazione a Parigi, dalla prima idea alla consegna delle chiavi: fattibilità, progettazione, condominio, imprese, cantiere e collaudo.",
      category: "Consigli & competenze",
      readingTime: "8 min",
      intro:
        "Comincia un nuovo anno, e con esso la voglia di rifare finalmente il proprio appartamento. Ma da dove iniziare: un architetto, i preventivi delle imprese, l'autorizzazione del condominio, un budget? La confusione è normale. Una ristrutturazione è una successione di fasi che si concatenano in un ordine preciso, e la maggior parte delle brutte sorprese deriva da una fase saltata o affrontata troppo tardi. Ecco come si svolge un progetto di ristrutturazione a Parigi, dalla prima idea alla consegna delle chiavi, e cosa occorre decidere in ogni momento.",
      sections: [
        {
          heading: "Prima di tutto: dire cosa vi aspettate dalla vostra casa",
          paragraphs: [
            "Prima di parlare di materiali o di budget, la prima fase si svolge a casa, su un foglio di carta. Chi vive nell'appartamento e come? Serve uno studio, una camera in più, più contenitori, una cucina aperta sul soggiorno? Cosa funziona già e si vuole conservare? Cosa vi disturba nella vita quotidiana?",
            "Meglio descrivere usi che soluzioni. «Vorrei abbattere il muro della cucina» è una soluzione; «voglio cucinare senza dare le spalle ai miei ospiti» è un'esigenza, a cui un architetto potrà proporre diverse risposte. Annotate anche tre cose: la somma che siete pronti a dedicare al progetto, la data entro cui vorreste aver finito e ciò che conta di più se non si può fare tutto. Per calibrare il budget, il nostro articolo sul [costo di una ristrutturazione a Parigi](/it/journal/cout-renovation-appartement-paris-budget-complet) offre dei riferimenti.",
          ],
        },
        {
          heading: "Fase 1: il sopralluogo e la fattibilità",
          paragraphs: [
            "Ogni progetto serio comincia sul posto. Una visita permette di capire il luogo: la luce nelle diverse ore, i volumi, lo stato generale, la struttura, la posizione degli impianti. Soprattutto permette di dire se ciò che immaginate è possibile nell'edificio, nelle regole del condominio e nel vostro budget.",
            "È la fase della fattibilità: un momento breve e circoscritto, prima di impegnarsi in una progettazione dettagliata. Individua i punti che condizionano tutto il resto: un muro portante, una colonna di scarico, un'altezza sotto soffitto, una regola condominiale. Se non avete ancora acquistato l'immobile, questa fase è ancora più utile prima del rogito: la spieghiamo nel nostro articolo sul [perché rivolgersi a un architetto prima di acquistare](/it/journal/architecte-avant-achat-appartement-paris-faisabilite).",
          ],
        },
        {
          heading: "Fase 2: la progettazione, dallo schizzo al progetto preliminare",
          paragraphs: [
            "Segue la progettazione. Comincia con lo schizzo: le grandi intenzioni, la distribuzione delle stanze, i percorsi, la luce. Poi il progetto preliminare precisa il tutto: piante dettagliate, volumi, scelta di materiali e colori, illuminazione, arredi su misura, presentati in piante e prospettive perché possiate giudicare ciò che otterrete.",
            "È la fase in cui è più facile, e meno costoso, cambiare idea. Spostare una parete su una pianta costa solo un po' di tempo di disegno; spostarla una volta costruita costa giornate di impresa e materiali. Prendersi il tempo di mettere a punto il progetto in questa fase è il miglior investimento di una ristrutturazione.",
          ],
          image: {
            src: "/assets/images/conception-renovation-appartement-paris-architecte-plans-materiaux.webp",
            caption: "La progettazione: piante, campioni di materiali e prospettive, prima di ogni cantiere",
            afterParagraph: 0,
          },
        },
        {
          heading: "Fase 3: il condominio e le autorizzazioni",
          paragraphs: [
            "A Parigi quasi tutti gli appartamenti sono in condominio, ed è la fase che sorprende più spesso. I lavori limitati all'interno della vostra unità non richiedono in genere un'approvazione, ma occorre rispettare il regolamento condominiale: orari di cantiere, protezione delle parti comuni, uso dell'ascensore, smaltimento delle macerie. Invece, non appena il progetto tocca le parti comuni (struttura, facciata, colonne, aspetto esterno), serve l'accordo del condominio, che si vota in assemblea generale.",
            "È qui che i tempi possono allungarsi: un'assemblea generale si tiene in linea di principio una sola volta all'anno, salvo richiesta di una riunione straordinaria. Bisogna dunque prevederla e preparare il dossier con piante chiare per facilitare la decisione. A seconda dei lavori può imporsi anche una pratica urbanistica, per esempio per modificare finestre o una facciata: tutto è spiegato nel nostro articolo sulla [dichiarazione preliminare dei lavori a Parigi](/it/journal/declaration-prealable-travaux-paris).",
          ],
        },
        {
          heading: "Fase 4: il dossier tecnico e la consultazione delle imprese",
          paragraphs: [
            "Una volta validato il progetto, si prepara il dossier tecnico: piante esecutive e descrizione dettagliata dei lavori, categoria per categoria (demolizioni, opere murarie, impianto elettrico, idraulica, serramenti, pavimenti, tinteggiatura, arredi su misura). È questo documento che permette di richiedere preventivi confrontabili.",
            "Più imprese vengono quindi consultate sulla stessa base. Questa precisione è essenziale: confrontare due preventivi redatti in modo diverso, uno dettagliato e l'altro sommario, non ha senso, e il più economico non è sempre quello che copre tutto. L'architetto analizza le offerte con voi, segnala ciò che manca o è sovrastimato e vi aiuta a scegliere le imprese in base al prezzo ma anche all'affidabilità e alla disponibilità. Questa fase spiega in gran parte la celebre [parte invisibile del budget lavori](/it/journal/budget-travaux-renovation-paris-part-invisible), quella che non si vede più a cantiere concluso.",
          ],
        },
        {
          heading: "Fase 5: il cantiere",
          paragraphs: [
            "Il cantiere segue un ordine logico, che evita di rifare ciò che è appena stato finito. Si comincia con le rimozioni e le demolizioni, poi gli eventuali rinforzi strutturali; seguono gli impianti (elettrico, idraulico, ventilazione), le tramezzature e i controfodera, i serramenti, i pavimenti, poi le tinteggiature e infine la posa degli arredi su misura, della cucina e delle finiture.",
            "Per tutto questo tempo la direzione lavori conta quanto la progettazione: riunioni di cantiere regolari, verifica di ciò che è realizzato rispetto al progetto e decisioni prese in tempo. Un cantiere senza imprevisti non esiste quasi mai, soprattutto in un edificio antico: un muro che nasconde una sorpresa, un impianto in cattivo stato. Ciò che conta è affrontare ogni imprevisto senza attendere, sapere cosa cambia per budget e tempi e far validare per iscritto le modifiche prima di avviarle.",
          ],
          image: {
            src: "/assets/images/chantier-cloisons-reseaux-appartement-haussmannien-paris.webp",
            caption: "Durante i lavori: ossatura delle tramezzature, impianti visibili prima della chiusura e serramenti su misura in attesa",
            afterParagraph: 0,
          },
        },
        {
          heading: "Fase 6: il collaudo e la consegna delle chiavi",
          paragraphs: [
            "Al termine dei lavori arriva il collaudo: una visita dettagliata dell'abitazione, stanza per stanza, per verificare che tutto corrisponda al progetto e annotare gli eventuali difetti. Questi sono elencati in un verbale di collaudo, sotto forma di riserve che le imprese devono eliminare entro un termine concordato. È anche il momento in cui si organizza il pagamento del saldo.",
            "Il collaudo apre le garanzie legali: la garanzia di perfetto compimento, della durata di un anno, che obbliga le imprese a riparare i difetti segnalati, e la garanzia decennale, che copre per dieci anni i danni più gravi che interessano la solidità dell'opera. È dunque importante non accettare alla leggera e verificare che ogni impresa sia assicurata prima dell'inizio del cantiere.",
          ],
          image: {
            src: "/assets/images/appartement-haussmannien-renove-parquet-verriere-remise-des-cles.webp",
            caption: "La consegna delle chiavi: un appartamento haussmanniano ristrutturato, con parete vetrata e contenitori su misura",
          },
        },
        {
          heading: "Quanto tempo bisogna prevedere?",
          paragraphs: [
            "La durata di un progetto dipende dalla sua portata, e sarebbe ingannevole annunciare una cifra senza conoscere l'immobile. Per una ristrutturazione completa bisogna ragionare in mesi, non in settimane, sommando progettazione, autorizzazioni, consultazione delle imprese e cantiere vero e proprio.",
            "Ciò che allunga i tempi: un progetto che tocca la struttura, un accordo condominiale da ottenere, una pratica urbanistica, scelte tardive o modifiche in corso d'opera, lavorazioni su misura da ordinare. Ciò che li mette in sicurezza: un progetto deciso prima del cantiere, un dossier tecnico completo, imprese consultate presto e una direzione lavori regolare. Il nostro consiglio è partire dalla data in cui volete aver finito e risalire il calendario a ritroso, fase per fase, per sapere quando bisogna davvero cominciare.",
          ],
        },
        {
          heading: "Da dove iniziare, concretamente, questo mese?",
          paragraphs: [
            "Bastano quattro gesti semplici per avviare un progetto su buone basi. Scrivere i vostri usi e le vostre priorità, su una pagina. Raccogliere i documenti dell'immobile: planimetrie, regolamento condominiale, verbali delle ultime assemblee generali. Fissare un budget lavori realistico, mantenendo un margine per gli imprevisti. E prendere appuntamento con un architetto per una prima visita.",
            `**Avete un progetto di ristrutturazione a Parigi?** [Prenotate un appuntamento](${CAL}) per un sopralluogo gratuito, oppure [contattateci](/it/contact) per presentarci il vostro progetto. Il nostro [affiancamento di architetto d'interni a Parigi](/it/services) copre ogni fase descritta qui, dalla fattibilità al collaudo del cantiere, e in un articolo spieghiamo come si calcolano gli [onorari di un architetto d'interni](/it/journal/honoraires-architecte-interieur-paris).`,
          ],
        },
        {
          heading: "Domande frequenti",
          paragraphs: [
            "**Serve un architetto per ristrutturare un appartamento?** La legge non impone un architetto per la maggior parte dei lavori interni di un appartamento. Ma non appena il progetto modifica gli spazi, tocca la struttura, richiede l'autorizzazione del condominio o coinvolge più mestieri, il suo ruolo è prezioso: progetta, prepara il dossier tecnico, consulta le imprese e segue il cantiere. Il nostro articolo su [come scegliere l'architetto d'interni a Parigi](/it/journal/choisir-architecte-interieur-paris) ne illustra i criteri.",
            "**Quanto tempo passa prima dell'inizio del cantiere?** Tra la prima visita e il primo giorno di cantiere bisogna calcolare diversi mesi per una ristrutturazione completa: progettazione, eventuali autorizzazioni, consultazione delle imprese e pianificazione dei loro interventi.",
            "**Si può abitare l'appartamento durante i lavori?** Per una ristrutturazione completa è fortemente sconsigliato: polvere, rumore, interruzioni di acqua ed elettricità, via vai delle imprese. Per lavori limitati a una o due stanze è possibile con una buona organizzazione.",
            "**Quando bisogna parlare di budget?** Fin dall'inizio. Una somma realistica condiziona le scelte progettuali, e confrontarla con una prima stima permette di adeguare il progetto prima di disegnare troppo lontano. I nostri articoli sul [budget di una ristrutturazione a Parigi](/it/journal/cout-renovation-appartement-paris-budget-complet) e sulla [parte invisibile del budget lavori](/it/journal/budget-travaux-renovation-paris-part-invisible) vi aiutano ad anticipare.",
          ],
        },
      ],
      keywords: [
        "Fasi ristrutturazione appartamento Parigi",
        "Da dove iniziare ristrutturazione appartamento",
        "Ristrutturazione appartamento Parigi 2027",
        "Tempi di una ristrutturazione",
        "Svolgimento di un progetto di ristrutturazione",
        "Architetto d'interni Parigi",
      ],
    },
  },
};
