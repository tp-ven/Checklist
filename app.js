const SECTIONS = [
  { id: 'GEN', label: 'GEN / LIMIT', title: 'Generalità & Limitazioni Operative', color: '#38bdf8' },
  { id: 'NORM', label: 'NORMALI', title: 'Procedure Normali di Volo', color: '#22c55e' },
  { id: 'EMERG', label: 'EMERGENZE', title: 'Procedure di Emergenza (Memory & Immediate)', color: '#ef4444' },
  { id: 'ABNORM', label: 'ANOMALIE', title: 'Procedure Anormali & Guasti Impianti', color: '#f59e0b' },
  { id: 'PERF', label: 'PRESTAZ.', title: 'Prestazioni, Pesi & Pianificazione', color: '#a855f7' }
];

const INITIAL_DMS = [
  // GEN / LIMIT
  {
    id: 'dm-gen-01',
    section: 'GEN',
    dmc: 'DMC-1CL-A-00-00-00-00A-040A-A',
    sns: 'SNS 00 - GENERAL',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Limitazioni Motore & Trasmissione',
    subtitle: 'Inviluppo operativo propulsione e rotore principale',
    callouts: [
      { type: 'warning', text: 'Il superamento dei limiti transitori di coppia (TQ > 108% per oltre 5 sec) richiede ispezione manutentiva obbligatoria prima del volo successivo.' },
      { type: 'note', text: 'Valori riferiti a condizioni ISA SL con sistema antighiaccio motore disinserito.' }
    ],
    steps: [
      { id: 's1', challenge: 'Coppia Massima Continua (MCP)', response: '95 % TQ' },
      { id: 's2', challenge: 'Coppia Massima Decollo (5 min)', response: '100 % TQ' },
      { id: 's3', challenge: 'Temperatura Gas Turbina (ITT Max)', response: '810 °C' },
      { id: 's4', challenge: 'Regime Rotore Principale (NR Normale)', response: '98 - 102 %' }
    ],
    branches: []
  },
  {
    id: 'dm-gen-02',
    section: 'GEN',
    dmc: 'DMC-1CL-A-01-10-00-00A-040A-A',
    sns: 'SNS 01 - LIMITATIONS',
    issue: 'S1000D Iss 4.2',
    applic: 'BLOCK 10',
    title: 'Limitazioni Velocità & Invilluppo di Volo (Block 10)',
    subtitle: 'Velocità caratteristiche VNE, VY e fattori di carico',
    callouts: [
      { type: 'caution', text: 'Ridurre VNE di 3 KIAS ogni 1.000 ft sopra 5.000 ft di quota densità.' }
    ],
    steps: [
      { id: 's1', challenge: 'VNE Potenza Inserita (SL)', response: '155 KIAS' },
      { id: 's2', challenge: 'VNE in Autorotazione', response: '130 KIAS' },
      { id: 's3', challenge: 'Velocità Salita Ottimale (VY)', response: '75 KIAS' },
      { id: 's4', challenge: 'Vento Lateral / Coda al Sollevamento', response: 'MAX 30 / 15 KT' }
    ],
    branches: []
  },
  {
    id: 'dm-gen-03',
    section: 'GEN',
    dmc: 'DMC-1CL-A-01-10-00-01A-040A-A',
    sns: 'SNS 01 - LIMITATIONS',
    issue: 'S1000D Iss 4.2',
    applic: 'BLOCK 20',
    title: 'Limitazioni Velocità & Avionica Avanzata (Block 20)',
    subtitle: 'Inviluppo esteso con AFCS 4-assi e rotore composito',
    callouts: [
      { type: 'note', text: 'Configurazione Block 20 equipaggiata con FADEC Dual-Channel Rev. C.' }
    ],
    steps: [
      { id: 's1', challenge: 'VNE Potenza Inserita (SL)', response: '162 KIAS' },
      { id: 's2', challenge: 'Velocità Massimo Raggio (VBR)', response: '128 KIAS' },
      { id: 's3', challenge: 'Limite Inserimento Autopilot Upper Modes', response: '45 - 155 KIAS' }
    ],
    branches: []
  },

  // NORMALI
  {
    id: 'dm-norm-01',
    section: 'NORM',
    dmc: 'DMC-1CL-A-10-10-00-00A-131A-A',
    sns: 'SNS 10 - NORMAL OPS',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Controlli Pre-Avviamento (Before Start)',
    subtitle: 'Ispezione cabina e configurazione interruttori',
    callouts: [
      { type: 'caution', text: 'Verificare che l\'area del rotore principale e di coda sia completamente sgombra prima di alimentare le barre principali.' }
    ],
    steps: [
      { id: 's1', challenge: 'Documentazione di Bordo & Peso/Centraggio', response: 'VERIFICATI' },
      { id: 's2', challenge: 'Cinture di Sicurezza & Pedali', response: 'REGOLATI / BLOCCATI' },
      { id: 's3', challenge: 'Freno Rotore (Rotor Brake)', response: 'OFF / PRESSIONE ZERO' },
      { id: 's4', challenge: 'Interruttori Carichi Elettrici Non Essenziali', response: 'OFF' },
      { id: 's5', challenge: 'BATT MASTER & GEN 1 / GEN 2', response: 'ON / ARMED' },
      { id: 's6', challenge: 'Luci Anticollisione (STROBE / BEACON)', response: 'ON' }
    ],
    branches: [
      {
        id: 'b1',
        condition: 'SE Temperatura Esterna (OAT) <= +4 °C con umidità visibile',
        steps: [
          { id: 'bs1', challenge: 'PITOT & STATIC HEAT', response: 'ON (VERIFICA ASSORBIMENTO)' },
          { id: 'bs2', challenge: 'ENG ANTI-ICE', response: 'ARMED PRIMA DEL DECOLLO' }
        ],
        refDmId: 'dm-abn-03',
        refLabel: 'Apri Procedura Ghiaccio (DMC-30-20)'
      }
    ]
  },
  {
    id: 'dm-norm-02',
    section: 'NORM',
    dmc: 'DMC-1CL-A-10-20-00-00A-132A-A',
    sns: 'SNS 10 - NORMAL OPS',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Avviamento Motori (Engine Start)',
    subtitle: 'Sequenza avviamento automatico FADEC',
    callouts: [
      { type: 'warning', text: 'Interrompere immediatamente l\'avviamento (ENG MODE -> OFF) se ITT supera 865 °C o se non vi è accensione entro 15 secondi.' }
    ],
    steps: [
      { id: 's1', challenge: 'Pompe Carburante (FUEL BOOST 1 & 2)', response: 'ON (PRESSIONE VERDE)' },
      { id: 's2', challenge: 'Selettore Avviamento Motore 1', response: 'IDLE / START' },
      { id: 's3', challenge: 'Parametri NG, ITT & Pressione Olio Motore 1', response: 'MONITORARE / STABILI' },
      { id: 's4', challenge: 'Selettore Avviamento Motore 2', response: 'IDLE / START' },
      { id: 's5', challenge: 'Entrambi i Motori a FLIGHT (100% NR)', response: 'VERIFICARE SINCRONIA' }
    ],
    branches: []
  },
  {
    id: 'dm-norm-03',
    section: 'NORM',
    dmc: 'DMC-1CL-A-10-30-00-00A-133A-A',
    sns: 'SNS 10 - NORMAL OPS',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Controlli Pre-Decollo & Hover Check',
    subtitle: 'Verifica sistemi idraulici, AFCS e margini di potenza',
    callouts: [
      { type: 'note', text: 'Confermare assenza di messaggi AMBER o RED sul Master Caution Panel.' }
    ],
    steps: [
      { id: 's1', challenge: 'Impianti Idraulici HYD 1 & HYD 2', response: 'PRESSIONE NORMALE' },
      { id: 's2', challenge: 'AFCS / SAS 1 & 2', response: 'ENGAGED / NO FAIL' },
      { id: 's3', challenge: 'Altimetri & Radioaltimetro', response: 'QNH SETTATO / BUG 50 FT' },
      { id: 's4', challenge: 'Potenza in Hover (5 ft AGL)', response: 'VERIFICATA ENTRO LIMITI' }
    ],
    branches: []
  },
  {
    id: 'dm-norm-04',
    section: 'NORM',
    dmc: 'DMC-1CL-A-10-40-00-00A-134A-A',
    sns: 'SNS 10 - NORMAL OPS',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Controlli Pre-Atterraggio & Spegnimento',
    subtitle: 'Avvicinamento finale e messa in sicurezza aeromobile',
    callouts: [
      { type: 'caution', text: 'Attendere almeno 2 minuti al regime IDLE per stabilizzazione termica delle turbine prima dello spegnimento.' }
    ],
    steps: [
      { id: 's1', challenge: 'Luci Atterraggio (LDG LIGHT)', response: 'ON / ESTESE' },
      { id: 's2', challenge: 'Freno Parcheggio / Pattini', response: 'VERIFICATI' },
      { id: 's3', challenge: 'Selettori Motori 1 & 2', response: 'IDLE (2 MIN) POI OFF' },
      { id: 's4', challenge: 'Freno Rotore (sotto 40% NR)', response: 'APPLICARE FINO AD ARRESTO' },
      { id: 's5', challenge: 'BATT MASTER', response: 'OFF' }
    ],
    branches: []
  },

  // EMERGENZE
  {
    id: 'dm-emg-01',
    section: 'EMERG',
    dmc: 'DMC-1CL-A-20-10-00-00A-141A-A',
    sns: 'SNS 20 - EMERGENCY',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Incendio Motore in Volo (Engine Fire In Flight)',
    subtitle: 'Azione immediata su allarme FIRE 1 o FIRE 2',
    callouts: [
      { type: 'warning', text: 'MEMORY ITEMS: Eseguire immediatamente i primi 3 passi prima di consultare le azioni successive.' }
    ],
    steps: [
      { id: 's1', challenge: 'Collettivo', response: 'RIDURRE PER MANTENERE NR' },
      { id: 's2', challenge: 'Motore Interessato (Confermato)', response: 'SELETTORE -> OFF' },
      { id: 's3', challenge: 'Valvola Intercettazione Carburante (FIRE PULL)', response: 'TIRARE / CHIUDERE' },
      { id: 's4', challenge: 'Estintore (FIRE EXT BOTTLE 1)', response: 'SCARICARE' }
    ],
    branches: [
      {
        id: 'b1',
        condition: 'SE la spia FIRE rimane accesa dopo 30 secondi',
        steps: [
          { id: 'bs1', challenge: 'Estintore Riserva (FIRE EXT BOTTLE 2)', response: 'SCARICARE' },
          { id: 'bs2', challenge: 'Atterraggio', response: 'ATTERRARE IMMEDIATAMENTE' }
        ],
        refDmId: 'dm-emg-03',
        refLabel: 'Vai a Atterraggio Monomotore (DMC-20-30)'
      }
    ]
  },
  {
    id: 'dm-emg-02',
    section: 'EMERG',
    dmc: 'DMC-1CL-A-20-20-00-00A-142A-A',
    sns: 'SNS 20 - EMERGENCY',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Avaria Doppio Motore / Autorotazione',
    subtitle: 'Perdita totale di spinta propulsiva in volo',
    callouts: [
      { type: 'warning', text: 'Abbassare immediatamente il collettivo per preservare il regime del rotore principale (NR 95-105%).' }
    ],
    steps: [
      { id: 's1', challenge: 'Collettivo', response: 'ABBASSARE IMMEDIATAMENTE' },
      { id: 's2', challenge: 'Velocità Indicata (IAS)', response: 'STABILIZZARE A 75 KIAS' },
      { id: 's3', challenge: 'Area di Atterraggio', response: 'SELEZIONARE CONTROVENTO' },
      { id: 's4', challenge: 'Mayday & Transponder', response: '7700 / CHIAMATA EMERGENZA' },
      { id: 's5', challenge: 'Flare (50-70 ft AGL) & Livellamento', response: 'ESEGUIRE E AMMORTIZZARE' }
    ],
    branches: []
  },
  {
    id: 'dm-emg-03',
    section: 'EMERG',
    dmc: 'DMC-1CL-A-20-30-00-00A-143A-A',
    sns: 'SNS 20 - EMERGENCY',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Avvicinamento e Atterraggio Monomotore (OEI)',
    subtitle: 'Profilo di avvicinamento con un motore inoperativo',
    callouts: [
      { type: 'caution', text: 'Evitare hovering prolungato fuori effetto suolo (OGE) in configurazione monomotore.' }
    ],
    steps: [
      { id: 's1', challenge: 'Potenza Motore Operativo', response: 'ENTRO LIMITI OEI CONT.' },
      { id: 's2', challenge: 'Carichi Elettrici Non Essenziali', response: 'SHED / OFF' },
      { id: 's3', challenge: 'Velocità Finale Avvicinamento', response: '65 KIAS FINO A 100 FT' },
      { id: 's4', challenge: 'Atterraggio', response: 'RUN-ON / CONTATTO DOLCE' }
    ],
    branches: []
  },
  {
    id: 'dm-emg-04',
    section: 'EMERG',
    dmc: 'DMC-1CL-A-20-40-00-00A-144A-A',
    sns: 'SNS 20 - EMERGENCY',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Avaria Rotore di Coda (Loss of Tail Rotor Thrust)',
    subtitle: 'Perdita di controllo direzionale in volo o in hovering',
    callouts: [
      { type: 'warning', text: 'In hovering: ridurre immediatamente la manetta/collettivo per arrestare la rotazione imbardante.' }
    ],
    steps: [
      { id: 's1', challenge: 'Velocità di Traslazione', response: 'MANTENERE >= 70 KIAS' },
      { id: 's2', challenge: 'Deriva & Assetto', response: 'COORDINARE CON CICLICO' },
      { id: 's3', challenge: 'Superficie di Atterraggio', response: 'PISTA LUNGA CONTROVENTO' },
      { id: 's4', challenge: 'Motori Prima del Contatto', response: 'IDLE / OFF AL TOCCHIO' }
    ],
    branches: []
  },

  // ANOMALIE
  {
    id: 'dm-abn-01',
    section: 'ABNORM',
    dmc: 'DMC-1CL-A-30-10-00-00A-151A-A',
    sns: 'SNS 30 - ABNORMAL',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Avaria Singolo Impianto Idraulico (HYD 1 o HYD 2 FAIL)',
    subtitle: 'Perdita di pressione su uno dei due circuiti idraulici',
    callouts: [
      { type: 'caution', text: 'Non tentare il riarmo ripetuto della pompa idraulica se la pressione rimane sotto 1.800 PSI.' }
    ],
    steps: [
      { id: 's1', challenge: 'Velocità di Crociera', response: 'RIDURRE SOTTO 120 KIAS' },
      { id: 's2', challenge: 'Interruttore Sistema Guasto (HYD 1/2)', response: 'OFF / ISOLATO' },
      { id: 's3', challenge: 'Pressione Circuito Rimanente', response: 'VERIFICARE 3.000 PSI' }
    ],
    branches: [
      {
        id: 'b1',
        condition: 'SE entrambi gli impianti idraulici risultano in avaria',
        steps: [
          { id: 'bs1', challenge: 'Velocità Indicata', response: '70 - 80 KIAS (SFORZO MINIMO)' },
          { id: 'bs2', challenge: 'Atterraggio', response: 'ATTERRARE APPENA POSSIBILE' }
        ]
      }
    ]
  },
  {
    id: 'dm-abn-02',
    section: 'ABNORM',
    dmc: 'DMC-1CL-A-30-15-00-00A-152A-A',
    sns: 'SNS 30 - ABNORMAL',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Avaria Generatore Elettrico (GEN 1 / GEN 2 OUT)',
    subtitle: 'Gestione bus elettrici in configurazione degradata',
    callouts: [
      { type: 'note', text: 'Un singolo generatore è in grado di alimentare tutti i bus essenziali e principali in crociera.' }
    ],
    steps: [
      { id: 's1', challenge: 'Interruttore Generatore Guasto', response: 'RESET POI OFF SE PERSISTE' },
      { id: 's2', challenge: 'Bus Tie (BTB)', response: 'VERIFICARE CHIUSO / AUTO' },
      { id: 's3', challenge: 'Carico Generatore Operativo', response: 'MONITORARE <= 100 %' }
    ],
    branches: []
  },
  {
    id: 'dm-abn-03',
    section: 'ABNORM',
    dmc: 'DMC-1CL-A-30-20-00-00A-153A-A',
    sns: 'SNS 30 - ABNORMAL',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Ingresso Inavvertito in Condizioni di Ghiaccio',
    subtitle: 'Azione immediata su rilevamento formazione ghiaccio (ICE DET)',
    callouts: [
      { type: 'warning', text: 'L\'aeromobile non è certificato per volo in condizioni di ghiaccio severo; uscire immediatamente dalla zona.' }
    ],
    steps: [
      { id: 's1', challenge: 'ENG ANTI-ICE 1 & 2', response: 'ON' },
      { id: 's2', challenge: 'PITOT / STATIC / WINDSHIELD HEAT', response: 'ON' },
      { id: 's3', challenge: 'Quota / Rotta', response: 'VARIARE PER OAT > 0 °C' }
    ],
    branches: []
  },
  {
    id: 'dm-abn-04',
    section: 'ABNORM',
    dmc: 'DMC-1CL-A-30-25-00-00A-154A-A',
    sns: 'SNS 30 - ABNORMAL',
    issue: 'S1000D Iss 4.2',
    applic: 'BLOCK 20',
    title: 'Degrado AFCS / Trim Runaway (Block 20)',
    subtitle: 'Isolamento attuatori trim e passaggio a controllo manuale',
    callouts: [
      { type: 'caution', text: 'Premere il pulsante TRIM REL sul ciclico per neutralizzare immediatamente eventuali forze residue.' }
    ],
    steps: [
      { id: 's1', challenge: 'Pulsante Ciclico TRIM REL', response: 'PREMERE E MANTENERE' },
      { id: 's2', challenge: 'Interruttore ATT / TRIM Master', response: 'OFF' },
      { id: 's3', challenge: 'Canale SAS Operativo', response: 'VERIFICARE STABILITÀ' }
    ],
    branches: []
  },

  // PRESTAZIONI
  {
    id: 'dm-perf-01',
    section: 'PERF',
    dmc: 'DMC-1CL-A-40-10-00-00A-051A-A',
    sns: 'SNS 40 - PERFORMANCE',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Calcolo Peso Massimo Decollo (MTOW) & Hover IGE',
    subtitle: 'Verifica margini di potenza in funzione di quota densità e OAT',
    callouts: [
      { type: 'note', text: 'Valori validi con vento calmo su superficie pavimentata livellata.' }
    ],
    steps: [
      { id: 's1', challenge: 'Peso Massimo Strutturale (MTOW SL ISA)', response: '4.800 KG' },
      { id: 's2', challenge: 'Margine Coppia Hover IGE (5 ft)', response: 'ALMENO 8 % SOTTO LIMITE' },
      { id: 's3', challenge: 'Riduzione Carico a 4.000 ft / +25 °C', response: '-240 KG SU MTOW' }
    ],
    branches: []
  },
  {
    id: 'dm-perf-02',
    section: 'PERF',
    dmc: 'DMC-1CL-A-40-20-00-00A-052A-A',
    sns: 'SNS 40 - PERFORMANCE',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Pianificazione Consumo Carburante & Autonomia',
    subtitle: 'Flussi orari in crociera economica e riserva finale',
    callouts: [
      { type: 'caution', text: 'Pianificare sempre una riserva finale minima di 20 minuti a regime di attesa (70 KIAS).' }
    ],
    steps: [
      { id: 's1', challenge: 'Flusso Crociera Rapida (140 KIAS)', response: '245 KG/H' },
      { id: 's2', challenge: 'Flusso Crociera Economica (120 KIAS)', response: '205 KG/H' },
      { id: 's3', challenge: 'Riserva Finale Obbligatoria (20 min)', response: '65 KG' }
    ],
    branches: []
  },
  {
    id: 'dm-perf-03',
    section: 'PERF',
    dmc: 'DMC-1CL-A-40-30-00-00A-053A-A',
    sns: 'SNS 40 - PERFORMANCE',
    issue: 'S1000D Iss 4.2',
    applic: 'ALL',
    title: 'Tabella Velocità Salita & Rateo (VROC)',
    subtitle: 'Profili di salita bimotore e monomotore (OEI)',
    callouts: [
      { type: 'note', text: 'In configurazione OEI adottare 65 KIAS per massimizzare l\'angolo di salita.' }
    ],
    steps: [
      { id: 's1', challenge: 'Rateo Salita AEO (75 KIAS, MCP, SL)', response: '1.650 FT/MIN' },
      { id: 's2', challenge: 'Rateo Salita OEI (65 KIAS, OEI Cont, SL)', response: '420 FT/MIN' },
      { id: 's3', challenge: 'Quota Tangenza Pratica AEO', response: '18.500 FT' }
    ],
    branches: []
  }
];

