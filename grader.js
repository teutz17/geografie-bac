(function () {
  'use strict';

  function normalizeRo(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .trim()
      .toLowerCase()
      .replace(/[ăâ]/g, 'a')
      .replace(/[î]/g, 'i')
      .replace(/[șş]/g, 's')
      .replace(/[țţ]/g, 't')
      .replace(/['"`„”«»]/g, '')
      .replace(/[-–—]/g, ' ')
      .replace(/[.,;:!?()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stemRo(word) {
    let w = normalizeRo(word).replace(/\s+/g, '');
    if (w.length <= 4) return w;
    const suffixes = [
      'urilor', 'elor', 'ilor', 'ului', 'atia', 'atie', 'atii', 'area', 'erea', 'irea',
      'eaza', 'este', 'esc', 'uri', 'lor', 'iei', 'ele', 'ile', 'ate', 'ite',
      'are', 'ere', 'ire', 'oasa', 'oase', 'ul', 'le', 'ea', 'ii', 'ei', 'ai', 'al',
      'ar', 'at', 'it', 'ut', 'os', 'a', 'e', 'i', 'u'
    ];
    for (let i = 0; i < suffixes.length; i++) {
      const suf = suffixes[i];
      if (w.length - suf.length >= 4 && w.endsWith(suf)) {
        w = w.slice(0, -suf.length);
        break;
      }
    }
    if (w.length >= 6 && (w.endsWith('at') || w.endsWith('ic') || w.endsWith('al'))) {
      w = w.slice(0, -2);
    }
    return w;
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[a.length][b.length];
  }

  function stripGeoPrefixes(norm) {
    return norm
      .replace(/^(numarul|nr|statul|orasul capitala|orasul|capitala|raul|fluviul|lacul|muntii|podisul|campia|depresiunea|dealurile|subcarpatii|grupa|subunitatea|unitatea|republica)\s+/g, '')
      .trim();
  }

  const GEO_SYNONYM_GROUPS = [
    ['regatul unit', 'regatul unit al marii britanii si irlandei de nord', 'marea britanie', 'uk', 'anglia'],
    ['olanda', 'tarile de jos', 'netherlands', 'nederland'],
    ['cehia', 'republica ceha'],
    ['moldova', 'republica moldova'],
    ['macedonia', 'macedonia de nord', 'republica macedonia de nord'],
    ['bosnia', 'bosnia si hertegovina'],
    ['rusia', 'federatia rusa'],
    ['campia moldovei', 'campia jijiei'],
    ['podisul transilvaniei', 'depresiunea colinara a transilvaniei'],
    ['carpatii orientali', 'orientali'],
    ['carpatii meridionali', 'meridionali'],
    ['carpatii occidentali', 'occidentali'],
    ['subcarpatii moldovei', 'subcarpatii moldoveni'],
    ['subcarpatii curburii', 'subcarpatii de curbura'],
    ['subcarpatii getici', 'subcarpatii olteniei'],
    ['pusta', 'stepa', 'silvostepa'],
    ['paduri de foioase', 'foioase'],
    ['paduri de conifere', 'conifere', 'taiga']
  ];

  function areGeoSynonyms(aNorm, bNorm) {
    for (let i = 0; i < GEO_SYNONYM_GROUPS.length; i++) {
      const grp = GEO_SYNONYM_GROUPS[i];
      if (grp.includes(aNorm) && grp.includes(bNorm)) return true;
    }
    return false;
  }

  function parseNumber(str) {
    if (str === null || str === undefined) return null;
    const cleaned = String(str).trim().replace(/\s+/g, '').replace(/,/g, '.');
    const m = cleaned.match(/[-+]?\d+(?:\.\d+)?/);
    if (!m) return null;
    const val = parseFloat(m[0]);
    return Number.isFinite(val) ? val : null;
  }

  function checkShortText(userRaw, acceptedAnswers, numericRange) {
    const raw = (userRaw || '').trim();
    if (!raw) return false;

    if (Array.isArray(numericRange) && numericRange.length === 2) {
      const num = parseNumber(raw);
      if (num !== null) {
        const min = Math.min(numericRange[0], numericRange[1]) - 0.001;
        const max = Math.max(numericRange[0], numericRange[1]) + 0.001;
        if (num >= min && num <= max) return true;
      }
    }

    const userNorm = normalizeRo(raw);
    const userStripped = stripGeoPrefixes(userNorm);
    const answers = Array.isArray(acceptedAnswers) ? acceptedAnswers : [];

    for (let i = 0; i < answers.length; i++) {
      const accRaw = String(answers[i] || '');
      const accNorm = normalizeRo(accRaw);
      const accStripped = stripGeoPrefixes(accNorm);
      if (!accNorm) continue;

      if (
        userNorm === accNorm ||
        userStripped === accNorm ||
        userNorm === accStripped ||
        userStripped === accStripped ||
        areGeoSynonyms(userNorm, accNorm) ||
        areGeoSynonyms(userStripped, accStripped)
      ) {
        return true;
      }

      if (/^[a-z0-9]{1,2}$/.test(accNorm)) {
        const cleanedChoice = userNorm.replace(/^(numarul|nr|litera|statul|raul|orasul|unitatea|subunitatea)\s+/g, '').trim();
        if (cleanedChoice === accNorm) return true;
      }

      const parts = userNorm.split(/\s+/);
      if (parts.length >= 2 && /^\d+$/.test(parts[0])) {
        const withoutLeadingNum = parts.slice(1).join(' ');
        if (
          withoutLeadingNum === accNorm ||
          stripGeoPrefixes(withoutLeadingNum) === accStripped ||
          areGeoSynonyms(withoutLeadingNum, accNorm)
        ) {
          return true;
        }
      }

      if (accNorm.length >= 6 && userNorm.length >= 5 && !/^\d+$/.test(accNorm)) {
        if (levenshtein(userNorm, accNorm) <= 1 || levenshtein(userStripped, accStripped) <= 1) {
          return true;
        }
      }
    }

    return false;
  }

  function snapToStep(value, item) {
    const steps = Array.isArray(item.pointSteps) && item.pointSteps.length
      ? item.pointSteps
      : Array.from({ length: item.points + 1 }, (_, i) => i);
    const num = Number(value);
    if (!Number.isFinite(num)) return steps[0];
    const clamped = Math.max(0, Math.min(item.points, num));
    let best = steps[0];
    let bestDiff = Math.abs(clamped - best);
    for (let i = 1; i < steps.length; i++) {
      const d = Math.abs(clamped - steps[i]);
      if (d < bestDiff) {
        best = steps[i];
        bestDiff = d;
      }
    }
    return best;
  }

  // ==================== SEMANTIC CONCEPT & CONTRADICTION ENGINE ====================
  const STOP_WORDS = new Set([
    'este', 'sunt', 'care', 'pentru', 'intre', 'dintre', 'prin', 'acest', 'acesta', 'aceasta',
    'aceste', 'fiind', 'unde', 'peste', 'sub', 'mai', 'mult', 'fata', 'comparativ', 'statul',
    'marcat', 'harta', 'numarul', 'litera', 'acorda', 'puncte', 'punct', 'raspuns', 'corect',
    'partial', 'incomplet', 'exemplu', 'situatia', 'candidatul', 'precizeaza', 'prezenta',
    'complet', 'explicatia', 'doar', 'fara', 'insa', 'cate', 'fiecare', 'deosebire', 'deosebiri',
    'subunitatea', 'unitatea', 'altele', 'decat', 'numai', 'daca', 'separat', 'jumatate',
    'deoarece', 'cauza', 'determina', 'exista', 'afla', 'gaseste', 'regiun', 'regiune', 'zona',
    'lipsa', 'lipsesc', 'lipseste', 'din', 'cauza', 'datorita', 'faptului', 'orasul', 'capitala',
    'europa', 'romania', 'european', 'europeana', 'state', 'tari', 'tara', 'anul', 'anii',
    'in', 'la', 'de', 'cu', 'pe', 'si', 'sau', 'dar', 'iar', 'cat', 'cel', 'cea', 'cei',
    'cele', 'un', 'una', 'unui', 'unei', 'ale', 'lui', 'lor', 'sale', 'fost', 'poate', 'fi',
    'clima', 'climat', 'climatul', 'climatului', 'relief', 'relieful', 'reliefului'
  ]);

  const NONSENSE_PATTERNS = [
    /^(nu stiu|habar n am|habar nu am|nimic|nush|idk|test|asdf|qwer|aaaa+|xxxx+|\.\.\.|---|\?+)$/i
  ];

  // Mutually exclusive geographic categories: if reference expects one category and student names a DIFFERENT one -> FALSE (0p)!
  const EXCLUSIVE_GROUPS = [
    {
      name: 'climate_type',
      buckets: [
        ['subpolar', 'polar', 'tundra', 'arctic', 'permafrost'],
        ['mediteranean', 'subtropical', 'maquis', 'garriga', 'frigana'],
        ['temperat oceanic', 'oceanic', 'maritim'],
        ['temperat continental', 'continental', 'stepic', 'arid', 'semiarid', 'desertic', 'desert'],
        ['tropical', 'ecuatorial', 'musonic', 'savana']
      ]
    },
    {
      name: 'genetic_relief',
      buckets: [
        ['vulcanic', 'vulcan', 'crater', 'con vulcanic', 'lava', 'bazalt', 'andezit'],
        ['glaciar', 'ghetar', 'circ glaciar', 'vale glaciara', 'morena', 'calota'],
        ['carstic', 'calcar', 'pester', 'chei', 'dolin', 'polie', 'aven'],
        ['eolian', 'dune', 'nisip', 'vant'],
        ['litoral', 'faleza', 'plaja', 'cordon litoral', 'laguna']
      ]
    },
    {
      name: 'temp_polarity',
      buckets: [
        ['temperaturi scazute', 'temperaturi mici', 'temperaturi reduse', 'clima rece', 'climat rece', 'frig', 'ger', 'inghet'],
        ['temperaturi ridicate', 'temperaturi mari', 'clima calda', 'climat cald', 'caldura', 'canicul', 'fierbint']
      ]
    },
    {
      name: 'precip_polarity',
      buckets: [
        ['precipitatii bogate', 'precipitatii mari', 'precipitatii abundente', 'precipitatii ridicate', 'ploi abundente', 'umiditate mare', 'umed'],
        ['precipitatii reduse', 'precipitatii scazute', 'precipitatii putine', 'secet', 'arid', 'uscat']
      ]
    },
    {
      name: 'natality_polarity',
      buckets: [
        ['natalitate scazuta', 'scaderea natalitatii', 'natalitate redusa', 'nasteri putine', 'spor natural negativ', 'imbatranir'],
        ['natalitate ridicata', 'cresterea natalitatii', 'natalitate mare', 'multe nasteri', 'spor natural pozitiv']
      ]
    }
  ];

  // Semantic equivalence clusters: if ANY term in a cluster is in barem/model, ANY other term in the same cluster counts as a valid match!
  const SEMANTIC_CLUSTERS = [
    ['subpolar', 'polar', 'tundra', 'rece', 'frig', 'ger', 'temperaturi scazute', 'temperaturi mici', 'temperaturi reduse', 'latitudine mare', 'nord', 'cercul polar', 'permafrost', 'calota', 'ghetar', 'vanturi puternice', 'vanturi polare', 'soluri subtiri', 'soluri inghetate'],
    ['glaciar', 'ghetar', 'gheata', 'cuaternar', 'circ', 'eroziune glaciara', 'topirea ghetii', 'altitudini mari', 'munti inalti', 'alpi', 'carpati'],
    ['vulcanic', 'vulcan', 'crater', 'con', 'erupti', 'magma', 'lava', 'roci vulcanice', 'andezit', 'bazalt'],
    ['carstic', 'calcar', 'dizolvar', 'pester', 'chei', 'dolin', 'roci solubile'],
    ['vanturile de vest', 'influente oceanice', 'mase de aer umede', 'atlantic', 'oceanic', 'bariera orografica', 'altitudine', 'precipitatii bogate', 'precipitatii mari', 'ploi frecvente', 'umiditate'],
    ['mediteranean', 'subtropical', 'veri calde', 'veri secetoase', 'ierni blande', 'ierni ploioase', 'maquis', 'maslin', 'citrice', 'latitudine sudica'],
    ['continental', 'amplitudine termica mare', 'veri calde', 'ierni reci', 'ierni geroase', 'crivat', 'precipitatii reduse', 'departarea de ocean', 'stepa'],
    ['energie solara', 'radiatie solara', 'insolatie', 'soare', 'nebulozitate', 'nori', 'latitudine mare', 'zi scurta', 'lumina', 'iarna lunga'],
    ['energie eoliana', 'vant', 'vanturi de vest', 'curenti de aer', 'investitii', 'tehnologie', 'politici', 'regenerabil', 'ecologic', 'mediu', 'reducerea emisiilor'],
    ['natalitate scazuta', 'scaderea natalitatii', 'nasteri', 'planificare familiala', 'cariera', 'emancipar', 'emigrare', 'migratie', 'plecarea tinerilor', 'costul vietii', 'nivel de trai', 'economi', 'urbanizare', 'casatorie', 'imbatranire', 'spor natural'],
    ['transport naval', 'maritim', 'fluvial', 'nave', 'vapor', 'port', 'costuri reduse', 'cost mic', 'ieftin', 'volum mare', 'cantitati mari', 'capacitate mare', 'marfuri voluminoase', 'lent', 'viteza mica', 'viteza redusa', 'durata mare', 'timp lung', 'conditii naturale', 'meteo', 'inghet', 'furtuni', 'ceata', 'dependenta de clima', 'poluare'],
    ['transport feroviar', 'tren', 'cale ferata', 'relief', 'munti', 'accesibil', 'costuri', 'ecologic', 'electrificat', 'capacitate mare', 'siguranta', 'rapid'],
    ['transport rutier', 'sosele', 'autostrazi', 'masini', 'camioane', 'flexibil', 'usa in usa', 'poluare', 'aglomerare', 'trafic', 'accidente', 'costuri'],
    ['transport aerian', 'avion', 'aeroport', 'rapid', 'viteza mare', 'distante mari', 'scump', 'costuri ridicate', 'capacitate redusa', 'poluare', 'conditii meteo']
  ];

  // Check if student's answer contains a direct contradiction against barem + modelAnswer
  function hasGeographicContradiction(userNorm, refNorm) {
    for (let g = 0; g < EXCLUSIVE_GROUPS.length; g++) {
      const grp = EXCLUSIVE_GROUPS[g];
      const refBuckets = new Set();
      const userBuckets = new Set();

      grp.buckets.forEach((terms, idx) => {
        for (let i = 0; i < terms.length; i++) {
          if (refNorm.includes(terms[i])) refBuckets.add(idx);
          if (userNorm.includes(terms[i])) userBuckets.add(idx);
        }
      });

      // Only enforce contradiction when the reference clearly specifies 1 bucket (not a comparison of 2 different buckets!)
      if (refBuckets.size === 1 && userBuckets.size > 0) {
        const expectedBucket = Array.from(refBuckets)[0];
        // If student named a bucket that is NOT the expected bucket (and did NOT name the expected bucket) -> CONTRADICTION!
        if (!userBuckets.has(expectedBucket)) {
          return true;
        }
      }
    }
    return false;
  }

  // Domain concept dictionaries for comparisons (I.D climate, II.D relief)
  const CLIMATE_DIMENSIONS = {
    tip_clima: ['temperat', 'continental', 'oceanic', 'mediteranean', 'subtropical', 'subpolar', 'polar', 'alpin', 'montan', 'tranziti', 'arid', 'semiarid', 'maritim', 'tundra', 'stepic'],
    temperaturi: ['temperatur', 'grade', 'celsius', 'ger', 'inghet', 'izoterm', 'bland', 'racoros', 'fierbint', 'cald', 'rece', 'scazut', 'ridicat', 'vara', 'iarna'],
    amplitudine: ['amplitudin', 'diferenta de temp', 'variati'],
    precipitatii: ['precipitati', 'ploi', 'ploaie', 'ninso', 'secet', 'mm', 'umiditat', 'bogat', 'redus', 'abundant', 'uscat'],
    vanturi: ['vant', 'crivat', 'austru', 'foehn', 'mistral', 'bora', 'sirocco', 'briz', 'vest', 'polar', 'alize', 'ciclon', 'anticiclon', 'mase de aer', 'bate', 'bat'],
    factori: ['latitudin', 'altitudin', 'curent', 'gulf', 'atlantic', 'ocean', 'mare', 'influen', 'continentalism', 'radiati', 'insolati', 'circulati'],
    alte: ['anotimp', 'sezon', 'ceata', 'nebuloz', 'zapad', 'ghetar', 'etaj']
  };

  const RELIEF_DIMENSIONS = {
    geneza: ['incretir', 'vulcan', 'sediment', 'eroziun', 'acumular', 'tectonic', 'orogenez', 'alpin', 'hercinic', 'scufundar', 'prabusir', 'colmatar', 'fluvial', 'glaciar', 'carstic', 'formare', 'format'],
    roci: ['roc', 'cristalin', 'sist', 'calcar', 'flis', 'vulcanic', 'andezit', 'bazalt', 'granit', 'nisip', 'pietris', 'argil', 'loess', 'marne', 'gresi', 'conglomerat', 'sedimentar', 'metamorf', 'magmat', 'dure', 'moi', 'friabil'],
    altitudini: ['altitudin', 'inalt', 'metri', 'varf', 'maxim', 'medi', 'joas', 'coborat', 'peste', 'sub'],
    tipuri_genetice: ['glaciar', 'carstic', 'vulcanic', 'structural', 'petrografic', 'fluvial', 'litoral', 'eolian', 'cuest', 'dom', 'cuta', 'cutat', 'chei', 'pester', 'circ', 'con', 'crater', 'platou', 'terasa', 'lunca', 'crov', 'duna', 'alunecar', 'ravene', 'torent'],
    morfologie: ['fragmenta', 'culm', 'vai', 'vale', 'orienta', 'paralel', 'radiar', 'trept', 'depresiun', 'pas', 'trecator', 'panta', 'versant', 'neted', 'plan', 'ondulat', 'deluros', 'muntos', 'campi', 'podis', 'deal', 'subcarpat', 'munte', 'munti', 'masiv', 'sir']
  };

  const COMPARATIVE_MARKERS = [
    'iar ', 'in timp ce', 'comparativ', 'fata de', 'pe cand', 'spre deosebire', 'in schimb',
    'decat', 'mai mare', 'mai mic', 'mai ridicat', 'mai scazut', 'mai bogat', 'mai redus',
    'mai cald', 'mai rece', 'mai umed', 'mai uscat', 'mai inalt', 'mai jos', 'mai vechi', 'mai nou',
    'mai fragmentat', 'mai neted', 'mai bland', 'mai aspru', 'vs', 'versus'
  ];

  // Valid vocabulary for geographic enumerations (resurse, obiective, unități, râuri, orașe)
  const KNOWN_RESOURCES = [
    'petrol', 'titei', 'gaze', 'gaz', 'carbune', 'carbuni', 'huila', 'lignit', 'sare', 'aur', 'argint',
    'cupru', 'fier', 'bauxita', 'uraniu', 'plumb', 'zinc', 'mangan', 'minereu', 'minereuri', 'neferoase',
    'feroase', 'roci', 'calcar', 'granit', 'marmura', 'bazalt', 'andezit', 'nisip', 'pietris', 'argila',
    'ape minerale', 'ape termale', 'geotermal', 'sulf', 'caolin', 'bentonita', 'sare gema', 'metan'
  ];

  const KNOWN_GEO_PREFIXES = [
    'muntii', 'muntele', 'podisul', 'campia', 'depresiunea', 'dealurile', 'subcarpatii', 'carpatii',
    'alpii', 'pirineii', 'apeninii', 'balcanii', 'masivul', 'kulmea', 'culmea', 'raul', 'fluviul',
    'lacul', 'delta', 'canalul', 'turnul', 'palatul', 'castelul', 'catedrala', 'biserica', 'muzeul',
    'piata', 'podul', 'poarta', 'arcul', 'colosseum', 'acropole', 'partenon', 'big ben', 'londra',
    'sagrada', 'alhambra', 'louvre', 'notre dame', 'versailles', 'prado', 'brandenburg', 'reichstag',
    'schonbrunn', 'parlament', 'kremlin', 'ermitaj', 'fontana', 'vatican', 'panteon', 'atomium',
    'manneken', 'sirena', 'nyhavn', 'hagia sofia', 'topkap', 'charles', 'praga', 'budapesta'
  ];

  function splitIntoClauses(text) {
    const rawLines = text
      .replace(/\r\n/g, '\n')
      .replace(/(?:^|\s)[1-5][\.\)]\s+/g, '\n')
      .replace(/;\s+/g, '\n')
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    const clauses = [];
    rawLines.forEach(line => {
      const sents = line.split(/\.\s+(?=[A-ZĂÂÎȘȚ0-9])/).map(s => s.trim()).filter(Boolean);
      sents.forEach(s => {
        if (s.length >= 6) clauses.push(s);
      });
    });
    return clauses;
  }

  function matchDimensions(normClause, dimMap) {
    const matched = [];
    let tokenHits = 0;
    Object.keys(dimMap).forEach(dim => {
      const kws = dimMap[dim];
      let dimHit = 0;
      for (let i = 0; i < kws.length; i++) {
        if (normClause.includes(kws[i])) dimHit++;
      }
      if (dimHit > 0) {
        matched.push(dim);
        tokenHits += dimHit;
      }
    });
    return { matched, tokenHits };
  }

  function hasComparativeStructure(normClause) {
    for (let i = 0; i < COMPARATIVE_MARKERS.length; i++) {
      if (normClause.includes(COMPARATIVE_MARKERS[i])) return true;
    }
    const nums = normClause.match(/\b(1[0-9]|2[0-5])\b/g);
    if (nums && new Set(nums).size >= 2) return true;
    return false;
  }

  function gradeComparisonItem(item, userText, isRelief) {
    const dimMap = isRelief ? RELIEF_DIMENSIONS : CLIMATE_DIMENSIONS;
    const clauses = splitIntoClauses(userText);
    if (clauses.length === 0) return 0;

    let total = 0;
    let counted = 0;

    for (let i = 0; i < clauses.length && counted < 3; i++) {
      const norm = normalizeRo(clauses[i]);
      const words = norm.split(' ').filter(Boolean);
      if (words.length < 4) continue;

      const { matched, tokenHits } = matchDimensions(norm, dimMap);
      if (matched.length === 0) continue;

      counted++;
      const isComp = hasComparativeStructure(norm);
      const hasNumbers = /\d+/.test(norm);
      if (isComp && (tokenHits >= 2 || hasNumbers || words.length >= 9)) {
        total += 2;
      } else if (isComp || tokenHits >= 2) {
        total += 1;
      } else {
        total += 1;
      }
    }

    if (counted < 3 && clauses.length === 1) {
      const norm = normalizeRo(userText);
      const { matched } = matchDimensions(norm, dimMap);
      const isComp = hasComparativeStructure(norm);
      if (matched.length >= 2) {
        const estimated = Math.min(3, matched.length) * (isComp ? 2 : 1);
        total = Math.max(total, estimated);
      }
    }

    return snapToStep(Math.min(item.points, total), item);
  }

  function gradeListItem(item, userText) {
    const promptNorm = normalizeRo(item.prompt || '');
    const refNorm = normalizeRo(`${item.baremText || ''} ${item.modelAnswer || ''}`);
    const isResourceList = promptNorm.includes('resurs');

    const rawEntries = userText
      .replace(/\r\n/g, '\n')
      .replace(/(?:^|\s)[1-5][\.\)]\s*/g, '\n')
      .replace(/\s+(?:si|și)\s+/gi, ',')
      .split(/[\n,;\/]+/)
      .map(s => s.trim())
      .filter(Boolean);

    const unique = [];
    rawEntries.forEach(orig => {
      const entry = normalizeRo(orig).replace(/^(ex|exemplu|de exemplu|precum|cum ar fi)\s+/g, '').trim();
      if (entry.length < 3 || NONSENSE_PATTERNS.some(rx => rx.test(entry))) return;
      if (promptNorm.includes(entry) && entry.length < 15) return;
      if (unique.includes(entry)) return;

      // Validate plausibility
      let valid = false;
      if (refNorm.includes(entry)) {
        valid = true;
      } else if (isResourceList) {
        valid = KNOWN_RESOURCES.some(r => entry.includes(r) || r.includes(entry));
      } else {
        // For cities, rivers, relief units, tourist attractions: must either match a known geo prefix/name OR be a plausible proper name (not random common sentence)
        const hasGeoPrefix = KNOWN_GEO_PREFIXES.some(p => entry.includes(p));
        const wordCount = entry.split(' ').filter(Boolean).length;
        const looksLikeProperName = wordCount >= 1 && wordCount <= 4 && /^[a-z ]+$/.test(entry) && !/\b(place|pizza|fotbal|nimic|stiu|habar|bine|rau|este|sunt|care)\b/.test(entry);
        valid = hasGeoPrefix || looksLikeProperName;
      }

      if (valid) unique.push(entry);
    });

    if (unique.length === 0) return 0;
    const ptsPerItem = item.points <= 3 ? 1 : Math.floor(item.points / 2);
    return snapToStep(Math.min(item.points, unique.length * ptsPerItem), item);
  }

  function gradeExplanationItem(item, userText) {
    const userNorm = normalizeRo(userText);
    const promptNorm = normalizeRo(item.prompt || '');
    const refNorm = normalizeRo(`${item.baremText || ''} ${item.modelAnswer || ''}`);

    // 1. Reject direct geographic contradictions immediately -> 0p!
    // (e.g. "din cauza climatului mediteranean" when Islanda has "clima subpolara" -> 0p!)
    if (hasGeographicContradiction(userNorm, refNorm)) {
      return 0;
    }

    // 2. Strip words that only echo the question prompt!
    const promptWordSet = new Set(promptNorm.split(' ').filter(w => w.length >= 3));
    const novelUserWords = userNorm
      .split(' ')
      .filter(w => w.length >= 3 && !STOP_WORDS.has(w) && !promptWordSet.has(w));

    if (novelUserWords.length === 0) return 0; // Only copied the question -> 0p!

    // 3. Build reference stems strictly from baremText + modelAnswer (NOT from prompt!)
    const refWords = refNorm.split(' ').filter(w => w.length >= 4 && !STOP_WORDS.has(w) && !promptWordSet.has(w));
    const refStems = new Set(refWords.map(stemRo));

    // Also expand reference with semantic clusters that actually appear in baremText/modelAnswer
    const activeClusterTerms = [];
    SEMANTIC_CLUSTERS.forEach(cluster => {
      const clusterMatchesRef = cluster.some(term => refNorm.includes(term));
      if (clusterMatchesRef) {
        cluster.forEach(term => activeClusterTerms.push(term));
      }
    });

    // Count distinct matched concepts from the student's NOVEL words
    const matchedConcepts = new Set();

    // A) Stem matches against barem/modelAnswer
    novelUserWords.forEach(w => {
      const us = stemRo(w);
      if (us.length < 4) return;
      if (refStems.has(us)) {
        matchedConcepts.add(us);
      } else {
        for (const rs of refStems) {
          if (rs.length >= 4 && (us.startsWith(rs) || rs.startsWith(us))) {
            matchedConcepts.add(rs);
            break;
          }
        }
      }
    });

    // B) Semantic cluster matches (only for clusters relevant to THIS question's barem/model, using word boundaries!)
    activeClusterTerms.forEach(term => {
      if (term.length < 4 || promptNorm.includes(term)) return;
      const rx = new RegExp(`(?:^| )${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
      if (rx.test(userNorm)) {
        matchedConcepts.add(stemRo(term.split(' ')[0]));
      }
    });

    const conceptCount = matchedConcepts.size;
    if (conceptCount === 0) return 0; // No valid concept matching the barem/model -> 0p!

    const hasCausalLink = /\b(deoarece|pentru ca|din cauza|datorita|determina|duce la|permite|impiedica|favorizeaza|limiteaza|astfel|rezulta|consecinta|avantaj|dezavantaj|scade|creste)\b/.test(userNorm);
    const totalWords = userNorm.split(' ').filter(Boolean).length;

    // 4-point items (e.g., 1 advantage + 1 disadvantage, or 2 causes)
    if (item.points === 4) {
      const clauses = splitIntoClauses(userText);
      const hasTwoParts = clauses.length >= 2 || /\b(dezavantaj|pe de alta parte|in schimb|dar|insa|totusi|iar|al doilea|2\.)\b/.test(userNorm);
      if (hasTwoParts && conceptCount >= 4 && totalWords >= 12) return 4;
      if (hasTwoParts && conceptCount >= 3 && totalWords >= 9) return 3;
      if (conceptCount >= 2 && totalWords >= 6) return 2;
      return 1;
    }

    // 2-point items (standard explanation / cause / factor)
    if (item.points === 2) {
      // Only 1 valid concept (e.g. "din cauza climatului subpolar" without explaining temperatures/winds/soils) -> 1p partial per barem!
      if (conceptCount === 1) return 1;
      // 2+ valid concepts (e.g. "climatul subpolar cu temperaturi scazute" or "altitudini mari si ghetari cuaternari") -> 2p!
      if (conceptCount >= 2 && (hasCausalLink || novelUserWords.length >= 3)) return 2;
      return 1;
    }

    const ratio = Math.min(1, conceptCount / Math.max(2, item.points));
    return snapToStep(Math.max(1, Math.round(ratio * item.points)), item);
  }

  function evaluateOpenText(item, userRaw, sectionMeta) {
    const text = (userRaw || '').trim();
    if (!text) return 0;

    const norm = normalizeRo(text);
    if (NONSENSE_PATTERNS.some(rx => rx.test(norm))) return 0;

    const promptNorm = normalizeRo(`${sectionMeta?.instruction || ''} ${item.prompt || ''} ${item.baremText || ''}`);

    if (item.points === 6 && (promptNorm.includes('deosebir') || promptNorm.includes('comparativ'))) {
      const isRelief = promptNorm.includes('relief') || promptNorm.includes('subunitat') || promptNorm.includes('altitudin');
      return gradeComparisonItem(item, text, isRelief);
    }

    const isList =
      /\b(numele a doua|numele a trei|doua resurse|trei orase|doua unitati|trei ape|doua obiective|doua state|doua rauri|doua porturi|doua ramuri|doua produse|doua exemple)\b/.test(promptNorm) &&
      !promptNorm.includes('explicat') &&
      !promptNorm.includes('cauz') &&
      !promptNorm.includes('avantaj');

    if (isList) {
      return gradeListItem(item, text);
    }

    return gradeExplanationItem(item, text);
  }

  // ==================== GEMINI & CHATGPT AI GRADING ====================
  const AI_CFG_STORAGE = 'bac_geo_ai_cfg_v2';
  const GEMINI_MODELS = ['gemini-flash-lite-latest', 'gemini-3-flash-preview', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
  let serverAIState = { checked: false, configured: false, provider: null };

  async function detectServerAI() {
    if (typeof window === 'undefined' || window.location.protocol === 'file:') {
      serverAIState = { checked: true, configured: false, provider: null };
      return serverAIState;
    }
    try {
      const resp = await fetch('/api/grade', { method: 'GET' });
      if (resp.ok) {
        const data = await resp.json();
        serverAIState = {
          checked: true,
          configured: Boolean(data && data.configured),
          provider: data?.provider || null
        };
        return serverAIState;
      }
    } catch (e) {
      // No serverless backend (e.g. local static server)
    }
    serverAIState = { checked: true, configured: false, provider: null };
    return serverAIState;
  }

  function getAIConfig() {
    try {
      const raw = localStorage.getItem(AI_CFG_STORAGE);
      if (raw) {
        const cfg = JSON.parse(raw);
        if (cfg && cfg.apiKey && cfg.apiKey.trim()) {
          const provider = cfg.provider === 'openai' ? 'openai' : 'gemini';
          let model = cfg.model || (provider === 'openai' ? 'gpt-4o-mini' : 'gemini-flash-lite-latest');
          if (provider === 'gemini' && (model === 'gemini-2.5-flash' || model === 'gemini-flash-latest')) {
            model = 'gemini-flash-lite-latest';
          }
          return { provider, apiKey: cfg.apiKey.trim(), model, mode: 'client' };
        }
      }
    } catch (e) {
      // ignore
    }
    if (serverAIState.configured && serverAIState.provider) {
      return {
        provider: serverAIState.provider,
        apiKey: '',
        model: serverAIState.provider === 'openai' ? 'gpt-4o-mini' : 'gemini-flash-lite-latest',
        mode: 'server'
      };
    }
    return null;
  }

  function setAIConfig(provider, apiKey) {
    try {
      const key = (apiKey || '').trim();
      if (!key) {
        localStorage.removeItem(AI_CFG_STORAGE);
        return;
      }
      // Auto-correct provider if user pasted obvious key prefix
      let prov = provider === 'openai' ? 'openai' : 'gemini';
      if (key.startsWith('sk-') && prov !== 'openai') prov = 'openai';
      if ((key.startsWith('AIza') || key.startsWith('AQ.')) && prov !== 'gemini') prov = 'gemini';
      const model = prov === 'openai' ? 'gpt-4o-mini' : 'gemini-flash-lite-latest';
      localStorage.setItem(AI_CFG_STORAGE, JSON.stringify({ provider: prov, apiKey: key, model }));
    } catch (e) {
      // ignore storage errors
    }
  }

  function clearAIConfig() {
    try {
      localStorage.removeItem(AI_CFG_STORAGE);
    } catch (e) {
      // ignore
    }
  }

  function extractJson(text) {
    const raw = (text || '').trim();
    if (!raw) throw new Error('Răspuns gol de la AI.');
    try {
      return JSON.parse(raw);
    } catch (e) {
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) return JSON.parse(m[0]);
      throw new Error('Răspuns JSON invalid de la AI.');
    }
  }

  async function callAI(cfg, systemPrompt, userPayload) {
    if (cfg.mode === 'server') {
      const resp = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemPrompt, userPayload })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || data.ok === false) {
        throw new Error(data.error || `Eroare server AI (${resp.status})`);
      }
      return { evaluations: data.evaluations || [] };
    }

    if (cfg.provider === 'gemini') {
      const candidates = [cfg.model].concat(GEMINI_MODELS.filter(m => m !== cfg.model));
      let lastErr = null;
      for (let i = 0; i < candidates.length; i++) {
        const modelName = candidates[i];
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: userPayload }] }],
            generationConfig: {
              temperature: 0.1,
              responseMimeType: 'application/json'
            }
          })
        });
        if (resp.ok) {
          const data = await resp.json();
          const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          cfg.model = modelName;
          return extractJson(txt);
        }
        const errText = await resp.text().catch(() => '');
        lastErr = new Error(`Gemini API (${resp.status}): ${errText.slice(0, 160)}`);
        // Retry next fallback model only on 404 (model unavailable/deprecated)
        if (resp.status !== 404) throw lastErr;
      }
      throw lastErr || new Error('Nu s-a găsit un model Gemini disponibil.');
    }

    // OpenAI / ChatGPT
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${cfg.apiKey}`
      },
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0.1,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPayload }
        ]
      })
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`ChatGPT API (${resp.status}): ${errText.slice(0, 160)}`);
    }
    const data = await resp.json();
    const txt = data?.choices?.[0]?.message?.content || '';
    return extractJson(txt);
  }

  async function testAIConnection(provider, apiKey) {
    const key = (apiKey || '').trim();
    if (!key) throw new Error('Introdu mai întâi o cheie API.');
    let prov = provider === 'openai' ? 'openai' : 'gemini';
    if (key.startsWith('sk-')) prov = 'openai';
    if (key.startsWith('AIza') || key.startsWith('AQ.')) prov = 'gemini';
    const cfg = { provider: prov, apiKey: key, model: prov === 'openai' ? 'gpt-4o-mini' : 'gemini-flash-lite-latest' };
    await callAI(cfg, 'Răspunde strict cu JSON: {"ok":true}', 'Test conexiune.');
    return cfg;
  }

  async function evaluateOpenWithAI(exam, userAnswers, existingAiEvaluations) {
    const cfg = getAIConfig();
    if (!cfg) return { ok: false, reason: 'no_config', evaluations: existingAiEvaluations || {} };

    const prev = existingAiEvaluations || {};
    const next = Object.assign({}, prev);
    const itemsToGrade = [];
    const metaById = {};

    ['I', 'II', 'III'].forEach(subjKey => {
      const subj = exam.subjects[subjKey];
      if (!subj) return;
      (subj.sections || []).forEach(sec => {
        (sec.items || []).forEach(item => {
          if (item.type !== 'open_text') return;
          const rawAns = userAnswers ? userAnswers[item.id] : '';
          const ansText = typeof rawAns === 'string' ? rawAns.trim() : '';
          if (!ansText) return;

          // Reuse cached evaluation if the exact answer text, provider, and prompt version haven't changed
          if (prev[item.id] && prev[item.id].answerText === ansText && prev[item.id].provider === cfg.provider && prev[item.id].promptVer === 3) {
            return;
          }

          metaById[item.id] = { item, answerText: ansText };
          itemsToGrade.push({
            id: item.id,
            subiect: subj.title,
            sectiune: `${sec.letter}. ${sec.instruction || ''}`.trim(),
            note_sectiune: Array.isArray(sec.notes) ? sec.notes : [],
            cerinta: item.prompt,
            punctaj_maxim: item.points,
            trepte_punctaj: Array.isArray(item.pointSteps) && item.pointSteps.length
              ? item.pointSteps
              : Array.from({ length: item.points + 1 }, (_, i) => i),
            barem_oficial: item.baremText || '',
            model_orientativ: item.modelAnswer || '',
            raspuns_elev: ansText
          });
        });
      });
    });

    if (itemsToGrade.length === 0) {
      return { ok: true, provider: cfg.provider, evaluations: next };
    }

    const systemPrompt = [
      'Ești un profesor de Geografie de liceu, corect și binevoitor, care evaluează lucrări la Examenul de Bacalaureat (clasa a XII-a) din România.',
      'Raportează-te strict la programa școlară de BAC și la materia din manualele oficiale de Geografie clasa a XII-a din România (Europa – România – Uniunea Europeană, ed. aprobate de Ministerul Educației / manuale.edu.ro, ex. Silviu Neguț, Mihai Ielenicz, Octavian Mândruț), NU la nivel universitar!',
      'REGULI:',
      '1. Fii echitabil și indulgent cu formulările din manualul de clasa a XII-a: dacă elevul a înțeles fenomenul și îl explică corect folosind noțiunile, exemplele sau valorile din manualul de clasa a XII-a, acordă PUNCTAJ MAXIM!',
      '2. NU cere niciodată termeni universitari sau mecanisme fizice avansate care nu sunt cerute în manualul de clasa a XII-a (NU penaliza lipsa unor expresii precum „răcire adiabatică”, „ascensiunea maselor de aer”, „condensarea vaporilor”, „barieră orografică” etc. dacă elevul a indicat clar cauza corectă într-o propoziție formulată normal, ex. „influența maselor de aer oceanice, la Stâna de Vale fiind polul precipitațiilor cu 1400 mm” -> 2p complet!).',
      '3. Modelul orientativ este doar un exemplu: dacă elevul folosește alte informații, criterii, unități de relief, râuri, orașe, resurse, vânturi sau exemple corecte din manualele de Geografie clasa a XII-a permise de barem, acordă punctaj COMPLET.',
      '4. Acceptă formulări diferite, sinonime din manual, valori aproximative uzuale din manualele de clasa a XII-a, lipsa diacriticelor și mici greșeli de tastare.',
      '5. Acordă punctaj parțial (ex. 1p din 2p) DOAR când elevul scrie efectiv telegrafic un singur cuvânt/termen fără propoziție/explicație (ex. doar „vânturile de vest” sau doar „climă”) ori acoperă doar jumătate din cerință (ex. la comparații prezentate separat, nu comparativ).',
      '6. Acordă STRICT 0 puncte pentru afirmații geografic false (ex. „climat mediteranean” pentru Islanda), inventate sau complet irelevante față de cerință.',
      '7. Scrie justificarea („reason”) pe un ton clar și prietenos, în limbajul manualului de clasa a XII-a (fără jargon de facultate).',
      '8. Răspunde STRICT cu JSON valid de forma:',
      '{"evaluations":[{"id":"...","awarded":0,"reason":"Justificare scurtă (1-2 propoziții în română, la nivel de manual clasa a XII-a)."}]}'
    ].join('\n');

    try {
      const parsed = await callAI(cfg, systemPrompt, JSON.stringify({ cerinte: itemsToGrade }, null, 2));
      const list = Array.isArray(parsed?.evaluations) ? parsed.evaluations : [];
      list.forEach(ev => {
        const meta = metaById[ev.id];
        if (!meta) return;
        next[ev.id] = {
          answerText: meta.answerText,
          awarded: snapToStep(ev.awarded, meta.item),
          reason: String(ev.reason || '').trim(),
          provider: cfg.provider,
          promptVer: 3
        };
      });
      return { ok: true, provider: cfg.provider, evaluations: next };
    } catch (err) {
      return { ok: false, reason: 'api_error', error: err.message || String(err), evaluations: next };
    }
  }

  // ==================== ITEM & EXAM GRADING ====================
  function gradeItem(item, userAnswer, manualScores, sectionMeta, aiEvaluations) {
    if (item.type === 'mcq') {
      const selected = userAnswer || '';
      const isCorrect = selected.toLowerCase() === String(item.correctOption || '').toLowerCase();
      return {
        id: item.id,
        type: 'mcq',
        auto: true,
        awarded: isCorrect ? item.points : 0,
        maxPoints: item.points,
        status: isCorrect ? 'correct' : 'wrong',
        userAnswer: selected,
        correctAnswer: item.correctOption
      };
    }

    if (item.type === 'short_text') {
      const val = typeof userAnswer === 'string' ? userAnswer : '';
      const isCorrect = checkShortText(val, item.acceptedAnswers, item.numericRange);
      return {
        id: item.id,
        type: 'short_text',
        auto: true,
        awarded: isCorrect ? item.points : 0,
        maxPoints: item.points,
        status: isCorrect ? 'correct' : 'wrong',
        userAnswer: val
      };
    }

    if (item.type === 'multi_short_text') {
      const values = Array.isArray(userAnswer) ? userAnswer : [];
      const fields = Array.isArray(item.fields) ? item.fields : [];
      let awarded = 0;
      const fieldResults = fields.map((f, idx) => {
        const v = values[idx] || '';
        const ok = checkShortText(v, f.acceptedAnswers, f.numericRange);
        if (ok) awarded += f.points;
        return { label: f.label, ok, awarded: ok ? f.points : 0, maxPoints: f.points, userValue: v };
      });
      const status = awarded === item.points ? 'correct' : (awarded > 0 ? 'partial' : 'wrong');
      return {
        id: item.id,
        type: 'multi_short_text',
        auto: true,
        awarded,
        maxPoints: item.points,
        status,
        fieldResults
      };
    }

    // open_text: Manual override > AI (Gemini/ChatGPT) > Local semantic evaluator
    const val = typeof userAnswer === 'string' ? userAnswer : '';
    const trimmed = val.trim();
    const hasManual = manualScores && Object.prototype.hasOwnProperty.call(manualScores, item.id);
    const aiEv = (trimmed && aiEvaluations && aiEvaluations[item.id] && aiEvaluations[item.id].answerText === trimmed)
      ? aiEvaluations[item.id]
      : null;

    let awarded = 0;
    let source = 'local';
    if (hasManual) {
      awarded = snapToStep(manualScores[item.id], item);
      source = 'manual';
    } else if (aiEv) {
      awarded = snapToStep(aiEv.awarded, item);
      source = aiEv.provider || 'ai';
    } else {
      awarded = evaluateOpenText(item, val, sectionMeta);
      source = 'local';
    }

    const status = awarded === item.points ? 'correct' : (awarded > 0 ? 'partial' : 'wrong');

    return {
      id: item.id,
      type: 'open_text',
      auto: false,
      confirmed: hasManual,
      source,
      aiReason: aiEv ? aiEv.reason : '',
      aiProvider: aiEv ? aiEv.provider : '',
      awarded,
      maxPoints: item.points,
      status,
      userAnswer: val
    };
  }

  function gradeExam(exam, userAnswers, manualScores, aiEvaluations) {
    const itemResults = {};
    const subjectScores = { I: 0, II: 0, III: 0 };
    const subjectMax = { I: 0, II: 0, III: 0 };
    let autoAwarded = 0;
    let autoMax = 0;
    let openAwarded = 0;
    let openMax = 0;
    let unconfirmedOpenCount = 0;
    let aiGradedCount = 0;

    ['I', 'II', 'III'].forEach(subjKey => {
      const subj = exam.subjects[subjKey];
      if (!subj) return;
      (subj.sections || []).forEach(sec => {
        (sec.items || []).forEach(item => {
          const res = gradeItem(item, userAnswers ? userAnswers[item.id] : undefined, manualScores, sec, aiEvaluations);
          itemResults[item.id] = res;
          subjectScores[subjKey] += res.awarded;
          subjectMax[subjKey] += res.maxPoints;
          if (res.auto) {
            autoAwarded += res.awarded;
            autoMax += res.maxPoints;
          } else {
            openAwarded += res.awarded;
            openMax += res.maxPoints;
            if (res.source === 'gemini' || res.source === 'openai') aiGradedCount++;
            if (!res.confirmed && (res.userAnswer || '').trim().length > 0) {
              unconfirmedOpenCount++;
            }
          }
        });
      });
    });

    const dinOficiu = 10;
    const totalPoints = subjectScores.I + subjectScores.II + subjectScores.III + dinOficiu;
    const finalGrade = totalPoints / 10;

    return {
      itemResults,
      subjectScores,
      subjectMax,
      autoAwarded,
      autoMax,
      openAwarded,
      openMax,
      unconfirmedOpenCount,
      aiGradedCount,
      dinOficiu,
      totalPoints,
      finalGrade
    };
  }

  window.BACGrader = {
    normalizeRo,
    parseNumber,
    checkShortText,
    gradeItem,
    gradeExam,
    detectServerAI,
    getAIConfig,
    setAIConfig,
    clearAIConfig,
    testAIConnection,
    evaluateOpenWithAI
  };
})();
