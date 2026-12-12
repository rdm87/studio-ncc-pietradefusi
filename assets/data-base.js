/* Dati di base: materie, piano, info, e materia "Regolamento comunale + bando". */
window.DB = { materie: [], schede: {}, quiz: [], orale: [], piano: [], info: '', fonti: [] };

DB.materie = [
  { id: 'reg', short: 'Regolamento', nome: 'Regolamento comunale NCC e bando', color: '#1f4e79',
    descr: 'Il Regolamento di Pietradefusi (44 articoli) e le regole del concorso 2026.',
    bando: 'Materia 2 dell\'art. 6 del bando: "conoscenza del vigente Regolamento Comunale per la disciplina del servizio N.C.C." (approvato con Delibera di Consiglio Comunale n. 23 dell\'11/05/2026).' },
  { id: 'norm', short: 'Norme NCC', nome: 'Normativa NCC: legge 21/1992 e L.R. Campania 10/2024', color: '#6a3d9a',
    descr: 'Legge quadro nazionale, foglio di servizio, ruolo conducenti, CAP, legge regionale.',
    bando: 'Rientra nella materia 1 ("disposizioni legislative, regolamentari e amministrative") ed è la base su cui poggia il Regolamento comunale: la Commissione può chiederla per collegamento.' },
  { id: 'cds', short: 'Codice strada', nome: 'Codice della strada, sicurezza e incidenti', color: '#b35900',
    descr: 'Circolazione, sicurezza, prevenzione incidenti, cosa fare in caso di incidente.',
    bando: 'Materia 1 dell\'art. 6 del bando: "disposizioni legislative, regolamentari e amministrative applicabili alla circolazione, alla sicurezza della circolazione, alla prevenzione degli incidenti, nonché alle misure da adottare in caso di incidente".' },
  { id: 'terr', short: 'Territorio', nome: 'Territorio, turismo e trasporti', color: '#1e7a46',
    descr: 'Toponomastica di Pietradefusi e comprensorio, luoghi turistici, strutture, autobus e treni.',
    bando: 'Materia 3 dell\'art. 6 del bando: toponomastica e località di interesse turistico del Comune e del comprensorio, principali strutture ricettive e di interesse turistico, linee di trasporto urbane ed extraurbane su gomma e rotaia.' },
  { id: 'eng', short: 'Inglese', nome: 'Lingua inglese', color: '#a3214f',
    descr: 'Inglese pratico per il servizio NCC: accoglienza, prenotazioni, percorsi, tariffe, emergenze.',
    bando: 'Materia 4 dell\'art. 6 del bando: "conoscenza della lingua inglese". Livello di partenza: B2 – l\'obiettivo è il lessico di servizio e la scioltezza.' }
];

/* ---------------- PIANO ---------------- */
DB.piano = [
  { data: '2026-12-06', titolo: 'Avvio (sera)', nota: 'Oggi solo orientamento: 1–2 ore.',
    blocchi: [
      { t: '30 min', txt: 'Leggi la pagina <a href="#info">Info prova</a> e la scheda del bando (sezione 7 del Regolamento).', link: '#studio/reg' },
      { t: '40 min', txt: 'Quiz diagnostico: 40 domande, tutte le materie, senza studiare prima. Serve a capire i punti deboli.', link: '#quiz' },
      { t: '20 min', txt: 'Inglese: leggi la sezione "Presentarsi alla Commissione" e prepara a voce la tua presentazione.', link: '#studio/eng' }
    ] },
  { data: '2026-12-07', titolo: 'Regolamento comunale (1/2)',
    blocchi: [
      { t: '09:00–11:00', txt: 'Regolamento: struttura, Titolo I (artt. 1–6) e Titolo II (artt. 7–18). Leggi due volte, poi riassumi a voce ogni articolo.', link: '#studio/reg' },
      { t: '11:15–13:00', txt: 'Il bando 2026 e le differenze bando/Regolamento (sezioni 7–8). Fai la tabella dei numeri a memoria.', link: '#studio/reg' },
      { t: '14:30–16:00', txt: 'Quiz Regolamento (tutte le domande) + domande orali Regolamento a voce alta.', link: '#quiz/reg' },
      { t: '16:15–17:30', txt: 'Inglese: accoglienza del cliente e presentazione (scheda + quiz inglese).', link: '#studio/eng' },
      { t: '17:30–18:30', txt: 'Ripasso serale: rileggi i "punti chiave" evidenziati in giallo del Regolamento.', link: '#studio/reg' }
    ] },
  { data: '2026-12-08', titolo: 'Regolamento comunale (2/2)', nota: 'Festivo (Immacolata): stesso ritmo, ma chiudi presto la sera.',
    blocchi: [
      { t: '09:00–11:00', txt: 'Regolamento: Titolo III (artt. 19–29) – veicolo, conducente, utenti, disabili, bagagli, tariffe.', link: '#studio/reg' },
      { t: '11:15–13:00', txt: 'Regolamento: Titoli IV–VI (artt. 30–44) – sospensione, revoca, decadenza, sanzioni, norme finali.', link: '#studio/reg' },
      { t: '14:30–16:00', txt: 'Quiz Regolamento in modalità "Solo errori" fino a 0 errori. Poi 6 domande orali cronometrate (2 min).', link: '#quiz/reg' },
      { t: '16:15–17:30', txt: 'Inglese: prenotazioni al telefono e via email (scheda + quiz).', link: '#studio/eng' },
      { t: '17:30–18:00', txt: 'Esponi a voce, senza appunti, tutto il Regolamento per titoli (10 minuti). Registrati col telefono e riascoltati.' }
    ] },
  { data: '2026-12-09', titolo: 'Normativa nazionale NCC',
    blocchi: [
      { t: '09:00–11:00', txt: 'Legge 21/1992: definizioni, NCC, rimessa, competenze, ruolo conducenti.', link: '#studio/norm' },
      { t: '11:15–13:00', txt: 'Legge 21/1992: obblighi del titolare NCC (art. 11), foglio di servizio elettronico, sanzioni, art. 85 Codice della strada.', link: '#studio/norm' },
      { t: '14:30–16:00', txt: 'Quiz Normativa + domande orali Normativa.', link: '#quiz/norm' },
      { t: '16:15–17:30', txt: 'Inglese: dare indicazioni stradali e descrivere un percorso.', link: '#studio/eng' },
      { t: '17:30–18:30', txt: 'Ripasso misto: quiz da 20 su Regolamento + Normativa.', link: '#quiz' }
    ] },
  { data: '2026-12-10', titolo: 'Legge regionale + CAP e ruolo',
    blocchi: [
      { t: '09:00–11:00', txt: 'L.R. Campania 10/2024 e linee guida regionali.', link: '#studio/norm' },
      { t: '11:15–12:30', txt: 'CAP KB, Ruolo dei conducenti, requisiti morali: collega tutto con il bando.', link: '#studio/norm' },
      { t: '12:30–13:00', txt: 'Quiz Normativa in modalità "Solo errori".', link: '#quiz/norm' },
      { t: '14:30–16:30', txt: 'Codice della strada (anticipo): principi generali, velocità, distanza di sicurezza, precedenze.', link: '#studio/cds' },
      { t: '16:45–18:00', txt: 'Inglese: tariffe, pagamenti, ricevute, bagagli.', link: '#studio/eng' }
    ] },
  { data: '2026-12-11', titolo: 'Codice della strada (1/2): circolazione',
    blocchi: [
      { t: '09:00–11:00', txt: 'Norme di comportamento: sorpasso, cambio corsia, luci, segnaletica e gerarchia dei segnali.', link: '#studio/cds' },
      { t: '11:15–13:00', txt: 'Cinture, seggiolini, telefono alla guida, alcol e droghe, patente a punti.', link: '#studio/cds' },
      { t: '14:30–16:00', txt: 'Quiz Codice della strada (tutte le domande) + domande orali.', link: '#quiz/cds' },
      { t: '16:15–17:30', txt: 'Inglese: sicurezza a bordo e regole per i passeggeri.', link: '#studio/eng' },
      { t: '17:30–18:30', txt: 'Ripasso Regolamento: quiz da 20 (per non dimenticare).', link: '#quiz/reg' }
    ] },
  { data: '2026-12-12', titolo: 'Codice della strada (2/2): sicurezza e incidenti',
    blocchi: [
      { t: '09:00–11:00', txt: 'Prevenzione incidenti: distanza di arresto, stanchezza, meteo, pneumatici, autostrada, utenti vulnerabili.', link: '#studio/cds' },
      { t: '11:15–13:00', txt: 'Cosa fare in caso di incidente: obblighi (art. 189), segnalazione, 112, primo soccorso, constatazione amichevole.', link: '#studio/cds' },
      { t: '14:30–16:00', txt: 'Novità della riforma del Codice (L. 177/2024) + documenti di bordo e revisione del veicolo NCC.', link: '#studio/cds' },
      { t: '16:15–17:30', txt: 'Quiz Codice "Solo errori" + 6 domande orali cronometrate.', link: '#orale/cds' },
      { t: '17:30–18:30', txt: 'Inglese: emergenze, incidente, chiamare i soccorsi.', link: '#studio/eng' }
    ] },
  { data: '2026-12-13', titolo: 'Territorio (1/2): Pietradefusi', nota: 'Domenica: ideale fare un giro in auto per frazioni, piazze e luoghi della scheda.',
    blocchi: [
      { t: '09:00–11:00', txt: 'Pietradefusi: frazioni, località, piazze, monumenti, storia, eventi.', link: '#studio/terr' },
      { t: '11:00–13:00', txt: 'Sopralluogo in auto: municipio, frazioni, chiese, punti di interesse. Segna nomi di vie e piazze.' },
      { t: '14:30–16:00', txt: 'Strutture pubbliche e servizi (ospedali, farmacie, forze dell\'ordine) + strutture ricettive.', link: '#studio/terr' },
      { t: '16:15–17:30', txt: 'Quiz Territorio + domande orali territorio.', link: '#quiz/terr' },
      { t: '17:30–18:30', txt: 'Inglese: presentare in inglese Pietradefusi e il torrone di Dentecane a un turista.', link: '#studio/eng' },
      { t: '18:30–19:30', txt: 'Codice della strada, schede nuove (1/2): strada e ZTL, posizione e passaggi a livello, <strong>fermata e sosta</strong>, semaforo e agenti.', link: '#studio/cds' }
    ] },
  { data: '2026-12-14', titolo: 'Territorio (2/2): comprensorio e trasporti',
    blocchi: [
      { t: '09:00–11:00', txt: 'Comprensorio: Avellino, Benevento, Montevergine, Pietrelcina, Taurasi, Aeclanum, ecc. Distanze e percorsi.', link: '#studio/terr' },
      { t: '11:15–13:00', txt: 'Viabilità (A16, SS 7, svincoli) e trasporti: autobus AIR Campania, stazioni ferroviarie, aeroporti, alta velocità.', link: '#studio/terr' },
      { t: '14:30–16:00', txt: 'Quiz Territorio "Solo errori" + domande orali territorio a voce.', link: '#orale/terr' },
      { t: '16:15–17:30', txt: 'Inglese: proporre itinerari turistici in inglese (Benevento, Montevergine, Napoli).', link: '#studio/eng' },
      { t: '17:30–18:30', txt: 'Quiz misto da 40 su tutte le materie.', link: '#quiz' },
      { t: '18:30–19:30', txt: 'Codice della strada, schede nuove (2/2): omicidio stradale e assicurazione, <strong>controlli, multe e ricorsi</strong>, sospensione e revoca. Poi quiz in modalità "Mai viste".', link: '#quiz/cds' }
    ] },
  { data: '2026-12-15', titolo: 'Ripasso generale + simulazione',
    blocchi: [
      { t: '09:00–10:30', txt: 'Simulazione completa n. 1 (quiz a tempo + 4 domande orali).', link: '#simulazione' },
      { t: '10:45–13:00', txt: 'Ripasso dei punti deboli emersi dalla simulazione (schede + "Solo errori").', link: '#quiz' },
      { t: '14:30–16:00', txt: 'Domande orali "Da ripassare" di tutte le materie, a voce alta.', link: '#orale' },
      { t: '16:15–17:00', txt: 'Simulazione completa n. 2. Meglio se qualcuno ti fa le domande orali come una Commissione.', link: '#simulazione' },
      { t: '17:00–18:00', txt: 'Inglese: conversazione libera di 10 minuti (presentazione + percorso + emergenza).', link: '#studio/eng' }
    ] },
  { data: '2026-12-16', titolo: 'Ripasso leggero e logistica', nota: 'Niente argomenti nuovi. Obiettivo: arrivare riposati.',
    blocchi: [
      { t: '09:00–11:00', txt: 'Rileggi solo i box gialli "punti chiave" di tutte le schede.', link: '#studio' },
      { t: '11:15–12:30', txt: 'Simulazione n. 3 e ripasso degli errori.', link: '#simulazione' },
      { t: '15:00–16:00', txt: 'Ripeti a voce: presentazione in inglese, Regolamento per titoli, cosa fare in caso di incidente.', link: '#orale' },
      { t: '16:00–16:30', txt: 'Prepara: documento d\'identità valido, patente, CAP, copia della domanda e della ricevuta. Controlla il percorso per il Comune.', link: '#info' },
      { t: 'Sera', txt: 'Cena leggera, sveglia puntata, a letto presto.' }
    ] },
  { data: '2026-12-17', titolo: 'PROVA ORALE – ore 9:00, sede del Comune di Pietradefusi',
    nota: 'Arriva almeno 30 minuti prima. Se il tuo turno è in un giorno successivo, continua con simulazioni e ripasso dei box gialli.',
    blocchi: [
      { t: 'Mattina', txt: 'Colazione, 10 minuti di ripasso dei box gialli, poi basta studiare.' },
      { t: 'In aula', txt: 'Ascolta tutta la domanda, prenditi 2 secondi, rispondi con ordine: definizione → regola → esempio pratico.' }
    ] }
];