const state = {
  theme: 'night',          // 'day' | 'night' | 'nvg'
  hand: 'right',           // 'right' | 'left'
  applic: 'ALL',           // 'ALL' | 'BLOCK 10' | 'BLOCK 20'
  activeSection: 'GEN',
  viewMode: 'list',        // 'list' | 'detail'
  activeDmId: null,
  returnDmId: null,
  dms: JSON.parse(JSON.stringify(INITIAL_DMS)),
  checkedSteps: {},        // { "dmId:stepId": true }
  activeBranches: {},      // { "dmId:branchId": true }
  resetArmed: false,
  resetTimer: null,
  adminUnlocked: false
};

function getFilteredDms(sectionId) {
  return state.dms.filter(dm => {
    const matchSec = !sectionId || dm.section === sectionId;
    const matchApp = state.applic === 'ALL' || dm.applic === 'ALL' || dm.applic === state.applic;
    return matchSec && matchApp;
  });
}

function getAllFilteredDms() {
  return getFilteredDms(null);
}

function isStepChecked(dmId, stepId) {
  return !!state.checkedSteps[dmId + ':' + stepId];
}

function getDmProgress(dm) {
  let total = dm.steps.length;
  let done = dm.steps.filter(s => isStepChecked(dm.id, s.id)).length;
  (dm.branches || []).forEach(b => {
    if (state.activeBranches[dm.id + ':' + b.id]) {
      total += b.steps.length;
      done += b.steps.filter(s => isStepChecked(dm.id, s.id)).length;
    }
  });
  return { done, total, complete: total > 0 && done === total };
}

