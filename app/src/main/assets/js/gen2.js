// ---------- more generated practice for A1 and A2 grammar ----------
// nouns: [nominative, genitive, partitive, plural, plural partitive, English, English plural, Vietnamese, kind]
// kind: m = food or drink (uncountable), c = thing, p = person
const NN = [
  ['kahvi', 'kahvin', 'kahvia', '', '', 'coffee', '', 'cà phê', 'm'], ['tee', 'teen', 'teetä', '', '', 'tea', '', 'trà', 'm'], ['maito', 'maidon', 'maitoa', '', '', 'milk', '', 'sữa', 'm'],
  ['vesi', 'veden', 'vettä', '', '', 'water', '', 'nước', 'm'], ['leipä', 'leivän', 'leipää', '', '', 'bread', '', 'bánh mì', 'm'], ['riisi', 'riisin', 'riisiä', '', '', 'rice', '', 'gạo', 'm'],
  ['juusto', 'juuston', 'juustoa', '', '', 'cheese', '', 'phô mai', 'm'], ['liha', 'lihan', 'lihaa', '', '', 'meat', '', 'thịt', 'm'], ['kala', 'kalan', 'kalaa', '', '', 'fish', '', 'cá', 'm'],
  ['sokeri', 'sokerin', 'sokeria', '', '', 'sugar', '', 'đường', 'm'], ['mehu', 'mehun', 'mehua', '', '', 'juice', '', 'nước ép', 'm'], ['olut', 'oluen', 'olutta', '', '', 'beer', '', 'bia', 'm'],
  ['keitto', 'keiton', 'keittoa', '', '', 'soup', '', 'súp', 'm'], ['jäätelö', 'jäätelön', 'jäätelöä', '', '', 'ice cream', '', 'kem', 'm'], ['suklaa', 'suklaan', 'suklaata', '', '', 'chocolate', '', 'sô cô la', 'm'],
  ['voi', 'voin', 'voita', '', '', 'butter', '', 'bơ', 'm'], ['puuro', 'puuron', 'puuroa', '', '', 'porridge', '', 'cháo', 'm'],
  ['kirja', 'kirjan', 'kirjaa', 'kirjat', 'kirjoja', 'book', 'books', 'sách', 'c'], ['auto', 'auton', 'autoa', 'autot', 'autoja', 'car', 'cars', 'ô tô', 'c'],
  ['talo', 'talon', 'taloa', 'talot', 'taloja', 'house', 'houses', 'ngôi nhà', 'c'], ['puhelin', 'puhelimen', 'puhelinta', 'puhelimet', 'puhelimia', 'phone', 'phones', 'điện thoại', 'c'],
  ['avain', 'avaimen', 'avainta', 'avaimet', 'avaimia', 'key', 'keys', 'chìa khóa', 'c'], ['tuoli', 'tuolin', 'tuolia', 'tuolit', 'tuoleja', 'chair', 'chairs', 'ghế', 'c'],
  ['pöytä', 'pöydän', 'pöytää', 'pöydät', 'pöytiä', 'table', 'tables', 'bàn', 'c'], ['omena', 'omenan', 'omenaa', 'omenat', 'omenoita', 'apple', 'apples', 'táo', 'c'],
  ['kynä', 'kynän', 'kynää', 'kynät', 'kyniä', 'pen', 'pens', 'bút', 'c'], ['laukku', 'laukun', 'laukkua', 'laukut', 'laukkuja', 'bag', 'bags', 'túi', 'c'],
  ['lippu', 'lipun', 'lippua', 'liput', 'lippuja', 'ticket', 'tickets', 'vé', 'c'], ['kuppi', 'kupin', 'kuppia', 'kupit', 'kuppeja', 'cup', 'cups', 'cốc', 'c'],
  ['tietokone', 'tietokoneen', 'tietokonetta', 'tietokoneet', 'tietokoneita', 'computer', 'computers', 'máy tính', 'c'], ['huone', 'huoneen', 'huonetta', 'huoneet', 'huoneita', 'room', 'rooms', 'phòng', 'c'],
  ['kissa', 'kissan', 'kissaa', 'kissat', 'kissoja', 'cat', 'cats', 'mèo', 'c'], ['koira', 'koiran', 'koiraa', 'koirat', 'koiria', 'dog', 'dogs', 'chó', 'c'],
  ['polkupyörä', 'polkupyörän', 'polkupyörää', 'polkupyörät', 'polkupyöriä', 'bicycle', 'bicycles', 'xe đạp', 'c'], ['kenkä', 'kengän', 'kenkää', 'kengät', 'kenkiä', 'shoe', 'shoes', 'giày', 'c'],
  ['takki', 'takin', 'takkia', 'takit', 'takkeja', 'coat', 'coats', 'áo khoác', 'c'], ['asunto', 'asunnon', 'asuntoa', 'asunnot', 'asuntoja', 'apartment', 'apartments', 'căn hộ', 'c'],
  ['banaani', 'banaanin', 'banaania', 'banaanit', 'banaaneja', 'banana', 'bananas', 'chuối', 'c'], ['muna', 'munan', 'munaa', 'munat', 'munia', 'egg', 'eggs', 'trứng', 'c'],
  ['opettaja', 'opettajan', 'opettajaa', 'opettajat', 'opettajia', 'teacher', 'teachers', 'giáo viên', 'p'], ['ystävä', 'ystävän', 'ystävää', 'ystävät', 'ystäviä', 'friend', 'friends', 'bạn', 'p'],
  ['äiti', 'äidin', 'äitiä', 'äidit', 'äitejä', 'mother', 'mothers', 'mẹ', 'p'], ['isä', 'isän', 'isää', 'isät', 'isiä', 'father', 'fathers', 'bố', 'p'],
  ['veli', 'veljen', 'veljeä', 'veljet', 'veljiä', 'brother', 'brothers', 'anh em trai', 'p'], ['sisko', 'siskon', 'siskoa', 'siskot', 'siskoja', 'sister', 'sisters', 'chị em gái', 'p'],
  ['lapsi', 'lapsen', 'lasta', 'lapset', 'lapsia', 'child', 'children', 'đứa trẻ', 'p'], ['nainen', 'naisen', 'naista', 'naiset', 'naisia', 'woman', 'women', 'người phụ nữ', 'p'],
  ['mies', 'miehen', 'miestä', 'miehet', 'miehiä', 'man', 'men', 'người đàn ông', 'p'], ['poika', 'pojan', 'poikaa', 'pojat', 'poikia', 'boy', 'boys', 'cậu bé', 'p'],
  ['tyttö', 'tytön', 'tyttöä', 'tytöt', 'tyttöjä', 'girl', 'girls', 'cô bé', 'p'], ['opiskelija', 'opiskelijan', 'opiskelijaa', 'opiskelijat', 'opiskelijoita', 'student', 'students', 'sinh viên', 'p'],
  ['lääkäri', 'lääkärin', 'lääkäriä', 'lääkärit', 'lääkäreitä', 'doctor', 'doctors', 'bác sĩ', 'p'], ['naapuri', 'naapurin', 'naapuria', 'naapurit', 'naapureita', 'neighbour', 'neighbours', 'hàng xóm', 'p']
];
// adjectives: [nominative, genitive, partitive, inessive, English, Vietnamese]
const ADJ = [
  ['iso', 'ison', 'isoa', 'isossa', 'big', 'lớn'], ['pieni', 'pienen', 'pientä', 'pienessä', 'small', 'nhỏ'], ['uusi', 'uuden', 'uutta', 'uudessa', 'new', 'mới'],
  ['vanha', 'vanhan', 'vanhaa', 'vanhassa', 'old', 'cũ'], ['kaunis', 'kauniin', 'kaunista', 'kauniissa', 'beautiful', 'đẹp'], ['hyvä', 'hyvän', 'hyvää', 'hyvässä', 'good', 'tốt'],
  ['kallis', 'kalliin', 'kallista', 'kalliissa', 'expensive', 'đắt'], ['halpa', 'halvan', 'halpaa', 'halvassa', 'cheap', 'rẻ'], ['kuuma', 'kuuman', 'kuumaa', 'kuumassa', 'hot', 'nóng'],
  ['kylmä', 'kylmän', 'kylmää', 'kylmässä', 'cold', 'lạnh'], ['punainen', 'punaisen', 'punaista', 'punaisessa', 'red', 'đỏ'], ['valkoinen', 'valkoisen', 'valkoista', 'valkoisessa', 'white', 'trắng']
];
const nk = k => NN.filter(n => n[8] === k);
const SMALL = ['kirja', 'puhelin', 'avain', 'omena', 'kynä', 'laukku', 'lippu', 'kuppi', 'tietokone', 'kissa', 'banaani', 'muna'];
const ADJP = ['iso', 'pieni', 'uusi', 'vanha', 'kaunis', 'hyvä'], ADJF = ['kuuma', 'kylmä', 'hyvä'];
const item = (q, ans, wrong, en, vi, base, tags) => ({ q, ans: [ans], ch: [...new Set([ans, ...wrong])].filter(Boolean).slice(0, 3), en, vi, gen: true, base, tags });
const GEN2 = {
  // whose: genitive of a person
  gen: () => { const p = pick(nk('p')), c = pick(nk('c'));
    return item('Tämä on ___ ' + c[0] + '. (' + p[0] + ')', p[1], [p[0], p[2]], 'This is the ' + p[5] + '\'s ' + c[5] + '.', 'Đây là ' + c[7] + ' của ' + p[7] + '.', p[0], ['case', ...(kptOf(p[0], p[1]) ? ['kpt'] : [])]); },
  // stem types through the genitive of things
  stem: () => { const c = pick(nk('c'));
    return item('___ väri on punainen. (' + c[0] + ')', c[1].charAt(0).toUpperCase() + c[1].slice(1), [(c[0] + (/[aeiouyäö]$/.test(c[0]) ? 'n' : 'in')) === c[1] ? c[0].charAt(0).toUpperCase() + c[0].slice(1) : c[0].charAt(0).toUpperCase() + c[0].slice(1) + (/[aeiouyäö]$/.test(c[0]) ? 'n' : 'in'), c[2].charAt(0).toUpperCase() + c[2].slice(1)], 'The colour of the ' + c[5] + ' is red.', 'Màu của ' + c[7] + ' là đỏ.', c[0], ['case', ...(kptOf(c[0], c[1]) ? ['kpt'] : [])]); },
  // partitive: food, and not having
  part: () => { if (Math.random() < .5) { const m = pick(nk('m'));
      return item('Ostan ___. (' + m[0] + ')', m[2], [m[0], m[1]], 'I buy ' + m[5] + '.', 'Tôi mua ' + m[7] + '.', m[0], ['case']); }
    const c = pick(nk('c'));
    return item('Minulla ei ole ___. (' + c[0] + ')', c[2], [c[0], c[1]], 'I don\'t have a ' + c[5] + '.', 'Tôi không có ' + c[7] + '.', c[0], ['case', 'neg']); },
  // after a number
  partu: () => { const c = pick(nk('c')), n = pick([['kaksi', 'two', 'hai'], ['kolme', 'three', 'ba'], ['neljä', 'four', 'bốn'], ['viisi', 'five', 'năm']]);
    return item('Minulla on ' + n[0] + ' ___. (' + c[0] + ')', c[2], [c[3], c[0]], 'I have ' + n[1] + ' ' + c[6] + '.', 'Tôi có ' + n[2] + ' ' + c[7] + '.', c[0], ['case']); },
  // plural subject, or a lot of
  pl: () => { const c = pick([...nk('c'), ...nk('p')]);
    if (Math.random() < .5) return item('___ ovat täällä. (' + c[0] + ')', c[3].charAt(0).toUpperCase() + c[3].slice(1), [c[0].charAt(0).toUpperCase() + c[0].slice(1), c[4].charAt(0).toUpperCase() + c[4].slice(1)], 'The ' + c[6] + ' are here.', 'Các ' + c[7] + ' ở đây.', c[0], ['case', ...(kptOf(c[0], c[3]) ? ['kpt'] : [])]);
    return item('Täällä on paljon ___. (' + c[0] + ')', c[4], [c[3], c[2]], 'There are a lot of ' + c[6] + ' here.', 'Ở đây có nhiều ' + c[7] + '.', c[0], ['case']); },
  // there is: a thing, or some food
  exist: () => { if (Math.random() < .5) { const m = pick(nk('m'));
      return item('Jääkaapissa on ___. (' + m[0] + ')', m[2], [m[0], m[1]], 'There is ' + m[5] + ' in the fridge.', 'Trong tủ lạnh có ' + m[7] + '.', m[0], ['case']); }
    const c = pick(nk('c').filter(x => SMALL.includes(x[0])));
    return item('Pöydällä on ___. (' + c[0] + ')', c[0], [c[2], c[1]], 'There is a ' + c[5] + ' on the table.', 'Trên bàn có ' + c[7] + '.', c[0], ['case']); },
  // adjective takes the noun's ending
  agree: () => { const food = Math.random() < .5, a = pick(ADJ.filter(x => (food ? ADJF : ADJP).includes(x[0])));
    if (!food) { const p = pick(PLACES.filter(x => !x[3] && /^the /.test(x[4])));
      return item('Olen ___ ' + p[1] + hv('ssa', harmOf(p[0])) + '. (' + a[0] + ')', a[3], [a[0], a[1]], 'I am in the ' + a[4] + ' ' + p[4].slice(4) + '.', 'Tôi đang ở ' + p[5] + ' ' + a[5] + '.', a[0], ['case', 'harm']); }
    const m = pick(nk('m'));
    return item('Ostan ___ ' + m[2] + '. (' + a[0] + ')', a[2], [a[0], a[1]], 'I buy ' + a[4] + ' ' + m[5] + '.', 'Tôi mua ' + m[7] + ' ' + a[5] + '.', a[0], ['case']); },
  in: () => genPlace(null, { inner: true }, pick(['in', 'from'])),
  ill: () => genPlace(null, { inner: true, ill: true }, 'to'),
  on: () => genPlace(null, { outer: true }, pick(['in', 'from', 'to'])),
  vh: () => genPlace('harm', { inner: true }, pick(['in', 'from'])),
  kpt: () => Math.random() < .5 ? genPlace('kpt', { inner: true }, 'in') : genVerb('kpt', { kpt: true }),
  v1: () => genVerb('pers', { kpt: false }),
  kpt1: () => genVerb('kpt', { kpt: true }),
  neg: () => genVerb('neg', { kpt: true, neg: true }),
  v23: () => conjFor(['syödä', 'juoda', 'käydä', 'tehdä', 'nähdä', 'tulla', 'mennä', 'opiskella', 'kuunnella'], 'pres'),
  v46: () => conjFor(['haluta', 'tavata', 'osata', 'vastata', 'tarvita'], 'pres'),
  past: () => conjFor(null, pick(['past', 'pneg'])),
  perf: () => conjFor(null, 'perf'),
  cond: () => conjFor(null, 'cond')
};
// a verb form question for chosen verbs and tense
const conjFor = (names, tn) => {
  const vs = names ? CV.filter(v => names.includes(v[0])) : CV, v = pick(vs), p = Math.floor(Math.random() * 6), f = conj(v), ans = f[tn][p];
  const wrong = shuf([...f[tn].filter((_, i) => i !== p), f.pres[p]].filter(x => x !== ans)).slice(0, 2);
  return Object.assign(item((p === 2 ? 'Hän' : PRON[p][0].toUpperCase() + PRON[p].slice(1)) + ' ___. (' + v[0] + ', ' + TENSE[tn][0] + ')', ans, wrong, PEN[p] + ' + ' + v[9], PVI[p] + ' + ' + v[10], v[0], ['pers']), { conj: { v, tn } });
};
// which generated kinds has the learner opened?
const gen2Open = () => Object.keys(GEN2).filter(id => gBest(id) > 0);
const genAny = () => { const o = gen2Open(); if (o.length && (Math.random() < .6 || !genReady())) return GEN2[pick(o)](); return genReady() ? genItem() : null; };
const anyReady = () => genReady() || gen2Open().length > 0;