/* ---------------- REGOLAMENTO COMUNALE + BANDO ---------------- */
DB.schede.reg = [
  { titolo: 'Inquadramento del Regolamento', html:
    '<p>Il <strong>Regolamento comunale per il servizio di noleggio con conducente (N.C.C.) mediante autovettura</strong> del Comune di Pietradefusi è stato approvato con <strong>Delibera di Consiglio Comunale n. 23 dell\'11/05/2026</strong>. Ha <strong>44 articoli</strong> divisi in <strong>6 Titoli</strong>.</p>' +
    '<table><tr><th>Titolo</th><th>Argomento</th><th>Articoli</th></tr>' +
    '<tr><td>I</td><td>Disposizioni generali</td><td>1–6</td></tr>' +
    '<tr><td>II</td><td>Modalità, requisiti e condizioni per il rilascio dell\'autorizzazione</td><td>7–18</td></tr>' +
    '<tr><td>III</td><td>Modalità di svolgimento del servizio</td><td>19–29</td></tr>' +
    '<tr><td>IV</td><td>Sospensione, revoca, decadenza e cessazione</td><td>30–33</td></tr>' +
    '<tr><td>V</td><td>Vigilanza e sanzioni</td><td>34–39</td></tr>' +
    '<tr><td>VI</td><td>Norme finali</td><td>40–44</td></tr></table>' +
    '<div class="key"><strong>Punto chiave:</strong> per orientarti all\'orale ricorda la sequenza logica dei Titoli: <em>cos\'è il servizio → come si ottiene l\'autorizzazione → come si svolge → come si perde → chi controlla e sanziona → norme finali</em>.</div>' +
    '<p class="src">Fonte: Regolamento comunale NCC, allegato alla Delibera C.C. n. 23/2026 (Albo Pretorio del Comune di Pietradefusi).</p>' },

  { titolo: 'Titolo I – Disposizioni generali (artt. 1–6)', html:
    '<h3>Art. 1 – Definizione del servizio</h3><ul>' +
    '<li>L\'NCC è esercitato <strong>in forma professionale</strong> per il trasporto di persone mediante autovettura, ai sensi della <strong>L. 15 gennaio 1992, n. 21</strong>.</li>' +
    '<li>È un <strong>autoservizio pubblico non di linea</strong>, <strong>complementare e integrativo</strong> rispetto ai servizi pubblici di linea.</li>' +
    '<li>È svolto <strong>a richiesta dell\'utenza</strong>, con prestazione <strong>non continuativa né periodica</strong>, su itinerari e con modalità stabiliti di volta in volta dal committente.</li>' +
    '<li>Autovettura = veicolo per trasporto di persone con <strong>al massimo 9 posti, compreso il conducente</strong>.</li>' +
    '<li>Il servizio può essere svolto <strong>senza limiti territoriali</strong>, in Italia e all\'estero, nei limiti della normativa.</li></ul>' +
    '<h3>Art. 2 – Fonti normative</h3><ol type="a"><li>L. 21/1992;</li><li>D.L. 14 dicembre 2018, n. 135, convertito dalla L. 11 febbraio 2019, n. 12;</li><li>normativa regionale della Campania sugli autoservizi pubblici non di linea;</li><li>Codice della strada (D.Lgs. 285/1992) e regolamento di esecuzione;</li><li>Testo unico enti locali (D.Lgs. 267/2000);</li><li>privacy: Reg. UE 2016/679 e D.Lgs. 196/2003;</li><li>il Regolamento stesso.</li></ol>' +
    '<h3>Art. 3 – Criteri generali (principi)</h3><ol type="a">' +
    '<li>obbligo di <strong>disponibilità di una rimessa</strong> nel territorio comunale (o nelle forme consentite dalla legge);</li>' +
    '<li>obbligo di <strong>prenotazione presso la rimessa o con strumenti telematici</strong>;</li>' +
    '<li><strong>divieto di stazionamento su suolo pubblico</strong> nei casi previsti dalla legge;</li>' +
    '<li>rispetto della disciplina nazionale su <strong>acquisizione delle corse e registrazione dei servizi</strong>;</li>' +
    '<li>esercizio nel rispetto di <strong>sicurezza, trasparenza e concorrenza</strong>.</li></ol>' +
    '<div class="key"><strong>Punto chiave:</strong> è <strong>vietato il cumulo</strong> della licenza taxi con l\'autorizzazione NCC in capo alla stessa persona (art. 3, ultimo comma).</div>' +
    '<h3>Art. 4 – Competenza e vigilanza</h3><ul><li>Competenza amministrativa: <strong>Responsabile del Settore competente</strong>.</li><li>Vigilanza: <strong>Polizia Locale</strong> e altri organi competenti per legge.</li><li>Gli organi di vigilanza possono <strong>accedere alle autorimesse</strong> e ai luoghi dove si trovano i veicoli autorizzati per i controlli.</li></ul>' +
    '<h3>Art. 5 – Numero delle autorizzazioni</h3><p>Lo stabilisce la <strong>Giunta Comunale</strong> tenendo conto di: a) popolazione residente; b) offerta di trasporto pubblico esistente; c) esigenze sociali, scolastiche e turistiche; d) esigenze di mobilità del comprensorio.</p>' +
    '<p class="note small">Per il 2026 la Giunta (Delibera G.C. n. 53 del 15/09/2026) ha previsto <strong>10 autorizzazioni nel 2026, 5 nel 2027 ed eventuali altre 5 nel 2028</strong>, sulla base della relazione della Commissione Consultiva dell\'11/09/2026.</p>' +
    '<h3>Art. 6 – Commissione Consultiva Comunale</h3><ul><li>Istituita per gli autoservizi pubblici non di linea; nominata dal <strong>Sindaco o dal Responsabile competente</strong>.</li>' +
    '<li>Composizione: a) Responsabile del Settore (o delegato) come <strong>Presidente</strong>; b) esperti in materia amministrativa o di mobilità; c) rappresentanti delle <strong>organizzazioni di categoria</strong> più rappresentative; d) rappresentanti delle <strong>associazioni dei consumatori</strong>.</li>' +
    '<li>Partecipazione <strong>gratuita</strong>.</li><li>Esprime <strong>pareri obbligatori e non vincolanti entro 30 giorni</strong> dalla richiesta.</li></ul>' +
    '<div class="note small">Non confondere: la <strong>Commissione Consultiva</strong> (art. 6 del Regolamento) dà pareri sul servizio; la <strong>Commissione di Concorso</strong> (art. 9 del bando, 3 membri) valuta i candidati e fa la prova orale.</div>' },

  { titolo: 'Titolo II – Rilascio dell\'autorizzazione (artt. 7–18)', html:
    '<h3>Art. 7 – Modalità di rilascio</h3><p>Le autorizzazioni si rilasciano <strong>mediante pubblico concorso</strong>. Il bando è approvato dal <strong>Responsabile del Settore</strong> e pubblicato all\'<strong>Albo Pretorio online e sul sito</strong> del Comune.</p>' +
    '<h3>Art. 8 – Requisiti soggettivi</h3><ol type="a"><li>cittadinanza italiana o UE, oppure titolo di soggiorno valido nei casi di legge;</li><li><strong>maggiore età</strong>;</li><li><strong>idoneità psicofisica</strong>;</li><li><strong>disponibilità di idonea rimessa</strong>;</li><li>assenza di cause ostative;</li><li>altri requisiti della normativa di settore.</li></ol>' +
    '<h3>Art. 9 – Figure giuridiche</h3><p>L\'attività si può esercitare nelle forme giuridiche consentite dalla legge (vedi art. 7 L. 21/1992: impresa individuale, cooperative, consorzi, ecc.).</p>' +
    '<h3>Art. 10 – Requisiti professionali</h3><ol type="a"><li><strong>iscrizione al Ruolo dei conducenti</strong> presso la Camera di Commercio;</li><li>disponibilità del <strong>veicolo</strong>;</li><li>disponibilità della <strong>rimessa</strong>;</li><li><strong>patente</strong> ed eventuali titoli professionali (CAP);</li><li><strong>requisiti morali</strong>.</li></ol>' +
    '<h3>Art. 11 – Impedimenti soggettivi</h3><p>Non può ottenere né mantenere l\'autorizzazione chi: a) è sottoposto a <strong>misure di prevenzione antimafia</strong>; b) ha <strong>condanne incompatibili</strong> con l\'attività; c) ha perso i requisiti morali o professionali; d) si trova in altre condizioni ostative di legge.</p>' +
    '<h3>Art. 12 – Titoli di preferenza (in caso di parità)</h3><ol type="a"><li>esperienza documentata nel settore NCC;</li><li>veicolo <strong>ecologico o a basse emissioni</strong>;</li><li>veicolo <strong>attrezzato per persone con disabilità</strong>;</li><li>maggiore <strong>anzianità di iscrizione al ruolo</strong> conducenti.</li></ol><p>In ulteriore parità: <strong>sorteggio pubblico</strong>.</p>' +
    '<h3>Art. 13 – Contenuto del bando</h3><p>a) numero autorizzazioni; b) requisiti; c) modalità di domanda; d) criteri di valutazione; e) eventuali prove selettive; f) termine di conclusione del procedimento.</p>' +
    '<h3>Art. 14 – Domande</h3><p>Via <strong>PEC</strong> o nelle altre modalità del bando; dichiarazioni sostitutive ai sensi del <strong>D.P.R. 445/2000</strong>.</p>' +
    '<h3>Art. 15 – Graduatoria e rilascio</h3><p>La <strong>Commissione</strong> valuta e forma la graduatoria; il <strong>Responsabile del Settore</strong> la approva e rilascia le autorizzazioni; l\'assegnatario produce i documenti entro il termine del bando.</p>' +
    '<h3>Art. 16 – Inizio del servizio</h3><div class="key">Il titolare deve iniziare il servizio <strong>entro 120 giorni</strong> dal rilascio; per comprovati motivi, <strong>proroga massima di 60 giorni</strong>. (Attenzione: il bando 2026 fissa invece <strong>50 giorni</strong> – vedi sezione 8.)</div>' +
    '<h3>Art. 17 – Validità</h3><p>Autorizzazione <strong>a tempo indeterminato</strong>; il titolare deve <strong>comunicare ogni anno</strong> la permanenza dei requisiti.</p>' +
    '<h3>Art. 18 – Trasferibilità</h3><p>Regolata dall\'<strong>art. 9 della L. 21/1992</strong>; subordinata alla verifica dei requisiti di chi subentra (cessionario).</p>' },

  { titolo: 'Titolo III – Svolgimento del servizio (artt. 19–29)', html:
    '<h3>Art. 19 – Caratteristiche del veicolo</h3><ul><li>Conforme alle norme su <strong>sicurezza e ambiente</strong>; favoriti i mezzi <strong>a basse emissioni</strong>.</li><li>Deve esporre il <strong>contrassegno NCC</strong> e il <strong>numero dell\'autorizzazione</strong>.</li></ul>' +
    '<h3>Art. 20 – Documenti a bordo</h3><div class="key">A bordo devono esserci: a) <strong>documenti di circolazione</strong>; b) <strong>autorizzazione NCC</strong>; c) <strong>tariffario</strong>; d) eventuale documentazione sul <strong>rapporto di lavoro del conducente</strong>. Possono essere tenuti anche <strong>in formato digitale</strong>.</div>' +
    '<p class="small muted">Per legge nazionale va aggiunto il <strong>foglio di servizio</strong> (vedi materia Normativa).</p>' +
    '<h3>Art. 21 – Manutenzione</h3><p>Veicolo in perfetto stato di <strong>efficienza, sicurezza e decoro</strong>; soggetto alle <strong>revisioni di legge</strong>.</p>' +
    '<h3>Art. 22 – Sostituzione del veicolo</h3><p>Richiede <strong>preventiva comunicazione al Comune</strong>.</p>' +
    '<h3>Art. 23 – Sostituzione alla guida</h3><p>Il titolare può avvalersi di <strong>collaboratori, dipendenti o sostituti</strong> in possesso dei requisiti di legge.</p>' +
    '<h3>Art. 24 – Comportamento del conducente</h3><p><strong>Deve:</strong> a) comportamento corretto e professionale; b) garantire sicurezza e comfort; c) assistere i passeggeri; d) rilasciare <strong>documentazione fiscale</strong>; e) esibire i documenti agli organi di vigilanza.</p>' +
    '<p><strong>È vietato:</strong> a) acquisire utenza in violazione delle norme; b) chiedere <strong>compensi ulteriori non pattuiti</strong>; c) <strong>interrompere il servizio senza giustificato motivo</strong>.</p>' +
    '<h3>Art. 25 – Comportamento degli utenti</h3><p>Rispettare veicolo, conducente e norme di sicurezza.</p>' +
    '<h3>Art. 26 – Persone con disabilità</h3><p>Principi di <strong>accessibilità e non discriminazione</strong>; il trasporto degli <strong>ausili per la mobilità è gratuito</strong>.</p>' +
    '<h3>Art. 27 – Bagagli e animali</h3><p>Trasporto bagagli <strong>obbligatorio nei limiti di capienza</strong>; trasporto dei <strong>cani guida obbligatorio e gratuito</strong>.</p>' +
    '<h3>Art. 28 – Interruzione del trasporto</h3><p>Per <strong>avaria o forza maggiore</strong> l\'utente paga <strong>solo la tratta effettuata</strong>.</p>' +
    '<h3>Art. 29 – Tariffe</h3><div class="key">Le tariffe sono <strong>liberamente determinate dall\'operatore</strong> nel rispetto della normativa; il <strong>tariffario deve essere conoscibile</strong> dall\'utenza. (Differenza col taxi: il taxi ha tariffe fissate dal Comune e il tassametro.)</div>' },

  { titolo: 'Titolo IV – Sospensione, revoca, decadenza, cessazione (artt. 30–33)', html:
    '<table><tr><th>Istituto</th><th>Quando</th></tr>' +
    '<tr><td><strong>Sospensione</strong> (art. 30)<br><span class="small muted">temporanea, previa contestazione degli addebiti</span></td><td>a) violazione del Regolamento; b) uso improprio del veicolo; c) violazioni gravi del Codice della strada; d) mancato rispetto degli obblighi verso l\'utenza.</td></tr>' +
    '<tr><td><strong>Revoca</strong> (art. 31)<br><span class="small muted">il Comune ritira l\'autorizzazione</span></td><td>a) perdita dei requisiti; b) esercizio abusivo dell\'attività; c) reiterate violazioni gravi; d) <strong>venir meno della rimessa</strong>.</td></tr>' +
    '<tr><td><strong>Decadenza</strong> (art. 32)<br><span class="small muted">perdita per inattività o fatti del titolare</span></td><td>a) mancato avvio del servizio; b) cessazione definitiva dell\'attività; c) mancato esercizio oltre i termini consentiti; d) altri casi di legge.</td></tr>' +
    '<tr><td><strong>Cessazione</strong> (art. 33)</td><td>Chi cessa l\'attività deve <strong>restituire l\'autorizzazione e il contrassegno NCC</strong>.</td></tr></table>' +
    '<div class="key"><strong>Come ricordarle:</strong> <em>sospensione</em> = stop temporaneo come sanzione; <em>revoca</em> = ritiro per colpa grave o perdita di requisiti (anche la rimessa!); <em>decadenza</em> = la perdi perché non la usi o smetti.</div>' +
    '<div class="note small">Collegamento col bando: chi sceglie la <strong>rimessa comunale</strong> e poi vi rinuncia <strong>decade automaticamente</strong> dalla graduatoria o dall\'autorizzazione (art. 4 lett. c del bando).</div>' },

  { titolo: 'Titoli V e VI – Vigilanza, sanzioni, norme finali (artt. 34–44)', html:
    '<ul><li><strong>Art. 34</strong> – Il titolare <strong>collabora con gli organi di pubblica sicurezza</strong> nei limiti di legge.</li>' +
    '<li><strong>Art. 35</strong> – Vigilanza: <strong>Polizia Locale</strong> e altri organi competenti.</li>' +
    '<li><strong>Art. 36</strong> – <strong>Diffida</strong>: per le violazioni lievi il Responsabile del Settore può diffidare.</li>' +
    '<li><strong>Art. 37</strong> – Sanzioni ai sensi dell\'<strong>art. 7-bis del D.Lgs. 267/2000</strong> (TUEL), graduate per <strong>gravità e reiterazione</strong>. <span class="small muted">(L\'art. 7-bis TUEL prevede per le violazioni dei regolamenti comunali una sanzione pecuniaria da 25 a 500 euro.)</span></li>' +
    '<li><strong>Art. 38</strong> – Procedimento sanzionatorio: <strong>L. 689/1981</strong> (sanzioni amministrative) e <strong>L. 241/1990</strong> (procedimento amministrativo).</li>' +
    '<li><strong>Art. 39</strong> – Le sanzioni le irroga il <strong>Responsabile del Settore</strong>.</li>' +
    '<li><strong>Art. 40</strong> – Entrata in vigore dopo il termine di pubblicazione di legge.</li>' +
    '<li><strong>Art. 41</strong> – Copia del regolamento disponibile ai titolari anche sul sito.</li>' +
    '<li><strong>Art. 42</strong> – Controversie: giudice competente per legge.</li>' +
    '<li><strong>Art. 43</strong> – Privacy: Reg. UE 2016/679.</li>' +
    '<li><strong>Art. 44</strong> – Rinvio alle norme statali e regionali; <strong>adeguamento automatico</strong> alle norme sopravvenute.</li></ul>' +
    '<div class="key"><strong>Catena delle sanzioni:</strong> violazione lieve → <em>diffida</em> (art. 36); violazione → <em>sanzione pecuniaria</em> (art. 37, TUEL 7-bis) irrogata dal Responsabile del Settore (art. 39) con procedura L. 689/1981; violazioni gravi → <em>sospensione</em> (art. 30); reiterate/gravissime → <em>revoca</em> (art. 31).</div>' },

  { titolo: 'Il bando di concorso 2026 in sintesi', html:
    '<table><tr><th>Voce</th><th>Contenuto</th></tr>' +
    '<tr><td>Atti</td><td>Delibera G.C. n. 53 del 15/09/2026 (numero autorizzazioni); Determinazione n. 224 del 15/09/2026 (approvazione bando)</td></tr>' +
    '<tr><td>Oggetto</td><td><strong>10 autorizzazioni NCC</strong> da rimessa con autovettura fino a 9 posti (quota 2026). Poi 5 nel 2027 ed eventuali 5 nel 2028, anche per scorrimento della graduatoria</td></tr>' +
    '<tr><td>Chi</td><td>Persone fisiche, in forma singola o associata; <strong>massimo 2 autorizzazioni</strong> per candidato</td></tr>' +
    '<tr><td>Requisiti chiave</td><td>Ruolo conducenti (art. 6 L. 21/1992), patente B, <strong>CAP</strong> (art. 116 c. 8 CdS), veicolo (o impegno ad averlo entro 40 gg dal rilascio), rimessa a Pietradefusi, idoneità morale, <strong>RC con massimali almeno doppi</strong> rispetto ai minimi di legge, nessuna licenza taxi, nessun trasferimento NCC negli ultimi 5 anni, ecc.</td></tr>' +
    '<tr><td>Rimessa</td><td>3 opzioni: propria, in locazione registrata, oppure <strong>rimessa comunale a 80 €/mese</strong> (scelta vincolante e irrevocabile, vale 5 punti)</td></tr>' +
    '<tr><td>Titoli (max 12)</td><td>Studio (max 3): media 1, superiore 2, laurea 3. Altri (max 9): residenza a Pietradefusi 2, lingue certificate 2, rimessa comunale 5</td></tr>' +
    '<tr><td>Prova orale (max 18)</td><td>4 materie: circolazione/sicurezza/incidenti; Regolamento comunale; territorio e trasporti; inglese</td></tr>' +
    '<tr><td>Totale</td><td>Max 30 punti. <strong>A parità, precede il più giovane</strong></td></tr>' +
    '<tr><td>Commissione</td><td>3 membri, presieduta di norma dal Responsabile dell\'Area Tecnica (RUP)</td></tr>' +
    '<tr><td>Graduatoria</td><td>Approvata con determinazione, pubblicata 15 giorni all\'Albo; <strong>valida 3 anni</strong></td></tr>' +
    '<tr><td>Dopo la graduatoria</td><td>Esito ai vincitori entro <strong>10 gg</strong>; <strong>30 gg</strong> per i documenti; rilascio entro <strong>30 gg</strong>; entro <strong>40 gg</strong> dal rilascio: carta di circolazione, proprietà/leasing, assicurazione; <strong>inizio servizio entro 50 gg</strong></td></tr></table>' +
    '<div class="note small">Graduatoria provvisoria per titoli rettificata con Determina n. 311 del 30/11/2026: <strong>155 candidati</strong>. Prova orale confermata <strong>17/12/2026 dalle ore 9:00</strong> presso la sede del Comune, con prosecuzione nei giorni successivi secondo l\'ordine della graduatoria.</div>' },

  { titolo: 'Attenzione: dove bando e Regolamento dicono cose diverse', html:
    '<p>Se la Commissione chiede uno di questi punti, la risposta migliore è citare <strong>entrambe</strong> le regole e precisare che per questo concorso vale quanto stabilito dal <strong>bando</strong>, che è la disciplina specifica della procedura.</p>' +
    '<table><tr><th>Tema</th><th>Regolamento</th><th>Bando 2026</th></tr>' +
    '<tr><td>Inizio del servizio</td><td>Entro <strong>120 giorni</strong> dal rilascio, proroga max <strong>60 giorni</strong> (art. 16)</td><td>Entro <strong>50 giorni</strong> dal rilascio, salvo forza maggiore documentata (art. 11)</td></tr>' +
    '<tr><td>Parità di punteggio</td><td>Titoli preferenziali (esperienza NCC, veicolo ecologico, veicolo per disabili, anzianità di ruolo), poi <strong>sorteggio</strong> (art. 12)</td><td>Precede il candidato <strong>più giovane</strong> (art. 7)</td></tr>' +
    '<tr><td>Commissione</td><td>Commissione <strong>Consultiva</strong> (pareri, art. 6)</td><td>Commissione <strong>di Concorso</strong> di 3 membri (art. 9)</td></tr></table>' },

  { titolo: 'Numeri da ricordare', html:
    '<table><tr><th>Numero</th><th>Cosa indica</th></tr>' +
    '<tr><td>44 / 6</td><td>Articoli / Titoli del Regolamento</td></tr>' +
    '<tr><td>23 – 11/05/2026</td><td>Delibera di Consiglio Comunale di approvazione del Regolamento</td></tr>' +
    '<tr><td>9 posti</td><td>Massimo per l\'autovettura NCC, conducente compreso</td></tr>' +
    '<tr><td>30 giorni</td><td>Termine per i pareri della Commissione Consultiva</td></tr>' +
    '<tr><td>120 + 60 giorni</td><td>Inizio servizio e proroga massima (Regolamento)</td></tr>' +
    '<tr><td>50 giorni</td><td>Inizio servizio secondo il bando</td></tr>' +
    '<tr><td>ogni anno</td><td>Comunicazione della permanenza dei requisiti</td></tr>' +
    '<tr><td>25–500 €</td><td>Sanzione per violazione dei regolamenti comunali (art. 7-bis TUEL)</td></tr>' +
    '<tr><td>10 + 5 + 5</td><td>Autorizzazioni 2026, 2027, eventuali 2028</td></tr>' +
    '<tr><td>2</td><td>Massimo di autorizzazioni per candidato</td></tr>' +
    '<tr><td>80 €</td><td>Canone mensile della rimessa comunale</td></tr>' +
    '<tr><td>12 + 18 = 30</td><td>Punti titoli + orale = totale</td></tr>' +
    '<tr><td>3 anni</td><td>Validità della graduatoria</td></tr></table>' }
];