function setTheme(theme) {
  state.theme = theme;
  document.body.classList.remove('theme-day', 'theme-night', 'theme-nvg');
  document.body.classList.add('theme-' + theme);
  render();
}

function toggleHand() {
  state.hand = state.hand === 'right' ? 'left' : 'right';
  render();
}

function cycleApplic() {
  const order = ['ALL', 'BLOCK 10', 'BLOCK 20'];
  const idx = order.indexOf(state.applic);
  state.applic = order[(idx + 1) % order.length];
  if (state.viewMode === 'detail') {
    const visible = getAllFilteredDms();
    if (!visible.some(d => d.id === state.activeDmId)) {
      state.viewMode = 'list';
      state.activeDmId = null;
    }
  }
  render();
}

function selectSection(sectionId) {
  state.activeSection = sectionId;
  state.viewMode = 'list';
  state.activeDmId = null;
  state.returnDmId = null;
  disarmReset();
  render();
  const panel = document.getElementById('mainPanel');
  if (panel) panel.scrollTop = 0;
}

function openDm(dmId, fromDmId = null) {
  const dm = state.dms.find(d => d.id === dmId);
  if (!dm) return;
  state.activeSection = dm.section;
  state.activeDmId = dm.id;
  state.viewMode = 'detail';
  if (fromDmId) {
    state.returnDmId = fromDmId;
  }
  disarmReset();
  render();
  const panel = document.getElementById('mainPanel');
  if (panel) panel.scrollTop = 0;
}

