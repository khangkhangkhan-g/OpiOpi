// One short headline and one picture per beat. Picture types:
// ['flow', [question en, vi], [yes result, example], [no result, example]]
// ['tab', rows]  cells: Finnish string, or [English, Vietnamese]
// ['map', [[from, to], ...]]  shown as from → to with the change marked
const VIS = {
  base: [{ h: ['Read as written. Double = long', 'Đọc như viết. Chữ đôi đọc dài'], v: ['tab', [['tuli', ['fire', 'lửa']], ['tuuli', ['wind', 'gió']], ['kuka', ['who', 'ai']], ['kukka', ['flower', 'hoa']]]] },
         { h: ['Word = stem + ending', 'Từ = thân + đuôi'], v: ['map', [[['in Kokkola', 'ở Kokkola'], 'Kokkola|ssa'], [['from Kokkola', 'từ Kokkola'], 'Kokkola|sta'], [['to Kokkola', 'đến Kokkola'], 'Kokkola|an']]] },
         { h: ['Verb: dictionary form, then an ending for the person', 'Động từ: nguyên mẫu, rồi đổi đuôi theo ngôi'], v: ['tab', [['puhua', ['dictionary form', 'nguyên mẫu']], ['minä puhu|n', ['I speak', 'tôi nói']], ['sinä puhu|t', ['you speak', 'bạn nói']]]] },
         { h: ['Closed syllable: k p t get weaker', 'Âm tiết đóng: k p t yếu đi'], v: [['tab', [['ta-lo', ['open', 'mở']], ['kau-pas-sa', ['closed: pas', 'đóng: pas']]]], ['map', [['kauppa', 'kaupassa']]]] },
         { h: ['Partitive: some of, after a number', 'Partitive: một phần, sau số đếm'], v: ['map', [['kahvi', 'kahvia'], ['kaksi', 'kaksi kahvia']]] }],
  vh: [{ h: ['Endings copy the word\'s vowels', 'Đuôi theo nguyên âm của từ'], v: ['flow', ['Has a, o or u?', 'Có a, o hoặc u?'], ['-ssa', 'talossa'], ['-ssä', 'kylässä']] },
       { h: ['What each ending means', 'Mỗi đuôi nghĩa là gì'], v: [['tab', [
           ['-ssa -ssä', ['in', 'ở trong'], 'kaupa|ssa'],
           ['-sta -stä', ['out of', 'từ trong ra'], 'kaupa|sta'],
           ['-lla -llä', ['on', 'ở trên'], 'pöydä|llä'],
           ['-lta -ltä', ['off', 'từ trên'], 'pöydä|ltä'],
           ['-lle', ['to', 'tới, cho'], 'Anna|lle'],
           ['-ko -kö', ['question', 'câu hỏi'], 'puhut|ko']]],
         ['map', [[['verb, then place', 'động từ, rồi nơi chốn'], 'Asun Kokkola|ssa.'], [['place first', 'nơi chốn đứng đầu'], 'Kokkolassa sataa.']]]] },
       { h: ['Only e and i: take ä', 'Chỉ có e, i: dùng ä'], v: ['map', [['Helsinki', 'Helsingissä'], ['kirje', 'kirjeessä']]] }],
  olla: [{ h: ['Who', 'Ai'], v: ['tab', [['minä', ['I', 'tôi']], ['sinä', ['you', 'bạn']], ['hän', ['he, she', 'anh ấy, cô ấy']], ['me', ['we', 'chúng tôi']], ['te', ['you all', 'các bạn']], ['he', ['they', 'họ']]]] },
         { h: ['olla = to be', 'olla = là, ở'], v: ['tab', [['minä olen', 'me olemme'], ['sinä olet', 'te olette'], ['hän on', 'he ovat']]] }],
  v1: [{ h: ['Take off the final -a, then add the ending for the person', 'Bỏ -a ở cuối từ, rồi thêm đuôi theo người nói'], v: [['map', [['puhua', 'puhu']]], ['tab', [['minä', '-n', 'puhun'], ['sinä', '-t', 'puhut'], ['me', '-mme', 'puhumme'], ['te', '-tte', 'puhutte']]]] },
       { h: ['hän doubles, he adds -vat', 'hän nhân đôi, he thêm -vat'], v: ['tab', [['hän', 'u → uu', 'puhuu'], ['he', '-vat', 'puhuvat']]] }],
  neg: [{ h: ['No = en, et, ei + verb', 'Không = en, et, ei + động từ'], v: ['tab', [['minä', 'en puhu'], ['sinä', 'et puhu'], ['hän', 'ei puhu'], ['me', 'emme puhu'], ['te', 'ette puhu'], ['he', 'eivät puhu']]] },
        { h: ['Main verb: no ending', 'Động từ chính: không đuôi'], v: ['map', [['puhun', 'en puhu'], ['puhut', 'et puhu']]] }],
  q: [{ h: ['Verb first, add -ko or -kö', 'Động từ lên đầu, thêm -ko, -kö'], v: ['map', [['Sinä puhut.', 'Puhutko?'], ['Hän asuu.', 'Asuuko hän?']]] },
      { h: ['Question words', 'Từ để hỏi'], v: ['tab', [['missä', ['where', 'ở đâu']], ['mistä', ['where from', 'từ đâu']], ['mihin', ['where to', 'đi đâu']], ['mikä', ['what', 'cái gì']], ['kuka', ['who', 'ai']], ['paljonko', ['how much', 'bao nhiêu']]]] }],
  kpt: [{ h: ['Closed syllable: weak consonant', 'Âm tiết đóng: phụ âm yếu'], v: ['map', [['pankki', 'pankissa'], ['kauppa', 'kaupassa'], ['pöytä', 'pöydällä'], ['ranta', 'rannalla']]] },
        { h: ['Verbs too. hän keeps strong', 'Động từ cũng vậy. hän giữ mạnh'], v: ['tab', [['minä', 'nukun'], ['hän', 'nukkuu']]] }],
  kpt1: [{ h: ['minä sinä me te weak, hän he strong', 'minä sinä me te yếu, hän he mạnh'], v: ['tab', [['minä', 'luen'], ['sinä', 'luet'], ['hän', 'lukee'], ['me', 'luemme'], ['te', 'luette'], ['he', 'lukevat']]] },
         { h: ['Negative: minä form without -n', 'Phủ định: dạng minä bỏ -n'], v: ['map', [['luen', 'en lue'], ['annan', 'ei anna'], ['pidän', 'eivät pidä']]] },
         { h: ['-ko, -kö on the first verb', '-ko, -kö gắn vào động từ đầu'], v: ['map', [['Luet.', 'Luetko?'], ['Hän ei lue.', 'Eikö hän lue?']]] }],
  v23: [{ h: ['Type 2: drop -da', 'Loại 2: bỏ -da'], v: ['map', [['syödä', 'syön'], ['juoda', 'juon']]] },
        { h: ['Learn these two', 'Hai từ đặc biệt'], v: ['map', [['tehdä', 'teen'], ['nähdä', 'näen']]] },
        { h: ['Type 3: drop 2 letters, add e', 'Loại 3: bỏ 2 chữ, thêm e'], v: ['map', [['tulla', 'tulen'], ['mennä', 'menen'], ['opiskella', 'opiskelen']]] }],
  v46: [{ h: ['Type 4: -ta becomes a', 'Loại 4: -ta thành a'], v: ['map', [['haluta', 'haluan'], ['tavata', 'tapaan']]] },
        { h: ['Type 5: -ta becomes -tse', 'Loại 5: -ta thành -tse'], v: ['map', [['tarvita', 'tarvitsen'], ['valita', 'valitsen']]] },
        { h: ['Type 6: -ta becomes -ne', 'Loại 6: -ta thành -ne'], v: ['map', [['lämmetä', 'lämpenee']]] }],
  gen: [{ h: ['-n = whose', '-n = của'], v: ['map', [['Pekka', 'Pekan auto'], ['kauppa', 'kaupan ovi']]] },
        { h: ['my, your…', 'của tôi, của bạn…'], v: ['tab', [['minä', 'minun'], ['sinä', 'sinun'], ['hän', 'hänen'], ['me', 'meidän'], ['te', 'teidän'], ['he', 'heidän']]] }],
  have: [{ h: ['Owner + -lla + on', 'Người có + -lla + on'], v: ['tab', [['minulla on', ['I have', 'tôi có']], ['sinulla on', ['you have', 'bạn có']], ['hänellä on', ['she has', 'cô ấy có']], ['meillä on', ['we have', 'chúng tôi có']]]] },
         { h: ['Not having: ei ole + partitive', 'Không có: ei ole + partitive'], v: ['map', [['Minulla on auto.', 'Minulla ei ole autoa.']]] }],
  in: [{ h: ['-ssa in, -sta from', '-ssa ở, -sta từ'], v: ['tab', [['', ['in', 'ở'], ['from', 'từ']], ['Kokkola', 'Kokkolassa', 'Kokkolasta'], ['koulu', 'koulussa', 'koulusta']]] },
       { h: ['Weak stem, -i becomes -e', 'Thân yếu, -i thành -e'], v: ['map', [['kauppa', 'kaupassa'], ['Suomi', 'Suomessa']]] }],
  nat: [{ h: ['Country, person, origin', 'Nước, người, quê'], v: ['tab', [[['country', 'nước'], ['person', 'người'], ['from', 'từ']], ['Suomi', 'suomalainen', 'Suomesta'], ['Vietnam', 'vietnamilainen', 'Vietnamista'], ['Ruotsi', 'ruotsalainen', 'Ruotsista']]] },
        { h: ['puhua + partitive', 'puhua + partitive'], v: ['map', [['suomi', 'Puhun suomea.'], ['vietnam', 'Puhun vietnamia.']]] }],
  ill: [{ h: ['Into: repeat the vowel + n', 'Vào: lặp nguyên âm + n'], v: ['map', [['talo', 'taloon'], ['kauppa', 'kauppaan'], ['koulu', 'kouluun']]] },
        { h: ['One syllable: h + vowel + n', 'Một âm tiết: h + nguyên âm + n'], v: ['map', [['maa', 'maahan'], ['työ', 'työhön']]] },
        { h: ['Ends in e: -seen', 'Tận cùng e: -seen'], v: ['map', [['huone', 'huoneeseen']]] }],
  on: [{ h: ['-lla on, at, by', '-lla trên, tại, bằng'], v: ['map', [['pöytä', 'pöydällä'], ['bussi', 'bussilla']]] },
       { h: ['-lta from, -lle to', '-lta từ, -lle đến'], v: ['tab', [[['at', 'tại'], ['from', 'từ'], ['to', 'đến']], ['torilla', 'torilta', 'torille']]] },
       { h: ['People and clock times', 'Người và giờ'], v: ['map', [['Anna', 'Annalle'], ['kolme', 'kolmelta']]] }],
  when: [{ h: ['Seasons, parts of day: -lla', 'Mùa, buổi: -lla'], v: ['map', [['talvi', 'talvella'], ['kesä', 'kesällä'], ['aamu', 'aamulla']]] },
         { h: ['Months: -ssa', 'Tháng: -ssa'], v: ['map', [['kesäkuu', 'kesäkuussa']]] },
         { h: ['One day -na, every week -sin', 'Một ngày -na, hằng tuần -sin'], v: ['map', [['maanantai', 'maanantaina'], ['maanantai', 'maanantaisin']]] }],
  adj: [{ h: ['Millainen? = what kind', 'Millainen? = như thế nào'], v: ['map', [['hyvä kurssi', 'Kurssi on hyvä.']]] },
        { h: ['Weather', 'Thời tiết'], v: ['tab', [['On pilvistä.', ['cloudy', 'nhiều mây']], ['Sataa.', ['raining', 'mưa']], ['Tuulee.', ['windy', 'có gió']], ['Aurinko paistaa.', ['sunny', 'nắng']]]] },
        { h: ['After a number: partitive', 'Sau số đếm: partitive'], v: ['map', [['aste', '20 astetta'], ['lumi', 'Sataa lunta.']]] }],
  part: [{ h: ['Short vowel: + a', 'Nguyên âm ngắn: + a'], v: ['map', [['talo', 'taloa'], ['kahvi', 'kahvia']]] },
         { h: ['Long vowel: + ta', 'Nguyên âm dài: + ta'], v: ['map', [['maa', 'maata'], ['työ', 'työtä']]] },
         { h: ['-e: + tta, -nen: -sta', '-e: + tta, -nen: -sta'], v: ['map', [['huone', 'huonetta'], ['nainen', 'naista']]] }],
  partu: [{ h: ['After numbers and amounts', 'Sau số và lượng'], v: ['map', [['kaksi', 'kaksi kahvia'], ['paljon', 'paljon rahaa']]] },
          { h: ['Negative or uncountable', 'Phủ định, không đếm được'], v: ['map', [['En osta', 'En osta autoa.'], ['vesi', 'Juon vettä.']]] },
          { h: ['Verbs with no end point', 'Động từ không có điểm kết'], v: ['map', [['rakastaa', 'Rakastan sinua.'], ['odottaa', 'Odotan bussia.']]] }],
  pl: [{ h: ['Plural: + t', 'Số nhiều: + t'], v: ['map', [['talo', 'talot'], ['kauppa', 'kaupat']]] },
       { h: ['Other cases: -i-', 'Các cách khác: -i-'], v: ['map', [['talossa', 'taloissa']]] },
       { h: ['Partitive plural: -ja, -ita', 'Partitive số nhiều: -ja, -ita'], v: ['map', [['talo', 'taloja'], ['omena', 'omenoita']]] }],
  obj: [{ h: ['Whole and done: -n', 'Trọn vẹn, xong: -n'], v: ['map', [['auto', 'Ostin auton.']]] },
        { h: ['Part, ongoing, negative: partitive', 'Một phần, đang làm, phủ định: partitive'], v: ['map', [['kirja', 'Luen kirjaa.'], ['auto', 'En ostanut autoa.']]] },
        { h: ['Plural -t, commands: base form', 'Số nhiều -t, mệnh lệnh: dạng gốc'], v: ['map', [['omena', 'Söin omenat.'], ['ovi', 'Avaa ovi!']]] }],
  past: [{ h: ['Stem + i', 'Thân + i'], v: ['map', [['puhun', 'puhuin'], ['olen', 'olin']]] },
         { h: ['a, ä, e drop before i', 'a, ä, e rơi trước i'], v: ['map', [['ostan', 'ostin'], ['menen', 'menin'], ['syön', 'söin']]] },
         { h: ['Negative: en + -nut', 'Phủ định: en + -nut'], v: ['map', [['puhuin', 'en puhunut'], ['he puhuivat', 'he eivät puhuneet']]] }],
  perf: [{ h: ['olla + -nut', 'olla + -nut'], v: ['map', [['asua', 'olen asunut'], ['oppia', 'olemme oppineet']]] },
         { h: ['Had done: olin + -nut', 'Đã làm trước đó: olin + -nut'], v: ['map', [['syödä', 'olin syönyt']]] }],
  imp: [{ h: ['minä form without -n', 'Dạng minä bỏ -n'], v: ['map', [['tulen', 'Tule!'], ['puhun', 'Puhu!']]] },
        { h: ['Don\'t: älä', 'Đừng: älä'], v: ['map', [['Tule!', 'Älä tule!']]] },
        { h: ['To several: -kaa, -kää', 'Cho nhiều người: -kaa, -kää'], v: ['map', [['Tule!', 'Tulkaa!'], ['Älä tule!', 'Älkää tulko!']]] }],
  poss: [{ h: ['Owner as an ending', 'Sở hữu bằng đuôi'], v: ['map', [['kirja', 'kirjani'], ['kirja', 'kirjasi']]] },
         { h: ['The endings', 'Các đuôi'], v: ['tab', [['-ni', ['my', 'của tôi']], ['-si', ['your', 'của bạn']], ['-nsa', ['his, her', 'của anh ấy']], ['-mme', ['our', 'của chúng tôi']], ['-nne', ['your, plural', 'của các bạn']]]] }],
  pron: [{ h: ['Pronouns take cases', 'Đại từ cũng chia cách'], v: ['map', [['minä', 'minua'], ['minä', 'minulle'], ['hän', 'hänelle']]] },
         { h: ['this, that, it', 'cái này, cái kia, nó'], v: ['tab', [['tämä', 'nämä'], ['tuo', 'nuo'], ['se', 'ne']]] },
         { h: ['Here and there', 'Ở đây, ở đó'], v: ['tab', [['tässä', ['here', 'ở đây']], ['tuossa', ['there', 'ở đó']], ['tästä', ['from this', 'từ cái này']]]] }],
  cond: [{ h: ['Stem + isi', 'Thân + isi'], v: ['map', [['haluan', 'haluaisin'], ['tulen', 'tulisin']]] },
         { h: ['Polite asking', 'Hỏi lịch sự'], v: ['map', [['Voitko?', 'Voisitko?'], ['Haluan', 'Haluaisin']]] },
         { h: ['If: jos', 'Nếu: jos'], v: ['map', [['jos', 'Jos minulla olisi aikaa, tulisin.']]] }],
  comp: [{ h: ['More: -mpi', 'Hơn: -mpi'], v: ['map', [['iso', 'isompi'], ['vanha', 'vanhempi']]] },
         { h: ['Most: -in. Than: kuin', 'Nhất: -in. Hơn: kuin'], v: ['map', [['iso', 'isoin'], ['pitkä', 'pisin']]] },
         { h: ['Irregular', 'Bất quy tắc'], v: ['map', [['hyvä', 'parempi'], ['parempi', 'paras']]] }],
  ess: [{ h: ['-na = as, on a day', '-na = với tư cách, vào ngày'], v: ['map', [['opiskelija', 'opiskelijana'], ['maanantai', 'maanantaina']]] },
        { h: ['-ksi = becoming', '-ksi = trở thành'], v: ['map', [['lääkäri', 'lääkäriksi'], ['suomi', 'suomeksi']]] }],
  pass: [{ h: ['People in general', 'Người ta nói chung'], v: ['map', [['puhua', 'Suomessa puhutaan suomea.']]] },
         { h: ['Type 1: + taan. Others: + an', 'Loại 1: + taan. Khác: + an'], v: ['map', [['puhua', 'puhutaan'], ['ostaa', 'ostetaan'], ['syödä', 'syödään']]] },
         { h: ['Spoken: we', 'Văn nói: chúng ta'], v: ['map', [['Me menemme.', 'Me mennään!']]] }],
  rec: [{ h: ['Verb + infinitive', 'Động từ + nguyên mẫu'], v: ['map', [['haluan', 'haluan oppia'], ['täytyy', 'minun täytyy mennä']]] },
        { h: ['Fixed cases', 'Cách cố định'], v: ['map', [['pitää', 'Pidän musiikista.'], ['ajatella', 'Ajattelen sinua.']]] },
        { h: ['Going to do: -maan', 'Đi làm gì: -maan'], v: ['map', [['uida', 'menen uimaan']]] }],
  post: [{ h: ['Genitive + place word', 'Sở hữu cách + từ vị trí'], v: ['map', [['talo', 'talon edessä']]] },
         { h: ['Place words', 'Từ vị trí'], v: ['tab', [['edessä', ['in front', 'phía trước']], ['takana', ['behind', 'phía sau']], ['alla', ['under', 'dưới']], ['päällä', ['on top', 'bên trên']], ['vieressä', ['next to', 'bên cạnh']], ['kanssa', ['with', 'cùng với']]]] },
         { h: ['They move too', 'Chúng cũng chuyển động'], v: ['tab', [[['at', 'ở'], ['to', 'đến'], ['from', 'từ']], ['alla', 'alle', 'alta']]] }],
  clit: [{ h: ['-kin = too', '-kin = cũng'], v: ['map', [['minä', 'Minäkin tulen.']]] },
         { h: ['-kaan = not either', '-kaan = cũng không'], v: ['map', [['minä', 'En minäkään tule.']]] },
         { h: ['-han softens', '-han làm mềm câu'], v: ['map', [['Tulet?', 'Tulethan?']]] }],
  time: [{ h: ['Days -na, seasons -lla', 'Ngày -na, mùa -lla'], v: ['map', [['tiistai', 'tiistaina'], ['kesä', 'kesällä']]] },
         { h: ['How long, within, ago', 'Bao lâu, trong vòng, trước'], v: ['tab', [['kaksi tuntia', ['for two hours', 'trong hai tiếng']], ['tunnissa', ['within an hour', 'trong vòng một tiếng']], ['viikko sitten', ['a week ago', 'một tuần trước']]]] },
         { h: ['Next and last', 'Tới và trước'], v: ['tab', [['ensi viikolla', ['next week', 'tuần tới']], ['viime vuonna', ['last year', 'năm ngoái']]]] }]
};
// 'stem|ending' shows the join; [en, vi] is plain meaning text
const splitHtml = c => { const [a, b] = c.split('|'); return paint(a) + '<span class="vj">+</span>' + endHtml(b, harmOf(a + b)); };
const cellHtml = c => Array.isArray(c) ? '<span class="vt">' + esc(c[isVi() ? 1 : 0]) + '</span>' : c.includes('|') ? splitHtml(c) : c.startsWith('-') ? endHtml(c, harmOf(c)) : paint(c);
const pairHtml = (a, b) => Array.isArray(a) || b.includes('|') ? '<div class="vp">' + cellHtml(a) + '<span class="ar">→</span>' + cellHtml(b) + '</div>' : /\s/.test(a + b) || a === b ? '<div class="vp">' + paint(a) + '<span class="ar">→</span>' + paint(b) + '</div>' : morphView(a, b).replace('class="mv"', 'class="mv vp"') || '<div class="vp">' + paint(a) + '<span class="ar">→</span>' + paint(b) + '</div>';
const visHtml = v => {
  if (!v) return '';
  if (Array.isArray(v[0])) return v.map(visHtml).join('');
  const fin = c => typeof c === 'string' && !c.startsWith('-') && /[a-zäöA-ZÄÖ]/.test(c) && !/→/.test(c) && typeof meanOf === 'function';
  const vm = c => { if (!fin(c)) return ''; const m = phraseMean(c); return m ? '<small class="vm">' + esc(m) + '</small>' : ''; };
  const cell = (c, end, solo) => {
    if (fin(c) && /\s/.test(c.replace(/\|/g, '').trim()) && !c.includes('|')) return solo && typeof MWE !== 'undefined' && MWE[c.toLowerCase().replace(/[.,!?:;…]+$/, '')] ? cellHtml(c) : il(c);
    let h = typeof c === 'string' && end && !c.includes('|') && !c.startsWith('-') && c.endsWith(end) && c.length > end.length ? cellHtml(c.slice(0, -end.length) + '|' + end) : cellHtml(c);
    return h + (solo ? '' : vm(c));
  };
  if (v[0] === 'map') return '<div class="vmap">' + v[1].map(([a, b]) => { const ma = fin(a) ? phraseMean(a) : '', mb = fin(b) ? phraseMean(b) : '';
    return '<div class="vpw">' + pairHtml(a, b) + (ma || mb ? '<small class="vm">' + esc(ma) + (ma && mb ? ' → ' : '') + esc(mb) + '</small>' : '') + '</div>'; }).join('') + '</div>';
  if (v[0] === 'tab') {
    const PRON = ['minä', 'sinä', 'hän', 'me', 'te', 'he'];
    const person = v[1].every(r => r.length === 3 && PRON.includes(String(r[0]).toLowerCase()) && typeof r[1] === 'string' && r[1].startsWith('-'));
    const head = person ? '<tr class="vh2"><td>' + esc(L2('Who', 'Ai')) + '</td><td>' + esc(L2('Ending', 'Đuôi')) + '</td><td>' + esc(L2('Result', 'Kết quả')) + '</td></tr>' : '';
    return '<table class="vtab">' + head + v[1].map(r => { const ei = r.findIndex(c => typeof c === 'string' && /^-[a-zäö]+$/.test(c)); const end = ei >= 0 ? r[ei].slice(1) : '', solo = r.some(Array.isArray) && r.filter(fin).length === 1;
      return '<tr>' + r.map((c, i) => '<td>' + cell(c, i > ei ? end : '', solo) + '</td>').join('') + '</tr>'; }).join('') + '</table>';
  }
  if (v[0] === 'flow') {
    const br = (lab, [r, ex]) => '<div class="vbr"><span class="vyn">' + esc(lab) + '</span><span class="ar">→</span>' + cellHtml(r) + '<span class="vex">' + paint(ex) + '</span></div>';
    return '<div class="vflow"><div class="vq">' + hl(v[1][isVi() ? 1 : 0]) + '</div>' + br(t('yes'), v[2]) + br(t('no'), v[3]) + '</div>';
  }
  return '';
};