DB.quiz = DB.quiz.concat([
  { id: 'r1', m: 'reg', q: 'Con quale atto è stato approvato il Regolamento comunale NCC di Pietradefusi?', o: ['Delibera di Consiglio Comunale n. 23 dell\'11/05/2026', 'Delibera di Giunta Comunale n. 53 del 15/09/2026', 'Determinazione n. 224 del 15/09/2026', 'Decreto del Sindaco n. 1/2026'], a: 0, e: 'Il Regolamento è approvato dal Consiglio Comunale (Delibera n. 23/2026). La Giunta (n. 53/2026) ha fissato il numero delle autorizzazioni; la Determinazione 224/2026 ha approvato il bando.', f: 'Albo Pretorio – Delibera C.C. 23/2026' },
  { id: 'r2', m: 'reg', q: 'Quanti articoli ha il Regolamento comunale NCC?', o: ['44', '38', '30', '52'], a: 0, e: '44 articoli divisi in 6 Titoli.', f: 'Regolamento, indice' },
  { id: 'r3', m: 'reg', q: 'Secondo l\'art. 1 del Regolamento, il servizio NCC rispetto ai servizi pubblici di linea è:', o: ['complementare e integrativo', 'alternativo e concorrente', 'sostitutivo', 'esclusivo nelle zone non servite'], a: 0, e: 'L\'NCC è un autoservizio pubblico non di linea "complementare e integrativo" rispetto ai servizi di linea.', f: 'Regolamento art. 1' },
  { id: 'r4', m: 'reg', q: 'Quanti posti al massimo può avere un\'autovettura NCC secondo il Regolamento?', o: ['9 compreso il conducente', '9 escluso il conducente', '8 compreso il conducente', '7 compreso il conducente'], a: 0, e: 'Art. 1: veicoli per il trasporto di persone "aventi al massimo nove posti, compreso quello del conducente".', f: 'Regolamento art. 1' },
  { id: 'r5', m: 'reg', q: 'Il servizio NCC, secondo il Regolamento, ha limiti territoriali?', o: ['No, può svolgersi in tutta Italia e all\'estero nei limiti di legge', 'Sì, solo nel territorio comunale', 'Sì, solo nella provincia di Avellino', 'Sì, solo nella Regione Campania'], a: 0, e: 'Art. 1: il servizio può essere svolto senza limiti territoriali, sul territorio nazionale e internazionale, nei limiti della normativa.', f: 'Regolamento art. 1' },
  { id: 'r6', m: 'reg', q: 'Come viene effettuato il servizio NCC?', o: ['A richiesta dell\'utenza, con prestazione non continuativa né periodica', 'Con orari e percorsi fissi', 'Solo su chiamata del Comune', 'Con stazionamento in piazza in attesa dei clienti'], a: 0, e: 'Art. 1: a richiesta, prestazione non continuativa né periodica, itinerari stabiliti di volta in volta dal committente.', f: 'Regolamento art. 1' },
  { id: 'r7', m: 'reg', q: 'Quale di questi è un principio dell\'art. 3 del Regolamento?', o: ['Obbligo di prenotazione presso la rimessa o con strumenti telematici', 'Obbligo di tassametro', 'Tariffe fissate dalla Giunta', 'Obbligo di stazionare in piazza'], a: 0, e: 'Art. 3 lett. b: obbligo di prenotazione del servizio presso la rimessa o mediante strumenti telematici.', f: 'Regolamento art. 3' },
  { id: 'r8', m: 'reg', q: 'Si può essere titolari sia di licenza taxi sia di autorizzazione NCC?', o: ['No, il cumulo è vietato', 'Sì, sempre', 'Sì, se in Comuni diversi', 'Sì, con autorizzazione del Sindaco'], a: 0, e: 'Art. 3: è vietato il cumulo della licenza taxi con l\'autorizzazione NCC in capo al medesimo soggetto. Anche il bando richiede di non essere titolari di licenza taxi.', f: 'Regolamento art. 3; bando art. 2' },
  { id: 'r9', m: 'reg', q: 'A chi spetta la competenza amministrativa sul servizio NCC?', o: ['Al Responsabile del Settore competente', 'Al Consiglio Comunale', 'Al Prefetto', 'Alla Regione'], a: 0, e: 'Art. 4: la competenza amministrativa è del Responsabile del Settore competente.', f: 'Regolamento art. 4' },
  { id: 'r10', m: 'reg', q: 'Chi vigila sull\'osservanza del Regolamento NCC?', o: ['La Polizia Locale e gli altri organi competenti', 'Solo i Carabinieri', 'La Camera di Commercio', 'La Commissione Consultiva'], a: 0, e: 'Artt. 4 e 35: vigilanza della Polizia Locale e degli altri organi competenti per legge, che possono anche accedere alle autorimesse.', f: 'Regolamento artt. 4 e 35' },
  { id: 'r11', m: 'reg', q: 'Chi determina il numero delle autorizzazioni NCC da rilasciare?', o: ['La Giunta Comunale', 'Il Consiglio Comunale', 'Il Responsabile del Settore', 'La Regione Campania'], a: 0, e: 'Art. 5: lo determina la Giunta, tenendo conto di popolazione, offerta di trasporto pubblico, esigenze sociali/scolastiche/turistiche e mobilità del comprensorio.', f: 'Regolamento art. 5' },
  { id: 'r12', m: 'reg', q: 'Quale di questi NON è un criterio dell\'art. 5 per stabilire il numero di autorizzazioni?', o: ['Il numero di domande presentate', 'La popolazione residente', 'L\'offerta di trasporto pubblico esistente', 'Le esigenze turistiche del territorio'], a: 0, e: 'I criteri sono: popolazione, offerta di trasporto pubblico, esigenze sociali, scolastiche e turistiche, mobilità del comprensorio.', f: 'Regolamento art. 5' },
  { id: 'r13', m: 'reg', q: 'Entro quanti giorni la Commissione Consultiva esprime il parere?', o: ['30 giorni', '15 giorni', '60 giorni', '10 giorni'], a: 0, e: 'Art. 6: pareri obbligatori e non vincolanti entro 30 giorni dalla richiesta.', f: 'Regolamento art. 6' },
  { id: 'r14', m: 'reg', q: 'I pareri della Commissione Consultiva sono:', o: ['obbligatori e non vincolanti', 'facoltativi e vincolanti', 'obbligatori e vincolanti', 'facoltativi e non vincolanti'], a: 0, e: 'Art. 6: il Comune deve chiederli, ma può discostarsene motivando.', f: 'Regolamento art. 6' },
  { id: 'r15', m: 'reg', q: 'Chi presiede la Commissione Consultiva Comunale?', o: ['Il Responsabile del Settore competente o un suo delegato', 'Il Sindaco', 'Un rappresentante dei consumatori', 'Il Comandante della Polizia Locale'], a: 0, e: 'Art. 6 lett. a.', f: 'Regolamento art. 6' },
  { id: 'r16', m: 'reg', q: 'Chi fa parte della Commissione Consultiva, oltre al Presidente?', o: ['Esperti, rappresentanti di categoria e delle associazioni dei consumatori', 'Solo consiglieri comunali', 'Solo tassisti', 'Il Prefetto e il Questore'], a: 0, e: 'Art. 6: esperti in materia amministrativa o di mobilità, rappresentanti delle organizzazioni di categoria più rappresentative e delle associazioni dei consumatori. Partecipazione gratuita.', f: 'Regolamento art. 6' },
  { id: 'r17', m: 'reg', q: 'Come si rilasciano le autorizzazioni NCC a Pietradefusi?', o: ['Mediante pubblico concorso', 'In ordine di arrivo delle domande', 'Per sorteggio', 'Per asta al rialzo'], a: 0, e: 'Art. 7: pubblico concorso; bando approvato dal Responsabile del Settore e pubblicato all\'Albo Pretorio online e sul sito.', f: 'Regolamento art. 7' },
  { id: 'r18', m: 'reg', q: 'Quale requisito è PROFESSIONALE secondo l\'art. 10?', o: ['Iscrizione al ruolo dei conducenti presso la Camera di Commercio', 'Maggiore età', 'Cittadinanza', 'Idoneità psicofisica'], a: 0, e: 'Art. 10: ruolo conducenti, veicolo, rimessa, patente e titoli professionali, requisiti morali. Maggiore età, cittadinanza e idoneità psicofisica sono requisiti soggettivi (art. 8).', f: 'Regolamento artt. 8 e 10' },
  { id: 'r19', m: 'reg', q: 'In caso di parità di punteggio, quale di questi è un titolo preferenziale secondo il Regolamento (art. 12)?', o: ['Veicolo attrezzato per il trasporto di persone con disabilità', 'Residenza fuori Comune', 'Età più avanzata', 'Possesso di licenza taxi'], a: 0, e: 'Art. 12: esperienza NCC, veicolo ecologico, veicolo per disabili, maggiore anzianità di ruolo; poi sorteggio. Nota: il bando 2026 invece fa prevalere il più giovane.', f: 'Regolamento art. 12' },
  { id: 'r20', m: 'reg', q: 'Secondo il Regolamento, se dopo i titoli preferenziali resta la parità:', o: ['si procede a sorteggio pubblico', 'vince il più anziano', 'vince chi ha presentato prima la domanda', 'si ripete la prova'], a: 0, e: 'Art. 12, ultimo comma.', f: 'Regolamento art. 12' },
  { id: 'r21', m: 'reg', q: 'Secondo il BANDO 2026, in caso di parità di punteggio finale:', o: ['precede il candidato più giovane', 'si fa un sorteggio', 'precede il più anziano', 'precede chi ha la residenza'], a: 0, e: 'Art. 7 del bando: l\'autorizzazione va al partecipante più giovane di età.', f: 'Bando art. 7' },
  { id: 'r22', m: 'reg', q: 'Entro quanto tempo dal rilascio dell\'autorizzazione il titolare deve iniziare il servizio secondo il REGOLAMENTO?', o: ['120 giorni, prorogabili al massimo di 60', '50 giorni', '30 giorni', '6 mesi'], a: 0, e: 'Art. 16 del Regolamento. Attenzione: il bando 2026 fissa invece 50 giorni.', f: 'Regolamento art. 16' },
  { id: 'r23', m: 'reg', q: 'Entro quanto tempo deve iniziare il servizio secondo il BANDO 2026?', o: ['50 giorni dal rilascio', '120 giorni dal rilascio', '40 giorni dal rilascio', '1 anno dal rilascio'], a: 0, e: 'Art. 11 del bando: inizio entro 50 giorni dal rilascio, salvo forza maggiore documentata. Entro 40 giorni vanno invece prodotti i documenti del veicolo.', f: 'Bando art. 11' },
  { id: 'r24', m: 'reg', q: 'Quanto dura l\'autorizzazione NCC?', o: ['A tempo indeterminato, con comunicazione annuale dei requisiti', '5 anni rinnovabili', '10 anni', '3 anni come la graduatoria'], a: 0, e: 'Art. 17.', f: 'Regolamento art. 17' },
  { id: 'r25', m: 'reg', q: 'Il trasferimento dell\'autorizzazione è disciplinato da:', o: ['art. 9 della Legge 21/1992', 'art. 85 del Codice della strada', 'il Codice civile', 'una delibera di Giunta'], a: 0, e: 'Art. 18: trasferimento secondo l\'art. 9 L. 21/1992, previa verifica dei requisiti del cessionario.', f: 'Regolamento art. 18' },
  { id: 'r26', m: 'reg', q: 'Cosa deve esporre il veicolo NCC?', o: ['Il contrassegno NCC e il numero dell\'autorizzazione', 'La scritta TAXI luminosa', 'Il tariffario sul lunotto', 'Lo stemma del Comune'], a: 0, e: 'Art. 19.', f: 'Regolamento art. 19' },
  { id: 'r27', m: 'reg', q: 'Quale documento NON è tra quelli dell\'art. 20 da tenere a bordo?', o: ['Certificato di residenza del conducente', 'Autorizzazione NCC', 'Tariffario', 'Documenti di circolazione'], a: 0, e: 'Art. 20: documenti di circolazione, autorizzazione, tariffario, eventuale documentazione del rapporto di lavoro. Anche in formato digitale.', f: 'Regolamento art. 20' },
  { id: 'r28', m: 'reg', q: 'I documenti di bordo previsti dal Regolamento possono essere tenuti in formato digitale?', o: ['Sì', 'No, solo in originale cartaceo', 'Solo l\'autorizzazione', 'Solo con permesso della Polizia Locale'], a: 0, e: 'Art. 20, ultimo comma.', f: 'Regolamento art. 20' },
  { id: 'r29', m: 'reg', q: 'Per sostituire il veicolo NCC serve:', o: ['la preventiva comunicazione al Comune', 'un nuovo concorso', 'nulla', 'il parere della Commissione Consultiva'], a: 0, e: 'Art. 22.', f: 'Regolamento art. 22' },
  { id: 'r30', m: 'reg', q: 'Cosa è VIETATO al conducente secondo l\'art. 24?', o: ['Chiedere compensi ulteriori non pattuiti', 'Rilasciare la ricevuta fiscale', 'Assistere i passeggeri', 'Esibire i documenti alla Polizia Locale'], a: 0, e: 'Art. 24: vietato acquisire utenza in violazione delle norme, chiedere compensi non pattuiti, interrompere il servizio senza giustificato motivo.', f: 'Regolamento art. 24' },
  { id: 'r31', m: 'reg', q: 'Il trasporto degli ausili per la mobilità delle persone con disabilità è:', o: ['gratuito', 'a pagamento con tariffa ridotta', 'facoltativo', 'consentito solo con veicolo attrezzato'], a: 0, e: 'Art. 26.', f: 'Regolamento art. 26' },
  { id: 'r32', m: 'reg', q: 'Il trasporto dei cani guida è:', o: ['obbligatorio e gratuito', 'facoltativo', 'obbligatorio ma a pagamento', 'vietato'], a: 0, e: 'Art. 27. Anche i bagagli vanno trasportati, nei limiti della capienza.', f: 'Regolamento art. 27' },
  { id: 'r33', m: 'reg', q: 'Se il viaggio si interrompe per un guasto del veicolo, il cliente paga:', o: ['solo la tratta effettuata', 'l\'intero importo pattuito', 'nulla', 'metà dell\'importo'], a: 0, e: 'Art. 28: per avaria o forza maggiore l\'utente corrisponde soltanto il costo della tratta effettuata.', f: 'Regolamento art. 28' },
  { id: 'r34', m: 'reg', q: 'Chi stabilisce le tariffe NCC secondo il Regolamento?', o: ['L\'operatore, liberamente, nel rispetto della normativa', 'La Giunta Comunale', 'La Regione', 'Il Ministero dei Trasporti'], a: 0, e: 'Art. 29: tariffe liberamente determinate; il tariffario deve essere conoscibile dall\'utenza.', f: 'Regolamento art. 29' },
  { id: 'r35', m: 'reg', q: 'Prima di disporre la sospensione dell\'autorizzazione il Comune deve:', o: ['contestare gli addebiti', 'sentire il Prefetto', 'convocare il Consiglio Comunale', 'nulla, è immediata'], a: 0, e: 'Art. 30: la sospensione è disposta previa contestazione degli addebiti.', f: 'Regolamento art. 30' },
  { id: 'r36', m: 'reg', q: 'Il venir meno della rimessa comporta:', o: ['la revoca dell\'autorizzazione', 'una semplice diffida', 'la sospensione per 30 giorni', 'nessuna conseguenza'], a: 0, e: 'Art. 31 lett. d.', f: 'Regolamento art. 31' },
  { id: 'r37', m: 'reg', q: 'Il mancato avvio del servizio comporta:', o: ['la decadenza', 'la sospensione', 'una diffida', 'una multa e basta'], a: 0, e: 'Art. 32 lett. a: decadenza per mancato avvio del servizio.', f: 'Regolamento art. 32' },
  { id: 'r38', m: 'reg', q: 'L\'esercizio abusivo dell\'attività comporta:', o: ['la revoca', 'la decadenza', 'la diffida', 'la sospensione di 5 giorni'], a: 0, e: 'Art. 31 lett. b.', f: 'Regolamento art. 31' },
  { id: 'r39', m: 'reg', q: 'Chi cessa l\'attività deve:', o: ['restituire autorizzazione e contrassegno NCC', 'venderla a un collega', 'conservarla per 5 anni', 'comunicarlo alla Regione'], a: 0, e: 'Art. 33.', f: 'Regolamento art. 33' },
  { id: 'r40', m: 'reg', q: 'Per le violazioni lievi il Responsabile del Settore può:', o: ['procedere con diffida', 'revocare l\'autorizzazione', 'sequestrare il veicolo', 'arrestare il conducente'], a: 0, e: 'Art. 36.', f: 'Regolamento art. 36' },
  { id: 'r41', m: 'reg', q: 'Le sanzioni per violazione del Regolamento sono previste dall\'art. 7-bis del:', o: ['D.Lgs. 267/2000 (Testo unico enti locali)', 'Codice della strada', 'Codice penale', 'D.P.R. 445/2000'], a: 0, e: 'Art. 37; il procedimento segue la L. 689/1981 e la L. 241/1990 (art. 38).', f: 'Regolamento artt. 37–38' },
  { id: 'r42', m: 'reg', q: 'Chi irroga le sanzioni previste dal Regolamento?', o: ['Il Responsabile del Settore competente', 'Il Sindaco', 'Il Giudice di pace', 'La Commissione Consultiva'], a: 0, e: 'Art. 39.', f: 'Regolamento art. 39' },
  { id: 'r43', m: 'reg', q: 'Quante autorizzazioni mette a concorso il bando 2026?', o: ['10', '5', '20', '15'], a: 0, e: '10 nel 2026; 5 nel 2027 ed eventuali 5 nel 2028 con atti separati o scorrimento della graduatoria.', f: 'Bando art. 1' },
  { id: 'r44', m: 'reg', q: 'Per quante autorizzazioni può concorrere al massimo un candidato?', o: ['2', '1', '3', 'nessun limite'], a: 0, e: 'Bando art. 1.', f: 'Bando art. 1' },
  { id: 'r45', m: 'reg', q: 'Quanto vale al massimo la prova orale?', o: ['18 punti su 30', '12 punti su 30', '30 punti', '20 punti su 30'], a: 0, e: 'Titoli max 12 + orale max 18 = 30.', f: 'Bando artt. 5–6' },
  { id: 'r46', m: 'reg', q: 'Quanti punti vale la scelta della rimessa comunale?', o: ['5', '2', '3', '9'], a: 0, e: 'Bando art. 5: utilizzo della rimessa comunale 5 punti; residenza 2; lingue 2; titolo di studio max 3.', f: 'Bando art. 5' },
  { id: 'r47', m: 'reg', q: 'Quanto è il canone mensile della rimessa comunale?', o: ['80 euro', '50 euro', '100 euro', '16 euro'], a: 0, e: 'Bando art. 4 lett. c, opzione 3.', f: 'Bando art. 4' },
  { id: 'r48', m: 'reg', q: 'Quanto è valida la graduatoria del concorso?', o: ['3 anni dall\'approvazione', '1 anno', '5 anni', 'fino al rilascio delle 10 autorizzazioni'], a: 0, e: 'Bando art. 10.', f: 'Bando art. 10' },
  { id: 'r49', m: 'reg', q: 'Che copertura assicurativa RC richiede il bando?', o: ['Almeno doppia rispetto ai massimali minimi di legge', 'Pari ai minimi di legge', 'Tripla rispetto ai minimi', 'Nessuna, è facoltativa'], a: 0, e: 'Bando art. 2 punto 9, compresi i terzi trasportati.', f: 'Bando art. 2' },
  { id: 'r50', m: 'reg', q: 'Un candidato convocato che non si presenta alla prova orale:', o: ['è considerato rinunciatario ed escluso', 'viene riconvocato d\'ufficio', 'prende 0 punti ma resta in graduatoria', 'può presentarsi il giorno dopo'], a: 0, e: 'Bando art. 9.', f: 'Bando art. 9' }
]);