function backToSectionList() {
  state.viewMode = 'list';
  state.activeDmId = null;
  state.returnDmId = null;
  disarmReset();
  render();
}

function stepSequential(delta) {
  const list = getFilteredDms(state.activeSection);
  if (!list.length) return;
  if (state.viewMode === 'list' || !state.activeDmId) {
    openDm(list[0].id);
    return;
  }
  const idx = list.findIndex(d => d.id === state.activeDmId);
  const nextIdx = (idx + delta + list.length) % list.length;
  openDm(list[nextIdx].id);
}

function handleResetClick() {
  if (!state.resetArmed) {
    state.resetArmed = true;
    renderToolbar();
    clearTimeout(state.resetTimer);
    state.resetTimer = setTimeout(() => {
      disarmReset();
    }, 3000);
    return;
  }
  // Conferma secondo tap
  if (state.viewMode === 'detail' && state.activeDmId) {
    clearDmChecks(state.activeDmId);
  } else {
    getFilteredDms(state.activeSection).forEach(dm => clearDmChecks(dm.id));
  }
  disarmReset();
  render();
}

function disarmReset() {
  state.resetArmed = false;
  clearTimeout(state.resetTimer);
  renderToolbar();
}

function clearDmChecks(dmId) {
  Object.keys(state.checkedSteps).forEach(k => {
    if (k.startsWith(dmId + ':')) delete state.checkedSteps[k];
  });
  Object.keys(state.activeBranches).forEach(k => {
    if (k.startsWith(dmId + ':')) delete state.activeBranches[k];
  });
}

