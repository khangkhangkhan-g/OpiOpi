// ---------- language: one toggle, EN or VI ----------
const TT = {
  en: { fc_t: 'Flashcards', fc_y: 'Know it', fc_n: 'Again', sound: 'Sounds and vibration', nov1: 'This device has no Finnish voice yet.', nov2: 'Without it the app cannot read aloud.', nov3: 'Add the voice', ref_t: 'Look things up', ref_g: 'Grammar tables', ref_p: 'Everyday phrases', ref_open: 'Grammar tables', set_pl: 'Placement', pl_go: 'Start', set_rem: 'Reminder', set_data: 'Data', set_bk: 'Backup', bk_save: 'Save', bk_open: 'Restore', revfirst: 'Review first', ndue: n => n + ' to review', settings: 'Settings', set_learn: 'Learning', set_look: 'Display', set_hide: 'Hide meanings', set_hides: 'Tap it when you need it', set_theme: 'Theme', th_a: 'Auto', th_l: 'Light', th_d: 'Dark', set_lang: 'Language', set_voice: 'Voice', set_goal: 'Goal', set_text: 'Text size', set_auto: 'Auto next', sp0: 'Slow', sp1: 'Normal', sp2: 'Fast', tx0: 'Normal', tx1: 'Large', numbers: 'Numbers', ch1: 'Chapter 1', how: 'How it works', gotit: 'Got it', cont: 'Continue', practice2: 'Practice', wtitle: 'Write sentences', wsub: 'Short to long, then free writing', w_order: 'Put the words in order', w_rewrite: 'Write the whole sentence, change the word in brackets', w_trans: 'Write it in Finnish', w_join: 'Join into one sentence', w_free: 'Free writing', wtype: 'Type the whole sentence', wtap: 'Tap the words in order', worder: 'Correct, other word order', conj: 'Verb forms', conjsub: 'Every person and tense, endless', passimp: 'Passive and command', rev: 'More practice', revh: 'Review', warm: 'Warm-up', mixed: 'All the ideas together.', weak: 'Weak spot: ', endless: 'Questions made for you', plan: n => n + ' warm-up questions, then the new unit', idea: (a, b) => 'Idea ' + a + ' of ' + b, mixl: 'Mixed round', yes: 'Yes', no: 'No', reading: 'Listen and read', rdsub: 'A story in Kokkola, A1 to B1', st_listen: 'Listen first', st_read: 'Read and listen', st_hunt: 'Find the words', st_say: 'Say it',
    st_write: 'Write', listenq: 'Listen first, then read.', playall: 'Play all', showtr: 'Show meaning', hidetr: 'Hide meaning', tapword: 'Tap a word for its meaning.',
    huntq: 'Tap the words: ', found: (a, b) => a + ' of ' + b + ' found', dictq: 'Type what you hear.', shadowq: 'Listen, then say it aloud.', showmodel: 'Show example', model: 'Example',
    nogloss: 'No note for this word yet.',
    numsub: 'Listen and speak: prices, times, dates', grammar: 'Grammar', grsub: 'From vowel harmony to the passive',
    vocab: 'Vocabulary', vosub: 'Words from your course', practice: 'Practice', listen: 'Listen', speak: 'Speak', upto: 'Up to',
    voice: 'Voice', slow: 'Slow', normal: 'Normal', real: 'Real life', done: 'Done',
    novoice: '<b>No Finnish voice found.</b> On Android: Settings, Text-to-speech output, Google, Install voice data, Suomi. Then reopen.',
    nospeak: '<b>This browser cannot speak.</b> Open the page in Chrome on your phone.',
    listening: 'Listening…', speaknow: 'Speak now', notcaught: 'Not caught. Try again', of: ' of ', slowv: 'slow voice', realv: 'real-life voice',
    vnote1: 'Real life: fast', vnote2: 'Real life: fast, with yks, kaks', next: 'Next', hear: 'Hear answer', check: 'Check', showans: 'Show answer',
    written: 'Written form: ', inrow: ' in a row', correct: 'Correct', notq: 'Not quite', answer: 'Answer', heard: 'Heard: ', you: 'You: ',
    backmin: 'Back for review in a minute.', said: 'I said it', missed: 'I missed it', right: ' right', weakest: '. Weakest: ', notyet: 'Not practised yet.',
    lessonof: n => n + ' lesson', new: 'New', startp: 'Start practising', goal: 'goal met today', ofday: n => 'of ' + n + ' today',
    due: 'items due', examples: 'Examples', words: 'Words', start: 'Start practice', backp: 'Back to practice', nextu: 'Next unit', again: 'Try again',
    home: 'Home', finish: 'Finish', loose: 'Correct, mind ä ö', soon: 'Back for review soon.', revof: 'Review: ', rightof: (r, n) => r + ' of ' + n + ' right. ',
    udone: 'Unit done.', pass: '80% finishes the unit.', rdone: 'Review done.', misses: 'Misses come back in Practice.', alldone: 'All lessons done.',
    lv: { A1: 'A1 Basics', A2: 'A2 Building sentences', B1: 'B1 Going further', B2: 'B2 Fluent' } },
  vi: { fc_t: 'Thẻ từ', fc_y: 'Đã nhớ', fc_n: 'Chưa nhớ', sound: 'Âm thanh và rung', nov1: 'Máy chưa có giọng đọc tiếng Phần Lan.', nov2: 'Thiếu giọng này thì app không đọc thành tiếng được.', nov3: 'Cài giọng đọc', ref_t: 'Tra cứu', ref_g: 'Bảng ngữ pháp', ref_p: 'Câu dùng hằng ngày', ref_open: 'Bảng ngữ pháp', set_pl: 'Xếp lớp', pl_go: 'Làm bài', set_rem: 'Nhắc học', set_data: 'Dữ liệu', set_bk: 'Sao lưu', bk_save: 'Lưu', bk_open: 'Khôi phục', revfirst: 'Ôn trước', ndue: n => n + ' câu cần ôn', settings: 'Cài đặt', set_learn: 'Học', set_look: 'Hiển thị', set_hide: 'Ẩn nghĩa câu', set_hides: 'Chạm vào khi cần xem', set_theme: 'Giao diện', th_a: 'Tự động', th_l: 'Sáng', th_d: 'Tối', set_lang: 'Ngôn ngữ', set_voice: 'Giọng đọc', set_goal: 'Mục tiêu', set_text: 'Cỡ chữ', set_auto: 'Tự sang câu', sp0: 'Chậm', sp1: 'Vừa', sp2: 'Nhanh', tx0: 'Vừa', tx1: 'Lớn', numbers: 'Số', ch1: 'Chương 1', how: 'Cách dùng', gotit: 'Đã hiểu', cont: 'Học tiếp', practice2: 'Luyện tập', wtitle: 'Viết câu', wsub: 'Từ câu ngắn đến câu dài, rồi viết tự do', w_order: 'Sắp xếp thành câu', w_rewrite: 'Viết lại cả câu, chia từ trong ngoặc', w_trans: 'Viết câu bằng tiếng Phần Lan', w_join: 'Nối thành một câu', w_free: 'Viết tự do', wtype: 'Gõ cả câu', wtap: 'Chạm các từ theo thứ tự', worder: 'Đúng, khác trật tự', conj: 'Chia động từ', conjsub: 'Mọi ngôi, mọi thì, không giới hạn', passimp: 'Bị động và mệnh lệnh', rev: 'Luyện thêm', revh: 'Ôn lại', warm: 'Khởi động', mixed: 'Tất cả các ý cùng lúc.', weak: 'Điểm yếu: ', endless: 'Câu hỏi tạo riêng cho bạn', plan: n => n + ' câu khởi động, rồi bài mới', idea: (a, b) => 'Ý ' + a + ' trên ' + b, mixl: 'Vòng trộn', yes: 'Có', no: 'Không', reading: 'Nghe và đọc', rdsub: 'Truyện ở Kokkola, A1 đến B1', st_listen: 'Nghe trước', st_read: 'Đọc và nghe', st_hunt: 'Tìm từ', st_say: 'Nói theo',
    st_write: 'Viết', listenq: 'Nghe trước, rồi mới đọc.', playall: 'Nghe cả bài', showtr: 'Hiện nghĩa', hidetr: 'Ẩn nghĩa', tapword: 'Chạm từ để xem nghĩa.',
    huntq: 'Chạm các từ: ', found: (a, b) => 'Tìm được ' + a + ' trên ' + b, dictq: 'Gõ lại câu bạn nghe.', shadowq: 'Nghe rồi đọc to theo.', showmodel: 'Xem câu mẫu', model: 'Câu mẫu',
    nogloss: 'Từ này chưa có ghi chú.',
    numsub: 'Nghe và nói: giá, giờ, ngày tháng', grammar: 'Ngữ pháp', grsub: 'Từ hài hoà nguyên âm đến thể bị động',
    vocab: 'Từ vựng', vosub: 'Từ trong bài học của bạn', practice: 'Luyện tập', listen: 'Nghe', speak: 'Nói', upto: 'Đến',
    voice: 'Giọng', slow: 'Chậm', normal: 'Thường', real: 'Đời thường', done: 'Xong',
    novoice: '<b>Không có giọng tiếng Phần Lan.</b> Trên Android: Cài đặt, Chuyển văn bản thành giọng nói, Google, Cài dữ liệu giọng nói, Suomi. Rồi mở lại.',
    nospeak: '<b>Trình duyệt này không đọc được.</b> Mở trang bằng Chrome trên điện thoại.',
    listening: 'Đang đọc…', speaknow: 'Nói đi', notcaught: 'Chưa nghe rõ. Thử lại', of: ' trên ', slowv: 'giọng chậm', realv: 'giọng đời thường',
    vnote1: 'Đời thường: nhanh', vnote2: 'Đời thường: nhanh, có yks, kaks', next: 'Tiếp', hear: 'Nghe đáp án', check: 'Kiểm tra', showans: 'Xem đáp án',
    written: 'Dạng viết: ', inrow: ' câu liên tiếp', correct: 'Đúng', notq: 'Chưa đúng', answer: 'Đáp án', heard: 'Nghe được: ', you: 'Bạn: ',
    backmin: 'Sẽ ôn lại sau một phút.', said: 'Tôi nói được', missed: 'Tôi chưa nói được', right: ' đúng', weakest: '. Yếu nhất: ', notyet: 'Chưa luyện.',
    lessonof: n => 'Bài học ' + n.toLowerCase(), new: 'Mới', startp: 'Bắt đầu luyện', goal: 'đạt mục tiêu hôm nay', ofday: n => 'trên ' + n + ' hôm nay',
    due: 'câu cần ôn', examples: 'Ví dụ', words: 'Từ', start: 'Bắt đầu luyện', backp: 'Quay lại bài tập', nextu: 'Bài tiếp', again: 'Làm lại',
    home: 'Trang chủ', finish: 'Xong', loose: 'Đúng, chú ý ä ö', soon: 'Sẽ ôn lại sớm.', revof: 'Ôn tập: ', rightof: (r, n) => 'Đúng ' + r + ' trên ' + n + '. ',
    udone: 'Xong bài.', pass: 'Cần 80% để qua bài.', rdone: 'Ôn xong.', misses: 'Câu sai sẽ quay lại trong Luyện tập.', alldone: 'Xong hết các bài.',
    lv: { A1: 'A1 Cơ bản', A2: 'A2 Xây dựng câu', B1: 'B1 Nâng cao', B2: 'B2 Thành thạo' } }
};
const isVi = () => typeof S !== 'undefined' && S.lang === 'vi';
const t = k => (isVi() ? TT.vi : TT.en)[k];
// English hint pieces shown under the sentence, in Vietnamese
const HV = { 'in the house': 'trong nhà', 'in the village': 'trong làng', 'in Helsinki': 'ở Helsinki', 'at school': 'ở trường', 'in the forest': 'trong rừng',
  'on the table': 'trên bàn', 'from the car': 'từ xe', 'at work': 'ở chỗ làm', 'she': 'cô ấy', 'you': 'bạn', 'plural': 'số nhiều', 'in the shop': 'trong cửa hàng',
  'at the beach': 'ở bãi biển', 'in the bank': 'ở ngân hàng', 'where': 'ở đâu', 'where from': 'từ đâu', 'where to': 'đi đâu', 'how much': 'bao nhiêu',
  'I': 'tôi', 'we': 'chúng tôi', 'at': 'ở', 'in the bags': 'trong các túi', 'some apples': 'vài quả táo', 'dogs': 'chó nói chung', 'to everyone': 'với mọi người',
  'my book': 'sách của tôi', 'your name': 'tên bạn', 'my name': 'tên tôi', 'your phone': 'điện thoại của bạn', 'in our home': 'trong nhà chúng tôi',
  'his mother': 'mẹ anh ấy', 'that': 'kia', 'over there': 'ở đằng kia', 'these': 'những cái này', 'it': 'nó', 'could you': 'bạn có thể',
  'tallest': 'cao nhất', 'best': 'tốt nhất', 'more expensive': 'đắt hơn', 'as a child': 'hồi nhỏ', 'in Finnish': 'bằng tiếng Phần Lan', 'to swim': 'đi bơi',
  'next to': 'bên cạnh', 'under': 'dưới', 'moving': 'chuyển động', 'behind': 'phía sau', 'with': 'cùng với', 'on top': 'bên trên', 'too': 'cũng',
  'either': 'cũng không', 'softening': 'làm mềm câu', 'of course': 'tất nhiên', 'in winter': 'vào mùa đông', 'ago': 'trước đây', 'next': 'tới', 'last': 'trước',
  'within': 'trong vòng', 'what country': 'nước nào', 'negative question': 'câu hỏi phủ định', 'every week': 'hằng tuần', 'what kind': 'như thế nào',
  'opposite': 'trái nghĩa', 'in Kokkola': 'ở Kokkola', 'children': 'trẻ em', 'present': 'hiện tại', 'negative': 'phủ định', 'past': 'quá khứ', 'past negative': 'quá khứ phủ định', 'conditional': 'điều kiện', 'perfect': 'hoàn thành', 'when you': 'khi bạn', 'spoken': 'văn nói', 'from Kokkola': 'từ Kokkola', 'wind': 'gió', 'flower': 'hoa', 'cold': 'lạnh', 'bright': 'sáng', 'new': 'mới', 'cloudy': 'nhiều mây' };