DB.orale = DB.orale.concat([
  { id: 'or1', m: 'reg', q: 'Illustri la struttura del Regolamento comunale NCC di Pietradefusi.', r: 'Il Regolamento è stato approvato con <strong>Delibera di Consiglio Comunale n. 23 dell\'11 maggio 2026</strong>. Ha <strong>44 articoli in 6 Titoli</strong>: il I contiene le disposizioni generali (definizione, fonti, principi, competenze, numero delle autorizzazioni, Commissione Consultiva); il II i requisiti e il procedimento di rilascio con concorso; il III le modalità di svolgimento del servizio (veicolo, documenti, conducente, utenti, disabili, bagagli, tariffe); il IV sospensione, revoca, decadenza e cessazione; il V vigilanza e sanzioni; il VI le norme finali, tra cui l\'adeguamento automatico alle nuove leggi.' },
  { id: 'or2', m: 'reg', q: 'Che cos\'è il servizio di noleggio con conducente e in cosa si distingue dal taxi?', r: 'È un <strong>autoservizio pubblico non di linea</strong>, complementare e integrativo dei servizi di linea, svolto <strong>a richiesta</strong>, con prestazione non continuativa né periodica e itinerari decisi dal cliente (art. 1). Si usa un\'autovettura fino a <strong>9 posti compreso il conducente</strong>. Rispetto al taxi: l\'NCC si <strong>prenota presso la rimessa o con strumenti telematici</strong>, non staziona su suolo pubblico in attesa dei clienti, le <strong>tariffe sono libere</strong> ma devono essere rese note con il tariffario (art. 29), e il servizio non ha limiti territoriali. Il taxi invece staziona in piazza, ha tariffe fissate dal Comune e obbligo di prestazione. Le due attività <strong>non si possono cumulare</strong> (art. 3).' },
  { id: 'or3', m: 'reg', q: 'Quali sono i principi generali del servizio indicati dall\'art. 3?', r: 'a) disponibilità di una <strong>rimessa</strong> nel territorio comunale; b) <strong>prenotazione presso la rimessa</strong> o con strumenti telematici; c) <strong>divieto di stazionamento su suolo pubblico</strong> nei casi di legge; d) rispetto delle regole nazionali su <strong>acquisizione delle corse e registrazione dei servizi</strong> (foglio di servizio); e) <strong>sicurezza, trasparenza e concorrenza</strong>. In più, è vietato il cumulo di licenza taxi e autorizzazione NCC.' },
  { id: 'or4', m: 'reg', q: 'Chi è competente e chi vigila sul servizio NCC nel Comune?', r: 'La competenza amministrativa è del <strong>Responsabile del Settore competente</strong> (art. 4), che approva il bando, approva la graduatoria, rilascia le autorizzazioni e irroga le sanzioni. La vigilanza è affidata alla <strong>Polizia Locale</strong> e agli altri organi competenti, che possono accedere alle autorimesse per i controlli (artt. 4 e 35). Il titolare deve collaborare con le forze dell\'ordine (art. 34) ed esibire i documenti (art. 24).' },
  { id: 'or5', m: 'reg', q: 'Parli della Commissione Consultiva Comunale.', r: 'È prevista dall\'<strong>art. 6</strong>. È nominata dal Sindaco o dal Responsabile competente ed è composta da: il <strong>Responsabile del Settore</strong> (o delegato) come Presidente, <strong>esperti</strong> in materia amministrativa o di mobilità, rappresentanti delle <strong>organizzazioni di categoria</strong> e delle <strong>associazioni dei consumatori</strong>. La partecipazione è gratuita. Dà <strong>pareri obbligatori e non vincolanti entro 30 giorni</strong>. Per esempio, la sua relazione dell\'11/09/2026 è stata la base della delibera di Giunta che ha fissato 10+5+5 autorizzazioni. Non va confusa con la Commissione di Concorso di 3 membri prevista dal bando.' },
  { id: 'or6', m: 'reg', q: 'Quali requisiti servono per ottenere l\'autorizzazione NCC?', r: '<strong>Soggettivi</strong> (art. 8): cittadinanza italiana/UE o titolo di soggiorno, maggiore età, idoneità psicofisica, disponibilità di rimessa, assenza di cause ostative. <strong>Professionali</strong> (art. 10): iscrizione al <strong>Ruolo dei conducenti</strong> presso la Camera di Commercio, disponibilità del veicolo e della rimessa, <strong>patente e CAP</strong>, requisiti morali. <strong>Impedimenti</strong> (art. 11): misure antimafia, condanne incompatibili, perdita dei requisiti. Il bando aggiunge ad esempio la polizza RC con massimali almeno doppi e il divieto di avere licenza taxi.' },
  { id: 'or7', m: 'reg', q: 'Che differenza c\'è tra sospensione, revoca e decadenza dell\'autorizzazione?', r: '<strong>Sospensione</strong> (art. 30): stop temporaneo come sanzione, previa contestazione, per violazioni del Regolamento, uso improprio del veicolo, violazioni gravi del Codice della strada, mancato rispetto degli obblighi verso l\'utenza. <strong>Revoca</strong> (art. 31): ritiro definitivo per perdita dei requisiti, esercizio abusivo, violazioni gravi reiterate, <strong>venir meno della rimessa</strong>. <strong>Decadenza</strong> (art. 32): perdita per mancato avvio, cessazione definitiva, mancato esercizio oltre i termini. Chi cessa restituisce autorizzazione e contrassegno (art. 33).' },
  { id: 'or8', m: 'reg', q: 'Quali documenti devono trovarsi a bordo del veicolo NCC e cosa deve esporre il veicolo?', r: 'Secondo l\'<strong>art. 20</strong>: documenti di circolazione, <strong>autorizzazione NCC</strong>, <strong>tariffario</strong>, eventuale documentazione sul rapporto di lavoro del conducente; anche in formato digitale. A livello nazionale si aggiunge il <strong>foglio di servizio</strong> (elettronico). Il veicolo espone il <strong>contrassegno NCC e il numero di autorizzazione</strong> (art. 19). Naturalmente servono patente, CAP e assicurazione.' },
  { id: 'or9', m: 'reg', q: 'Quali sono gli obblighi e i divieti del conducente?', r: 'Art. 24 – deve: comportarsi in modo <strong>corretto e professionale</strong>, garantire <strong>sicurezza e comfort</strong>, <strong>assistere i passeggeri</strong>, rilasciare la <strong>documentazione fiscale</strong>, esibire i documenti agli organi di vigilanza. È vietato: acquisire clienti in modo irregolare, chiedere <strong>compensi non pattuiti</strong>, <strong>interrompere il servizio senza giustificato motivo</strong>. Inoltre: trasporto gratuito degli ausili per disabili (art. 26), bagagli nei limiti di capienza e cani guida gratis (art. 27); se il viaggio si interrompe per guasto, il cliente paga solo la tratta fatta (art. 28).' },
  { id: 'or10', m: 'reg', q: 'Come funzionano le sanzioni previste dal Regolamento?', r: 'Per le violazioni lievi il Responsabile può fare una <strong>diffida</strong> (art. 36). Le violazioni sono punite con sanzioni pecuniarie ai sensi dell\'<strong>art. 7-bis del TUEL</strong> (da 25 a 500 euro), graduate per gravità e reiterazione (art. 37). Il procedimento segue la <strong>L. 689/1981</strong> e la <strong>L. 241/1990</strong> (art. 38) e le sanzioni sono irrogate dal <strong>Responsabile del Settore</strong> (art. 39). Nei casi più gravi si arriva a sospensione o revoca.' },
  { id: 'or11', m: 'reg', q: 'Cosa prevede il Regolamento sull\'inizio del servizio, la durata e il trasferimento dell\'autorizzazione?', r: 'Inizio servizio <strong>entro 120 giorni</strong> dal rilascio, con proroga massima di <strong>60 giorni</strong> per comprovati motivi (art. 16) – mentre il <strong>bando 2026 prevede 50 giorni</strong>, che per questo concorso è la regola specifica. L\'autorizzazione è <strong>a tempo indeterminato</strong> con comunicazione <strong>annuale</strong> dei requisiti (art. 17). Il trasferimento segue l\'<strong>art. 9 della L. 21/1992</strong> ed è subordinato alla verifica dei requisiti del subentrante (art. 18).' },
  { id: 'or12', m: 'reg', q: 'Come si svolge il concorso e come si forma la graduatoria?', r: 'Le autorizzazioni si rilasciano con <strong>pubblico concorso</strong> (art. 7); il bando indica numero, requisiti, modalità, criteri, prove e termini (art. 13). Per il 2026: 10 autorizzazioni; titoli max 12 punti (studio, residenza, lingue, rimessa comunale) + prova orale max 18 = 30. La Commissione di 3 membri valuta e forma la graduatoria; il Responsabile la approva (art. 15). A parità vince il più giovane (bando art. 7). La graduatoria vale <strong>3 anni</strong> e si può scorrere per le 5 autorizzazioni del 2027 e le eventuali 5 del 2028. I vincitori hanno 30 giorni per i documenti e 50 giorni dal rilascio per iniziare.' }
]);