function toggleStep(dmId, stepId) {
  const key = dmId + ':' + stepId;
  if (state.checkedSteps[key]) {
    delete state.checkedSteps[key];
  } else {
    state.checkedSteps[key] = true;
  }
  render();
}

function toggleBranch(dmId, branchId) {
  const key = dmId + ':' + branchId;
  state.activeBranches[key] = !state.activeBranches[key];
  render();
}

function renderToolbar() {
  const tb = document.getElementById('toolbar');
  if (!tb) return;
  const list = getFilteredDms(state.activeSection);
  const canBack = state.viewMode === 'detail';
  const resetLabel = state.resetArmed ? 'CONFERMA RESET' : 'RESET';

  tb.innerHTML = `
    <div class="toolbar-row">
      <div class="brand-badge">
        <span class="brand-pill">1CL</span>
        <span>ELECTRONIC CHECKLIST</span>
      </div>
      <div class="tb-group">
        <button class="tb-btn ${state.theme === 'day' ? 'active' : ''}" data-action="theme" data-val="day">DAY</button>
        <button class="tb-btn ${state.theme === 'night' ? 'active' : ''}" data-action="theme" data-val="night">NIGHT</button>
        <button class="tb-btn ${state.theme === 'nvg' ? 'active' : ''}" data-action="theme" data-val="nvg">NVG</button>
      </div>
      <div class="tb-group">
        <button class="tb-btn" data-action="applic">APPLIC: ${state.applic}</button>
        <button class="tb-btn" data-action="hand">${state.hand === 'right' ? 'MANO DX' : 'MANO SX'}</button>
        <button class="tb-btn" data-action="open-index">INDICE</button>
        <button class="tb-btn" data-action="open-admin">ADMIN</button>
      </div>
    </div>
    <div class="toolbar-row">
      <div class="tb-group">
        <button class="tb-btn ${canBack ? 'active' : ''}" data-action="back-list" ${canBack ? '' : 'disabled'}>◀ ELENCO SEZIONE</button>
        ${state.returnDmId ? `<button class="tb-btn active" data-action="return-ref">↩ RITORNA</button>` : ''}
      </div>
      <div class="tb-group">
        <button class="tb-btn" data-action="prev-dm" ${list.length ? '' : 'disabled'}>◀ PROC PREC</button>
        <button class="tb-btn" data-action="next-dm" ${list.length ? '' : 'disabled'}>PROC SUCC ▶</button>
        <button class="tb-btn ${state.resetArmed ? 'danger-arm' : ''}" data-action="reset">${resetLabel}</button>
      </div>
    </div>
  `;
}