const hintL = h => isVi() ? h.split(', ').map(x => HV[x] || x).join(', ') : h;
const KV = { Ask: 'Hỏi', Say: 'Nói', Repeat: 'Nhắc lại' };
const LESSONS_VI = {
  num: { t: 'Số đếm', lead: 'Các mảnh nhỏ ghép thành một từ.',
    secs: [['Âm', 'Đọc như viết. Nhấn âm tiết đầu của mỗi mảnh. Chữ đôi đọc dài.'], ['0 đến 10', 'Học thuộc.'], ['11 đến 19', 'Số + toista.'],
      ['Hàng chục', 'Số + kymmentä. Chỉ 10 là kymmenen.'], ['Chục và đơn vị', 'Viết liền, không cách.'], ['Hàng trăm', '100 sata. Từ 200: số + sataa.'],
      ['Hàng nghìn', '1 000 tuhat. Từ 2 000: số + tuhatta.'], ['Vì sao có -a?', 'Sau mọi số trừ một, từ đi sau ở partitive: sataa, tuhatta, euroa.'],
      ['Dạng nói', 'Dạng rút gọn khi nói, dùng ở giọng Đời thường.']],
    tip: ['Mẹo', 'toista = 11 đến 19, kymmentä hoặc kyt = hàng chục, sataa = hàng trăm, tuhatta = hàng nghìn.'] },
  time: { t: 'Giờ', lead: 'Đồng hồ 24 giờ, viết bằng dấu chấm: 14.30.',
    secs: [['Kello on', 'Bây giờ là. Hỏi: Paljonko kello on?'], ['Giờ, phút', 'Giờ trước, phút sau.'], ['Dưới 10 phút', 'Thêm nolla.'],
      ['Giờ chẵn', 'tasan = đúng.'], ['Giờ nói thường', 'Kiểu 12 giờ. puoli kolme = 2.30, không phải 3.30.']],
    tip: ['Ký hiệu', 'klo = kello: klo 14.30.'] },
  price: { t: 'Giá tiền', lead: 'Euro trước, cent sau. Dấu phẩy cho số lẻ: 3,50 €.',
    secs: [['Một hay nhiều', '1 euro, còn lại dùng partitive: euroa, senttiä.'], ['Ghép lại', 'Euro đứng trước.'], ['Ở quầy', 'Thường chỉ nói hai số.']],
    tip: ['Gõ', '3,50 và 3.50 đều được.'] },
  pair: { t: 'Cặp số', lead: 'Đầu giống nhau, đuôi khác nhau. Nghe hết câu.',
    secs: [['toista hay kymmentä', 'toista = 11 đến 19, kymmentä = một chục tròn.'], ['sataa hay tuhatta', 'Hàng trăm hay hàng nghìn.']],
    tip: ['Cách làm', 'Nghe, rồi chạm số đúng. Chỉ luyện nghe.'] },
  phone: { t: 'Điện thoại', lead: 'Đọc từng chữ số, theo nhóm, ngắt ngắn.',
    secs: [['Chữ số', '040, rồi 123, rồi 4567.'], ['Di động', 'Bắt đầu bằng 04 hoặc 050, nên đầu tiên nghe nolla.'], ['Câu hay dùng', 'Hỏi số, nhờ đọc lại chậm.']],
    tip: ['Giọng đời thường', 'Chữ số thành yks, kaks, viis, kuus.'] },
  year: { t: 'Năm', lead: 'Một số lớn, vẫn các mảnh đó.',
    secs: [['Các mảnh', 'Một từ, nghe theo từng phần.'], ['vuonna', 'vuonna 2027 = vào năm 2027.']],
    tip: ['Mẹo', 'Sau kaksituhatta chỉ còn hai số cuối.'] },
  date: { t: 'Ngày tháng', lead: 'Ngày đọc số thứ tự, tháng + kuuta. Ngày trước: 22.12.',
    secs: [['Mùng 1 đến 10', 'Đa số tận cùng bằng s.'], ['Ngày 11 đến 19', 'Thân + toista.'], ['Ngày 20 đến 31', 'kahdeskymmenes hoặc kolmaskymmenes + số cuối.'],
      ['Tháng', 'tammi, helmi, maalis, huhti, touko, kesä, heinä, elo, syys, loka, marras, joulu + kuuta. Viết thường.']],
    tip: ['Gõ', '22.12 hoặc 22 12.'] }
};
const NUMINFO = () => isVi() ? [
  ['Nghe', 'Chạm ▶, gõ, Kiểm tra. Để trống sẽ hiện đáp án.'],
  ['Nói', STT ? 'Chạm micro, nói bằng tiếng Phần Lan.' : 'Nói to, rồi Nghe đáp án và tự chấm.'],
  ['Cách gõ', TNAME(S.mode) + (FMT[S.mode] ? ': ' + FMT[S.mode] : ': chạm vào số')],
  ['Ôn tập', 'Câu sai quay lại sau 1 phút, 10 phút, 1 ngày, 3 ngày.'],
  ['Thanh trên', 'Chủ đề, Nghe hoặc Nói, giọng, bài học.']
] : [
  ['Listen', 'Tap ▶, type, Check. Empty answer shows the solution.'],
  ['Speak', STT ? 'Tap the mic, say it in Finnish.' : 'Say it aloud, then Hear answer and mark yourself.'],
  ['Format', TNAME(S.mode) + ': ' + (FMT[S.mode] || 'tap a number')],
  ['Review', 'Misses return after 1 min, 10 min, 1 day, 3 days.'],
  ['Top bar', 'Topic, Listen or Speak, voice, lessons.']
];
const applyLang = () => {
  document.documentElement.lang = isVi() ? 'vi' : 'en';
  for (const el of document.querySelectorAll('[data-i]')) el.textContent = t(el.dataset.i);
  const vl = document.getElementById('voiceL'); if (vl) vl.firstChild.nodeValue = t('voice');
  const sb = document.getElementById('sndb'); if (sb) sb.setAttribute('aria-checked', S.snd === false ? 'false' : 'true');
  const ab = document.getElementById('autob'); if (ab) ab.setAttribute('aria-checked', S.auto === false ? 'false' : 'true');
  document.querySelectorAll('#spdseg [data-sp]').forEach(b => b.classList.toggle('on', +b.dataset.sp === (S.speed ?? 1)));
  document.querySelectorAll('#goalseg [data-g]').forEach(b => b.classList.toggle('on', +b.dataset.g === (S.goal || 20)));
  document.querySelectorAll('#bigseg [data-b]').forEach(b => b.classList.toggle('on', +b.dataset.b === (S.big ? 1 : 0)));
  document.documentElement.classList.toggle('big', !!S.big);
  document.documentElement.classList.toggle('notr', !!S.hideTr);
  document.documentElement.style.colorScheme = S.theme === 'light' || S.theme === 'dark' ? S.theme : '';
  const hb = document.getElementById('hideb'); if (hb) hb.setAttribute('aria-checked', S.hideTr ? 'true' : 'false');
  document.querySelectorAll('#themeseg [data-th]').forEach(b => b.classList.toggle('on', b.dataset.th === (S.theme || 'auto')));
  document.querySelectorAll('#langseg [data-l]').forEach(b => b.classList.toggle('on', b.dataset.l === (isVi() ? 'vi' : 'en')));
  const cs = document.querySelector('[data-i="correct"]'); if (cs) cs.textContent = isVi() ? 'đúng' : 'correct';
  if (typeof hud === 'function' && cur) { hud(); action(); }
};