/* ---------------- INFO PROVA ---------------- */
DB.info =
  '<h1>Informazioni sulla prova orale</h1>' +
  '<div class="card"><table style="width:100%"><tr><td><strong>Quando</strong></td><td>Giovedì <strong>17 dicembre 2026, dalle ore 9:00</strong>. Se necessario la prova prosegue nei giorni successivi seguendo l\'ordine della graduatoria.</td></tr>' +
  '<tr><td><strong>Dove</strong></td><td>Sede del Comune di Pietradefusi</td></tr>' +
  '<tr><td><strong>Fonte</strong></td><td>Determina n. 311 del 30/11/2026, pubblicata all\'Albo Pretorio con valore di notifica e convocazione</td></tr>' +
  '<tr><td><strong>Punteggio</strong></td><td>Prova orale fino a 18 punti, sommati ai titoli (max 12)</td></tr>' +
  '<tr><td><strong>Assenza</strong></td><td>Chi non si presenta è considerato <strong>rinunciatario ed escluso</strong> (bando art. 9)</td></tr></table></div>' +
  '<h2>Cosa portare</h2><div class="card"><ul><li>Documento d\'identità valido (fondamentale per l\'identificazione)</li><li>Patente e CAP (non richiesti espressamente, ma utili)</li><li>Copia della domanda inviata e della ricevuta del versamento</li><li>Penna, acqua</li></ul><p class="small muted">La convocazione non elenca documenti specifici: quelli sopra sono prassi prudente.</p></div>' +
  '<h2>Come rispondere all\'orale</h2><div class="card"><ol>' +
  '<li><strong>Ascolta tutta la domanda</strong>; se non è chiara, chiedi gentilmente di ripeterla.</li>' +
  '<li>Parti dalla <strong>definizione</strong>, poi la <strong>regola</strong> (con il riferimento: "l\'art. 20 del Regolamento", "l\'art. 189 del Codice della strada"), poi un <strong>esempio pratico</strong> dal punto di vista dell\'autista NCC.</li>' +
  '<li>Se non sai un dettaglio, dì quello che sai del <strong>principio generale</strong>: vale più di un silenzio.</li>' +
  '<li>Per l\'inglese: frasi semplici e corrette valgono più di frasi complesse con errori. Sorridi, parla con calma.</li>' +
  '<li>Usa il linguaggio del servizio: "cliente", "prenotazione", "rimessa", "foglio di servizio", "sicurezza dei passeggeri".</li></ol></div>' +
  '<h2>Le materie (art. 6 del bando)</h2><div class="card"><ol>' +
  '<li>Norme su circolazione, sicurezza della circolazione, prevenzione degli incidenti, misure in caso di incidente → <a href="#studio/cds">Codice della strada</a> e <a href="#studio/norm">Normativa NCC</a></li>' +
  '<li>Regolamento comunale NCC → <a href="#studio/reg">Regolamento e bando</a></li>' +
  '<li>Toponomastica, luoghi turistici, strutture ricettive, trasporti su gomma e rotaia → <a href="#studio/terr">Territorio</a></li>' +
  '<li>Lingua inglese → <a href="#studio/eng">Inglese</a></li></ol>' +
  '<p class="small muted">I criteri di dettaglio li stabilisce la Commissione prima della prova: nessun materiale può garantire quali domande verranno fatte.</p></div>' +
  '<h2>Fonti</h2><div class="card small"><ul>' +
  '<li>Bando di concorso NCC 2026 (Determinazione n. 224 del 15/09/2026) – Comune di Pietradefusi</li>' +
  '<li>Regolamento comunale NCC – Delibera di Consiglio Comunale n. 23 dell\'11/05/2026 – <a href="https://comune.pietradefusi.av.it/storico-albo-pretorio/" target="_blank" rel="noopener">Storico Albo Pretorio</a></li>' +
  '<li>Determina n. 311 del 30/11/2026 e graduatoria provvisoria rettificata – <a href="https://comune.pietradefusi.av.it/albo-pretorio/" target="_blank" rel="noopener">Albo Pretorio</a></li>' +
  '<li id="fonti-extra"></li></ul>' +
  '<p>Materiale di studio <strong>non ufficiale</strong>, non realizzato né approvato dal Comune di Pietradefusi. In caso di dubbio fanno fede i testi ufficiali.</p></div>';