function renderFincatura() {
  const rail = document.getElementById('fincaturaRail');
  if (!rail) return;
  rail.innerHTML = SECTIONS.map(sec => {
    const active = sec.id === state.activeSection ? 'active' : '';
    return `
      <button class="finc-tab ${active}" data-section="${sec.id}" title="${sec.title}">
        <span class="finc-tab-dot" style="background:${sec.color};"></span>
        <span class="finc-tab-label">${sec.label}</span>
      </button>
    `;
  }).join('');
}

function renderMainPanel() {
  const panel = document.getElementById('mainPanel');
  if (!panel) return;

  if (state.viewMode === 'detail' && state.activeDmId) {
    const dm = state.dms.find(d => d.id === state.activeDmId);
    if (!dm) {
      state.viewMode = 'list';
      renderMainPanel();
      return;
    }
    const prog = getDmProgress(dm);
    const calloutsHtml = (dm.callouts || []).map(c => `
      <div class="callout ${c.type}">
        <div class="callout-title">${c.type.toUpperCase()}</div>
        <div>${c.text}</div>
      </div>
    `).join('');

    const stepsHtml = dm.steps.map(st => {
      const checked = isStepChecked(dm.id, st.id);
      return `
        <div class="step-row ${checked ? 'checked' : ''}" data-dm-id="${dm.id}" data-step-id="${st.id}">
          <div class="step-check">${checked ? '✓' : ''}</div>
          <div class="step-body">
            <span class="step-challenge">${st.challenge}</span>
            <span class="step-dots"></span>
            <span class="step-response">${st.response}</span>
          </div>
        </div>
      `;
    }).join('');

    const branchesHtml = (dm.branches || []).map(br => {
      const isOpen = !!state.activeBranches[dm.id + ':' + br.id];
      const subSteps = isOpen ? br.steps.map(st => {
        const checked = isStepChecked(dm.id, st.id);
        return `
          <div class="step-row ${checked ? 'checked' : ''}" data-dm-id="${dm.id}" data-step-id="${st.id}">
            <div class="step-check">${checked ? '✓' : ''}</div>
            <div class="step-body">
              <span class="step-challenge">${st.challenge}</span>
              <span class="step-dots"></span>
              <span class="step-response">${st.response}</span>
            </div>
          </div>
        `;
      }).join('') : '';

      const refBtn = (isOpen && br.refDmId) ? `
        <button class="ref-jump-btn" data-jump-dm="${br.refDmId}" data-from-dm="${dm.id}">
          ↪ ${br.refLabel || 'Apri Procedura Collegata'}
        </button>
      ` : '';

      return `
        <div class="cond-box">
          <div class="cond-header">
            <span class="cond-if">IF: ${br.condition}</span>
            <button class="cond-toggle-btn ${isOpen ? 'active' : ''}" data-branch-dm="${dm.id}" data-branch-id="${br.id}">
              ${isOpen ? 'THEN ATTIVO (NASCONDI)' : 'ATTIVA RAMO THEN'}
            </button>
          </div>
          ${isOpen ? `<div class="cond-then">${subSteps}${refBtn}</div>` : ''}
        </div>
      `;
    }).join('');

    panel.innerHTML = `
      <div class="dm-header-box">
        <div class="dm-header-top">
          <span class="dm-card-code">${dm.dmc}</span>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="badge-applic">${dm.issue}</span>
            <span class="badge-applic">${dm.applic}</span>
            <span class="dm-progress-pill ${prog.complete ? 'done' : ''}">${prog.done}/${prog.total}</span>
          </div>
        </div>
        <div class="dm-detail-title">${dm.title}</div>
        <div class="dm-detail-sub">${dm.sns} — ${dm.subtitle}</div>
      </div>
      ${calloutsHtml}
      ${stepsHtml}
      ${branchesHtml}
    `;
    return;
  }

  // VISTA ELENCO DATA MODULES DELLA SEZIONE ATTIVA
  const secObj = SECTIONS.find(s => s.id === state.activeSection) || SECTIONS[0];
  const dms = getFilteredDms(secObj.id);

  const cardsHtml = dms.length ? dms.map(dm => {
    const prog = getDmProgress(dm);
    return `
      <div class="dm-card ${prog.complete ? 'completed' : ''}" data-open-dm="${dm.id}">
        <div style="min-width:0;flex:1;">
          <div class="dm-card-code">${dm.dmc}</div>
          <div class="dm-card-title">${dm.title}</div>
          <div class="dm-card-meta">
            <span>${dm.sns}</span>
            <span class="badge-applic">${dm.applic}</span>
            <span>${dm.issue}</span>
          </div>
        </div>
        <div class="dm-progress-pill ${prog.complete ? 'done' : ''}">
          ${prog.complete ? '✓ ' : ''}${prog.done}/${prog.total}
        </div>
      </div>
    `;
  }).join('') : `<div class="callout note">Nessun Data Module disponibile per il filtro APPLIC selezionato (${state.applic}).</div>`;

  panel.innerHTML = `
    <div class="section-banner">
      <div>
        <div class="section-title" style="color:${secObj.color};">${secObj.title}</div>
        <div class="section-sub">Sezione ${secObj.id} • ${dms.length} Data Module disponibili • Tocca una procedura per aprirla</div>
      </div>
    </div>
    <div class="dm-list">${cardsHtml}</div>
  `;
}