// tap a grammar term to see what it means
const GL = {
  stem: [['stem'], ['thân'], ['The part before the ending: puhu in puhun.', 'Phần đứng trước đuôi: puhu trong puhun.']],
  end: [['ending', 'endings'], ['đuôi'], ['Letters added at the end of a word: -ssa = in.', 'Chữ gắn vào cuối từ: -ssa = ở.']],
  part: [['partitive'], ['partitive'], ['A form for some of, after numbers, and after no: kahvi → kahvia.', 'Dạng chỉ một phần, dùng sau số đếm và trong câu phủ định: kahvi → kahvia.']],
  closed: [['closed syllable', 'closed'], ['âm tiết đóng', 'đóng'], ['A syllable that ends in a consonant: pas in kau-pas-sa.', 'Âm tiết kết thúc bằng phụ âm: pas trong kau-pas-sa.']],
  open: [['open syllable'], ['âm tiết mở'], ['A syllable that ends in a vowel: lo in ta-lo.', 'Âm tiết kết thúc bằng nguyên âm: lo trong ta-lo.']],
  weak: [['weak', 'strong'], ['yếu', 'mạnh'], ['Strong kauppa, weak kaupa-. KPT switches between them.', 'Mạnh kauppa, yếu kaupa-. KPT đổi qua lại giữa hai dạng.']],
  inf: [['dictionary form', 'infinitive'], ['nguyên mẫu'], ['The form in the dictionary: puhua, olla.', 'Dạng trong từ điển: puhua, olla.']],
  pers: [['person'], ['ngôi'], ['Who does it: minä, sinä, hän, me, te, he.', 'Ai làm: minä, sinä, hän, me, te, he.']],
  harm: [['vowel harmony', 'vowels'], ['nguyên âm'], ['a o u and ä ö y never mix. The ending follows the word.', 'a o u và ä ö y không đi chung. Đuôi theo từ.']],
  kpt: [['KPT'], ['KPT'], ['k, p, t change between strong and weak: kauppa → kaupassa.', 'k, p, t đổi giữa mạnh và yếu: kauppa → kaupassa.']],
  gen: [['genitive'], ['sở hữu cách'], ['The -n form for whose: Pekan auto.', 'Dạng -n chỉ của ai: Pekan auto.']],
  case: [['case', 'cases'], ['cách'], ['A set of endings that do the job of words like in, from, to.', 'Bộ đuôi làm việc của các từ như ở, từ, đến.']],
  ptc: [['participle', 'participles'], ['phân từ'], ['A verb form used like an adjective: puhuva mies, suljettu ovi.', 'Dạng động từ dùng như tính từ: puhuva mies, suljettu ovi.']],
  pass: [['passive'], ['bị động'], ['People in general do it, no one named: puhutaan, puhuttiin.', 'Người ta nói chung làm, không nêu ai: puhutaan, puhuttiin.']],
  cond: [['conditional'], ['điều kiện'], ['Would: tulisin, olisin tullut.', 'Sẽ, lẽ ra: tulisin, olisin tullut.']],
  syl: [['syllable'], ['âm tiết'], ['A beat of a word: ta-lo has two.', 'Một nhịp của từ: ta-lo có hai.']]
};
const glHtml = text => {
  const k = isVi() ? 1 : 0, terms = [];
  for (const [id, g] of Object.entries(GL)) for (const w of g[k]) terms.push([w, id]);
  terms.sort((a, b) => b[0].length - a[0].length);
  const re = new RegExp('(^|[^\\p{L}])(' + terms.map(x => x[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?=$|[^\\p{L}])', 'giu');
  let out = '', last = 0, m;
  while ((m = re.exec(text))) {
    const st = m.index + m[1].length, w = m[2], id = terms.find(x => x[0].toLowerCase() === w.toLowerCase())[1];
    out += hl(text.slice(last, st)) + '<button type="button" class="gl" data-g="' + id + '">' + esc(w) + '</button>';
    last = st + w.length; re.lastIndex = last;
  }
  return out + hl(text.slice(last));
};
const glShow = id => { const g = GL[id], k = isVi() ? 1 : 0; infoCard([['', g[2][k]]]); $('th').textContent = g[k][0]; };

// added units
Object.assign(VIS, {"stem":[{"h":["Find the stem: genitive without -n","Tìm thân: sở hữu cách bỏ -n"],"v":["map",[["kieli","kielen"],["nainen","naisen"]]]},{"h":["Old -i words: i → e","Từ cũ đuôi -i: i → e"],"v":["tab",[["kieli","kielessä",["old","cũ"]],["Suomi","Suomessa",["old","cũ"]],["bussi","bussissa",["new","mới"]]]]},{"h":["-si → -de-, -nen → -se-","-si → -de-, -nen → -se-"],"v":["map",[["vesi","vedessä"],["käsi","kädessä"],["nainen","naisen"]]]},{"h":["-e → -ee-, -as → -aa-","-e → -ee-, -as → -aa-"],"v":["map",[["huone","huoneessa"],["vieras","vieraalle"],["kallis","kalliin"]]]}],"rkpt":[{"h":["Weak basic form, strong when used","Dạng gốc yếu, khi chia thành mạnh"],"v":["map",[["tavata","tapaan"],["luvata","lupaan"]]]},{"h":["-ata verbs, -as and -e nouns","Động từ -ata, danh từ -as, -e"],"v":["map",[["hypätä","hyppään"],["rikas","rikkaan"],["sade","sateen"]]]}],"exist":[{"h":["Place first, then on","Nơi chốn trước, rồi on"],"v":["map",[[["a book on the table","trên bàn có sách"],"Pöydällä on kirja."]]]},{"h":["Some, or many: partitive","Một ít, hoặc nhiều: partitive"],"v":["map",[["maito","Kaupassa on maitoa."],["lapset","Puistossa on lapsia."]]]},{"h":["No: ei ole. Question: Onko","Không có: ei ole. Hỏi: Onko"],"v":["map",[["on maitoa","ei ole maitoa"],["Täällä on vessa.","Onko täällä vessaa?"]]]}],"agree":[{"h":["Same ending on both","Cả hai cùng đuôi"],"v":["tab",[["iso talo","isossa talossa"],["kuuma kahvi","kuumaa kahvia"],["hyvä opettaja","hyvän opettajan"]]]},{"h":["Each word keeps its own stem","Mỗi từ giữ thân riêng"],"v":["map",[["uusi auto","uudella autolla"],["vanha talo","vanhat talot"]]]}],"conj":[{"h":["and, but, or","và, nhưng, hoặc"],"v":["tab",[["ja",["and","và"]],["mutta",["but","nhưng"]],["vaan",["but rather, after a no","mà là, sau phủ định"]],["tai",["or","hoặc"]],["vai",["or, in questions","hay, trong câu hỏi"]]]]},{"h":["Comma, then the linking word","Dấu phẩy, rồi từ nối"],"v":["tab",[["että",["that","rằng"]],["koska",["because","vì"]],["kun",["when","khi"]],["jos",["if","nếu"]]]]}],"pl2":[{"h":["Plural of: -jen, -ien, -ten","Số nhiều sở hữu: -jen, -ien, -ten"],"v":["map",[["talo","talojen"],["poika","poikien"],["nainen","naisten"]]]},{"h":["Plural places: + i + ending","Số nhiều nơi chốn: + i + đuôi"],"v":["map",[["talossa","taloissa"],["asunnossa","asunnoissa"]]]},{"h":["Before i: a → o, ä drops","Trước i: a → o, ä rơi"],"v":["map",[["kauppa","kaupoissa"],["kylä","kylissä"]]]}],"objp":[{"h":["Object forms end in -t","Dạng tân ngữ có đuôi -t"],"v":["tab",[["minä","minut"],["sinä","sinut"],["hän","hänet"],["me","meidät"],["te","teidät"],["he","heidät"]]]},{"h":["Love, help, wait: partitive","Yêu, giúp, đợi: partitive"],"v":["map",[["rakastaa","Rakastan sinua."],["auttaa","Autan sinua."]]]}],"joka":[{"h":["joka = who, which","joka = người mà, cái mà"],"v":["map",[[["the woman who speaks","người phụ nữ đang nói"],"nainen, joka puhuu"]]]},{"h":["joka takes cases","joka chia cách"],"v":["tab",[["jossa",["in which","ở đó"]],["josta",["from which","từ đó"]],["johon",["to which","đến đó"]],["jonka",["whose, which","của nó, cái mà"]],["jota",["partitive","partitive"]]]]},{"h":["Plural: jotka","Số nhiều: jotka"],"v":["map",[["joka","jotka"]]]}],"modal":[{"h":["can, know how, may + dictionary form","có thể, biết, được + nguyên mẫu"],"v":["tab",[["voin tulla",["I can come","tôi có thể đến"]],["osaan uida",["I can swim","tôi biết bơi"]],["saanko tulla",["may I come","tôi đến được không"]]]]},{"h":["Must: minun täytyy","Phải: minun täytyy"],"v":["map",[["minä","minun täytyy"],["hän","hänen täytyy"]]]},{"h":["pitää = have to. ei saa = not allowed","pitää = phải. ei saa = không được"],"v":["map",[["täytyy","minun pitää mennä"],["saa","ei saa tupakoida"]]]}],"puhe":[{"h":["Short pronouns","Đại từ ngắn"],"v":["tab",[["minä","mä"],["sinä","sä"],["hän","se"],["he","ne"]]]},{"h":["We = passive","Chúng tôi = bị động"],"v":["map",[["me menemme","me mennään"],["emme mene","me ei mennä"]]]},{"h":["Sounds drop","Âm bị rơi"],"v":["map",[["olen","oon"],["ei ole","ei oo"],["minun","mun"],["tämä","tää"]]]}]});

// added units
Object.assign(VIS, {"condp":[{"h":["Would have: olisin + -nut","Lẽ ra đã: olisin + -nut"],"v":["map",[["tulisin","olisin tullut"],["auttaisi","olisi auttanut"]]]},{"h":["jos + olisin + -nut","jos + olisin + -nut"],"v":["map",[[["if I had known","nếu tôi biết"],"jos olisin tiennyt"]]]},{"h":["Plural: -neet","Số nhiều: -neet"],"v":["map",[["olisin tullut","olisimme tulleet"]]]}],"ppass":[{"h":["Was done: -ttiin","Đã được làm: -ttiin"],"v":["map",[["puhutaan","puhuttiin"],["syödään","syötiin"],["tehdään","tehtiin"]]]},{"h":["Was not done: ei + -ttu","Không được làm: ei + -ttu"],"v":["map",[["puhuttiin","ei puhuttu"],["syötiin","ei syöty"]]]},{"h":["Has been done: on + -ttu","Đã được làm: on + -ttu"],"v":["map",[["tehdä","on tehty"],["kääntää","on käännetty"]]]}],"inf3":[{"h":["Going to do: he form, -vat → -maan","Đi làm gì: dạng he, -vat → -maan"],"v":["tab",[["uida","uivat","uimaan"],["ostaa","ostavat","ostamaan"],["syödä","syövät","syömään"]]]},{"h":["Doing now -massa, back from -masta","Đang làm -massa, vừa làm về -masta"],"v":["tab",[["olen uimassa",["I am swimming","tôi đang bơi"]],["tulen uimasta",["back from swimming","vừa bơi về"]]]]},{"h":["Without doing: -matta","Mà không làm: -matta"],"v":["map",[["syödä","syömättä"],["sanoa","sanomatta"]]]}],"ptc":[{"h":["-va = doing now","-va = đang làm"],"v":["map",[["puhuvat","puhuva mies"],["kiehuvat","kiehuva vesi"]]]},{"h":["-nut = has happened","-nut = đã xảy ra"],"v":["map",[["väsyä","väsynyt"],["valmistua","valmistunut"]]]},{"h":["-ttu = done to it","-ttu = đã được làm"],"v":["map",[["sulkea","suljettu ovi"],["tehdä","tehty työ"]]]}],"inf2":[{"h":["While, when: -essa","Trong khi, khi: -essa"],"v":["map",[["tulla","tullessa"],["lukea","lukiessa"],["syödä","syödessä"]]]},{"h":["Who: add -ni, -si","Ai làm: thêm -ni, -si"],"v":["tab",[["tullessani",["when I come","khi tôi đến"]],["tullessasi",["when you come","khi bạn đến"]]]]},{"h":["By doing: -en","Vừa làm vừa: -en"],"v":["map",[["laulaa","laulaen"],["kuunnella","kuunnellen"]]]}]});

Object.assign(VIS, {
  puhe2: [{ h: ['Written, then spoken', 'Văn viết, rồi văn nói'], v: ['map', [['minulla', 'mulla'], ['tämä', 'tää'], ['kaksi', 'kaks'], ['kiitos', 'kiitti']]] },
          { h: ['Verbs get shorter', 'Động từ ngắn lại'], v: ['map', [['olet', 'oot'], ['tulet', 'tuut'], ['he menevät', 'ne menee']]] },
          { h: ['-ko becomes -ks', '-ko thành -ks'], v: ['map', [['onko', 'onks'], ['mennäänkö', 'mennäänks']]] }],
  fam: [{ h: ['The person who does it', 'Người làm việc đó'], v: ['map', [['opiskella', 'opiskelija'], ['myydä', 'myyjä'], ['opettaa', 'opettaja']]] },
        { h: ['The activity', 'Hoạt động'], v: ['map', [['opiskella', 'opiskelu'], ['siivota', 'siivous'], ['lukea', 'lukeminen']]] },
        { h: ['A place or a collection', 'Nơi chốn hoặc tập hợp'], v: ['map', [['kirja', 'kirjasto'], ['sana', 'sanasto']]] },
        { h: ['A person from a place', 'Người đến từ một nơi'], v: ['map', [['Kokkola', 'kokkolalainen'], ['Vietnam', 'vietnamilainen']]] }]
});