function renderIndexModal() {
  const body = document.getElementById('indexModalBody');
  if (!body) return;
  body.innerHTML = SECTIONS.map(sec => {
    const list = getFilteredDms(sec.id);
    const items = list.map(dm => `
      <div class="dm-card" data-open-dm="${dm.id}" data-close-modal="indexModal" style="padding:8px 10px;">
        <div>
          <div class="dm-card-code">${dm.dmc}</div>
          <div class="dm-card-title" style="font-size:13px;">${dm.title}</div>
        </div>
        <span class="badge-applic">${dm.applic}</span>
      </div>
    `).join('');
    return `
      <div>
        <div style="font-weight:800;font-size:13px;color:${sec.color};margin-bottom:6px;">${sec.label} — ${sec.title}</div>
        <div style="display:flex;flex-direction:column;gap:6px;">${items || '<div style="font-size:12px;color:var(--text-secondary);">Nessun DM</div>'}</div>
      </div>
    `;
  }).join('');
}

function renderAdminModal() {
  const body = document.getElementById('adminModalBody');
  if (!body) return;
  if (!state.adminUnlocked) {
    body.innerHTML = `
      <div style="font-size:13px;">Inserisci il PIN Manutenzione / Avionica per accedere allo staging S1000D (PIN predefinito: <b>1234</b>).</div>
      <div style="display:flex;gap:8px;align-items:center;">
        <input id="adminPinInput" type="password" maxlength="8" placeholder="PIN" style="padding:8px 10px;border-radius:6px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-primary);font-family:var(--font-mono);font-size:14px;width:130px;">
        <button class="tb-btn active" id="adminUnlockBtn">SBLOCCA CONSOLE</button>
      </div>
      <div id="adminPinError" style="color:var(--warn-color);font-size:12px;"></div>
    `;
    return;
  }

  const sampleXml = `<dmodule>
  <identAndStatusSection>
    <dmCode modelIdentCode="1CL" systemCode="20" subSystemCode="5" assyCode="00" infoCode="145"/>
    <dmTitle><techName>EMERGENZA</techName><infoName>Avaria Avionica &amp; Display (S1000D XML Import)</infoName></dmTitle>
    <applic><displayText><simplePara>ALL</simplePara></displayText></applic>
  </identAndStatusSection>
  <content>
    <procedure>
      <preliminaryRqmts><warning><warningAndCautionPara>Verificare i parametri backup su strumento integrato IESI.</warningAndCautionPara></warning></preliminaryRqmts>
      <mainProcedure>
        <proceduralStep><para>Luminosità IESI Backup — REGOLARE</para></proceduralStep>
        <proceduralStep><para>Selettore Sorgente Dati Aria — ADC 2 / STBY</para></proceduralStep>
        <proceduralStep><para>Rotta &amp; Orizzonte Artificiale — CONFERMATI</para></proceduralStep>
      </mainProcedure>
    </procedure>
  </content>
</dmodule>`;

  body.innerHTML = `
    <div style="font-size:12px;color:var(--text-secondary);">
      Carica o incolla un Data Module XML S1000D (Issue 3.0 o 4.2) per aggiungerlo immediatamente alla pubblicazione attiva.
    </div>
    <select id="adminTargetSec" style="padding:7px 10px;border-radius:6px;background:var(--bg-main);color:var(--text-primary);border:1px solid var(--border-color);font-size:12px;">
      ${SECTIONS.map(s => `<option value="${s.id}">Sezione destinazione: ${s.label}</option>`).join('')}
    </select>
    <textarea id="adminXmlArea" class="admin-textarea">${sampleXml}</textarea>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="tb-btn active" id="adminImportXmlBtn">IMPORTA XML S1000D</button>
      <button class="tb-btn" id="adminResetDbBtn">RIPRISTINA PACCHETTO ORIGINALE</button>
    </div>
    <div id="adminStatusMsg" style="font-size:12px;color:var(--ok-color);"></div>
  `;
}

function importS1000dXml(xmlString, targetSection) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlString, 'application/xml');
  if (doc.querySelector('parsererror')) {
    throw new Error('XML S1000D non valido.');
  }
  const dmCodeEl = doc.querySelector('dmCode');
  const dmc = dmCodeEl
    ? `DMC-${dmCodeEl.getAttribute('modelIdentCode') || '1CL'}-A-${dmCodeEl.getAttribute('systemCode') || '00'}-${dmCodeEl.getAttribute('subSystemCode') || '0'}0-${dmCodeEl.getAttribute('assyCode') || '00'}-00A-${dmCodeEl.getAttribute('infoCode') || '040'}A-A`
    : 'DMC-1CL-A-99-00-00-00A-040A-A';
  const infoName = doc.querySelector('infoName')?.textContent?.trim() || 'Nuovo Data Module S1000D';
  const techName = doc.querySelector('techName')?.textContent?.trim() || 'S1000D IMPORT';
  const applic = doc.querySelector('applic simplePara')?.textContent?.trim() || 'ALL';

  const callouts = [];
  doc.querySelectorAll('warning warningAndCautionPara, warning para').forEach(el => {
    callouts.push({ type: 'warning', text: el.textContent.trim() });
  });
  doc.querySelectorAll('caution warningAndCautionPara, caution para').forEach(el => {
    callouts.push({ type: 'caution', text: el.textContent.trim() });
  });

  const steps = [];
  doc.querySelectorAll('mainProcedure proceduralStep > para').forEach((el, idx) => {
    const raw = el.textContent.trim();
    const parts = raw.split(/—|--|:/);
    steps.push({
      id: 'xml-s-' + (idx + 1),
      challenge: (parts[0] || raw).trim(),
      response: (parts[1] || 'ESEGUITO').trim()
    });
  });

  if (!steps.length) {
    steps.push({ id: 'xml-s-1', challenge: 'Verifica Procedura Importata', response: 'COMPLETATO' });
  }

  const newDm = {
    id: 'dm-custom-' + Date.now(),
    section: targetSection || 'EMERG',
    dmc,
    sns: techName,
    issue: 'S1000D XML Live',
    applic,
    title: infoName,
    subtitle: 'Data Module importato tramite Console Admin',
    callouts,
    steps,
    branches: []
  };

  state.dms.unshift(newDm);
  return newDm;
}

function render() {
  const ws = document.getElementById('workspace');
  if (ws) {
    ws.classList.toggle('left-hand', state.hand === 'left');
  }
  renderToolbar();
  renderFincatura();
  renderMainPanel();
}

document.addEventListener('DOMContentLoaded', () => {
  setTheme('night');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (btn) {
      const action = btn.getAttribute('data-action');
      if (action === 'theme') setTheme(btn.getAttribute('data-val'));
      else if (action === 'hand') toggleHand();
      else if (action === 'applic') cycleApplic();
      else if (action === 'back-list') backToSectionList();
      else if (action === 'return-ref' && state.returnDmId) {
        const ret = state.returnDmId;
        state.returnDmId = null;
        openDm(ret);
      }
      else if (action === 'prev-dm') stepSequential(-1);
      else if (action === 'next-dm') stepSequential(1);
      else if (action === 'reset') handleResetClick();
      else if (action === 'open-index') {
        renderIndexModal();
        document.getElementById('indexModal').classList.add('open');
      }
      else if (action === 'open-admin') {
        renderAdminModal();
        document.getElementById('adminModal').classList.add('open');
      }
      else if (action === 'close-modal') {
        const id = btn.getAttribute('data-target');
        if (id) document.getElementById(id).classList.remove('open');
      }
      return;
    }

    const tab = e.target.closest('[data-section]');
    if (tab) {
      selectSection(tab.getAttribute('data-section'));
      return;
    }

    const openCard = e.target.closest('[data-open-dm]');
    if (openCard) {
      const closeId = openCard.getAttribute('data-close-modal');
      if (closeId) document.getElementById(closeId).classList.remove('open');
      openDm(openCard.getAttribute('data-open-dm'));
      return;
    }

    const stepEl = e.target.closest('[data-step-id]');
    if (stepEl) {
      toggleStep(stepEl.getAttribute('data-dm-id'), stepEl.getAttribute('data-step-id'));
      return;
    }

    const branchBtn = e.target.closest('[data-branch-id]');
    if (branchBtn) {
      toggleBranch(branchBtn.getAttribute('data-branch-dm'), branchBtn.getAttribute('data-branch-id'));
      return;
    }

    const jumpBtn = e.target.closest('[data-jump-dm]');
    if (jumpBtn) {
      openDm(jumpBtn.getAttribute('data-jump-dm'), jumpBtn.getAttribute('data-from-dm'));
      return;
    }

    if (e.target.id === 'adminUnlockBtn') {
      const pin = document.getElementById('adminPinInput')?.value || '';
      if (pin === '1234') {
        state.adminUnlocked = true;
        renderAdminModal();
      } else {
        document.getElementById('adminPinError').textContent = 'PIN errato. Usa 1234.';
      }
      return;
    }

    if (e.target.id === 'adminImportXmlBtn') {
      try {
        const xml = document.getElementById('adminXmlArea').value;
        const sec = document.getElementById('adminTargetSec').value;
        const created = importS1000dXml(xml, sec);
        document.getElementById('adminStatusMsg').textContent = 'Importato: ' + created.title;
        render();
      } catch (err) {
        document.getElementById('adminStatusMsg').style.color = 'var(--warn-color)';
        document.getElementById('adminStatusMsg').textContent = err.message;
      }
      return;
    }

    if (e.target.id === 'adminResetDbBtn') {
      state.dms = JSON.parse(JSON.stringify(INITIAL_DMS));
      state.checkedSteps = {};
      state.activeBranches = {};
      selectSection('GEN');
      document.getElementById('adminStatusMsg').textContent = 'Database S1000D ripristinato.';
    }
  });
});
