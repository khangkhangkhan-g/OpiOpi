// ---------- more: voice check, word search, quick reference, phrasebook, missions, placement, reminder word, YKI mock, study calendar ----------

// ===== content =====

// situations: [fi, en, vi]
const PHR = [
  { id: 'day', t: ['Everyday basics', 'Giao tiếp hằng ngày'], l: [
    ['Anteeksi!', 'Excuse me! Sorry!', 'Xin lỗi!'],
    ['Kiitos!', 'Thank you!', 'Cảm ơn!'],
    ['Ole hyvä.', 'Here you are. You are welcome.', 'Của bạn đây. Không có gì.'],
    ['Ei se mitään.', 'It is nothing. No problem.', 'Không sao đâu.'],
    ['Tarvitsen apua.', 'I need help.', 'Tôi cần giúp đỡ.'],
    ['Voitko auttaa minua?', 'Can you help me?', 'Bạn giúp tôi được không?'],
    ['Apua!', 'Help!', 'Cứu với!'],
    ['En ymmärrä.', 'I do not understand.', 'Tôi không hiểu.'],
    ['Voitko toistaa?', 'Can you say that again?', 'Bạn nói lại được không?'],
    ['Voitko puhua hitaammin?', 'Can you speak more slowly?', 'Bạn nói chậm hơn được không?'],
    ['Puhutko englantia?', 'Do you speak English?', 'Bạn có nói tiếng Anh không?'],
    ['Puhun vähän suomea.', 'I speak a little Finnish.', 'Tôi nói được một chút tiếng Phần.'],
    ['Mitä tämä tarkoittaa?', 'What does this mean?', 'Cái này nghĩa là gì?'],
    ['Miten sanotaan suomeksi …?', 'How do you say … in Finnish?', 'Tiếng Phần nói … thế nào?'],
    ['Missä on vessa?', 'Where is the toilet?', 'Nhà vệ sinh ở đâu?'],
    ['Paljonko tämä maksaa?', 'How much does this cost?', 'Cái này giá bao nhiêu?'],
    ['Olen eksyksissä.', 'I am lost.', 'Tôi bị lạc.'],
    ['Hetkinen.', 'Just a moment.', 'Đợi một chút.'],
    ['Ei kiitos.', 'No thanks.', 'Không, cảm ơn.'],
    ['Joo, kiitos.', 'Yes, please.', 'Vâng, cảm ơn.'],
    ['Selvä!', 'Okay, got it!', 'Rõ rồi!'],
    ['Hyvää päivänjatkoa!', 'Have a nice day!', 'Chúc một ngày tốt lành!'],
    ['Nähdään!', 'See you!', 'Hẹn gặp lại!'],
    ['Soita 112!', 'Call 112!', 'Gọi 112 đi!']] },
  { id: 'doc', t: ['At the doctor', 'Ở phòng khám'], l: [
    ['Haluaisin varata ajan lääkärille.', 'I would like to book a doctor\'s appointment.', 'Tôi muốn đặt lịch khám bác sĩ.'],
    ['Minulla on kuumetta.', 'I have a fever.', 'Tôi bị sốt.'],
    ['Päätäni särkee.', 'I have a headache.', 'Tôi bị đau đầu.'],
    ['Kurkkuni on kipeä.', 'My throat is sore.', 'Tôi bị đau họng.'],
    ['Olen ollut sairas kolme päivää.', 'I have been ill for three days.', 'Tôi bị ốm ba ngày rồi.'],
    ['Minulla ei ole allergioita.', 'I have no allergies.', 'Tôi không bị dị ứng gì.'],
    ['Voitteko kirjoittaa reseptin?', 'Can you write a prescription?', 'Bác sĩ kê đơn thuốc được không?'],
    ['Kuinka monta kertaa päivässä otan lääkettä?', 'How many times a day do I take the medicine?', 'Tôi uống thuốc mấy lần một ngày?'],
    ['Tarvitsen todistuksen sairauslomasta.', 'I need a certificate for sick leave.', 'Tôi cần giấy chứng nhận nghỉ ốm.'],
    ['Puhutteko englantia?', 'Do you speak English?', 'Anh chị có nói tiếng Anh không?']] },
  { id: 'kela', t: ['Kela and offices', 'Kela và cơ quan'], l: [
    ['Haluaisin hakea asumistukea.', 'I would like to apply for housing allowance.', 'Tôi muốn xin trợ cấp nhà ở.'],
    ['Mitä liitteitä tarvitaan?', 'Which attachments are needed?', 'Cần những giấy tờ đính kèm nào?'],
    ['Olen opiskelija Centriassa.', 'I am a student at Centria.', 'Tôi là sinh viên ở Centria.'],
    ['Sain kirjeen, mutta en ymmärrä sitä.', 'I got a letter, but I do not understand it.', 'Tôi nhận được thư nhưng không hiểu.'],
    ['Missä vaiheessa hakemukseni on?', 'What stage is my application at?', 'Hồ sơ của tôi đang ở bước nào?'],
    ['Voinko asioida englanniksi?', 'Can I do this in English?', 'Tôi làm thủ tục bằng tiếng Anh được không?'],
    ['Osoitteeni on muuttunut.', 'My address has changed.', 'Địa chỉ của tôi đã thay đổi.'],
    ['Milloin tuki maksetaan?', 'When is the allowance paid?', 'Khi nào trợ cấp được trả?'],
    ['Tarvitsen Kela-kortin.', 'I need a Kela card.', 'Tôi cần thẻ Kela.']] },
  { id: 'bank', t: ['At the bank', 'Ở ngân hàng'], l: [
    ['Haluaisin avata pankkitilin.', 'I would like to open a bank account.', 'Tôi muốn mở tài khoản ngân hàng.'],
    ['Tarvitsen verkkopankkitunnukset.', 'I need online banking codes.', 'Tôi cần mã ngân hàng điện tử.'],
    ['Korttini on kadonnut.', 'My card is lost.', 'Thẻ của tôi bị mất.'],
    ['Haluan sulkea kortin.', 'I want to block the card.', 'Tôi muốn khoá thẻ.'],
    ['Tarvitsetteko passini?', 'Do you need my passport?', 'Anh chị có cần hộ chiếu của tôi không?'],
    ['Paljonko tili maksaa kuukaudessa?', 'How much does the account cost per month?', 'Tài khoản tốn bao nhiêu mỗi tháng?'],
    ['Miten voin maksaa laskun?', 'How can I pay a bill?', 'Tôi trả hoá đơn bằng cách nào?'],
    ['Voinko varata ajan?', 'Can I book an appointment?', 'Tôi đặt lịch hẹn được không?']] },
  { id: 'shop', t: ['In a shop', 'Ở cửa hàng'], l: [
    ['Anteeksi, missä on maito?', 'Excuse me, where is the milk?', 'Xin lỗi, sữa ở đâu?'],
    ['Onko teillä gluteenitonta leipää?', 'Do you have gluten-free bread?', 'Ở đây có bánh mì không gluten không?'],
    ['Paljonko tämä maksaa?', 'How much does this cost?', 'Cái này giá bao nhiêu?'],
    ['Voinko maksaa kortilla?', 'Can I pay by card?', 'Tôi trả bằng thẻ được không?'],
    ['Tarvitsetko kassin?', 'Do you need a bag?', 'Bạn có cần túi không?'],
    ['Ei kiitos, minulla on oma kassi.', 'No thanks, I have my own bag.', 'Không, cảm ơn, tôi có túi riêng.'],
    ['Haluaisin kuitin.', 'I would like a receipt.', 'Tôi muốn lấy hoá đơn.'],
    ['Voinko palauttaa tämän?', 'Can I return this?', 'Tôi trả lại món này được không?']] },
  { id: 'bus', t: ['Bus and train', 'Xe buýt và tàu'], l: [
    ['Mihin aikaan seuraava bussi lähtee?', 'When does the next bus leave?', 'Chuyến xe buýt tiếp theo đi lúc mấy giờ?'],
    ['Meneekö tämä bussi keskustaan?', 'Does this bus go to the centre?', 'Xe này có đi vào trung tâm không?'],
    ['Yksi lippu rautatieasemalle, kiitos.', 'One ticket to the railway station, please.', 'Cho một vé đến ga tàu.'],
    ['Voinko maksaa puhelimella?', 'Can I pay by phone?', 'Tôi trả bằng điện thoại được không?'],
    ['Missä minun pitää vaihtaa?', 'Where do I have to change?', 'Tôi phải đổi xe ở đâu?'],
    ['Voisitteko sanoa, kun tulemme asemalle?', 'Could you tell me when we get to the station?', 'Anh chị báo giúp khi đến ga được không?'],
    ['Juna on myöhässä.', 'The train is late.', 'Tàu bị trễ.']] },
  { id: 'home', t: ['Housing', 'Nhà ở'], l: [
    ['Etsin vuokra-asuntoa.', 'I am looking for a rental flat.', 'Tôi đang tìm căn hộ cho thuê.'],
    ['Paljonko vuokra on?', 'How much is the rent?', 'Tiền thuê là bao nhiêu?'],
    ['Kuuluuko sähkö vuokraan?', 'Is electricity included in the rent?', 'Tiền điện có tính trong tiền thuê không?'],
    ['Milloin voin muuttaa?', 'When can I move in?', 'Khi nào tôi chuyển vào được?'],
    ['Pesukone on rikki.', 'The washing machine is broken.', 'Máy giặt bị hỏng.'],
    ['Hana vuotaa.', 'The tap is leaking.', 'Vòi nước bị rỉ.'],
    ['Voinko varata saunavuoron?', 'Can I book a sauna slot?', 'Tôi đặt giờ xông hơi được không?'],
    ['Missä on pesutupa?', 'Where is the laundry room?', 'Phòng giặt ở đâu?'],
    ['Haluan irtisanoa vuokrasopimuksen.', 'I want to end the rental contract.', 'Tôi muốn chấm dứt hợp đồng thuê nhà.']] }
];

// real-life missions, by chapter: [chapter, id, [en, vi], lines]
const MIS = [
  [0, 'm01', ['Greet the cashier when you shop', 'Chào người thu ngân khi đi mua đồ'], [['Hei!', 'Hi!', 'Xin chào!'], ['Kiitos, hei hei!', 'Thanks, bye!', 'Cảm ơn, tạm biệt!']]],
  [0, 'm02', ['Introduce yourself to a classmate or a neighbour', 'Giới thiệu bản thân với bạn học hoặc hàng xóm'], [['Hei, minä olen Minh.', 'Hi, I am Minh.', 'Chào, mình là Minh.'], ['Olen Vietnamista.', 'I am from Vietnam.', 'Mình đến từ Việt Nam.'], ['Hauska tutustua!', 'Nice to meet you!', 'Rất vui được làm quen!']]],
  [0, 'm03', ['Ask someone how they are', 'Hỏi thăm ai đó'], [['Mitä kuuluu?', 'How are you?', 'Bạn khoẻ không?'], ['Kiitos hyvää, entä sinulle?', 'Fine, thanks. And you?', 'Khoẻ, cảm ơn. Còn bạn?']]],
  [1, 'm11', ['Order a coffee in a café', 'Gọi cà phê ở quán'], [['Yksi kahvi, kiitos.', 'One coffee, please.', 'Cho một cà phê.'], ['Voinko maksaa kortilla?', 'Can I pay by card?', 'Tôi trả bằng thẻ được không?']]],
  [1, 'm12', ['Ask when the bus leaves', 'Hỏi giờ xe buýt chạy'], [['Mihin aikaan bussi lähtee keskustaan?', 'What time does the bus leave for the centre?', 'Mấy giờ xe buýt đi vào trung tâm?'], ['Kiitos avusta!', 'Thanks for the help!', 'Cảm ơn đã giúp!']]],
  [1, 'm13', ['Say where you come from and what you speak', 'Nói bạn từ đâu đến và nói tiếng gì'], [['Olen kotoisin Vietnamista.', 'I come from Vietnam.', 'Tôi quê ở Việt Nam.'], ['Puhun vietnamia, englantia ja vähän suomea.', 'I speak Vietnamese, English and a little Finnish.', 'Tôi nói tiếng Việt, tiếng Anh và một chút tiếng Phần.']]],
  [2, 'm21', ['Ask a shop assistant where something is', 'Hỏi nhân viên một món hàng ở đâu'], [['Anteeksi, missä on maito?', 'Excuse me, where is the milk?', 'Xin lỗi, sữa ở đâu?'], ['Onko teillä ruisleipää?', 'Do you have rye bread?', 'Ở đây có bánh mì lúa mạch đen không?']]],
  [2, 'm22', ['Borrow a book at the library', 'Mượn sách ở thư viện'], [['Voinko lainata tämän kirjan?', 'Can I borrow this book?', 'Tôi mượn cuốn sách này được không?'], ['Minulla on kirjastokortti.', 'I have a library card.', 'Tôi có thẻ thư viện.']]],
  [2, 'm23', ['Invite a friend to come along', 'Rủ một người bạn đi cùng'], [['Menen kauppaan. Tuletko mukaan?', 'I am going to the shop. Are you coming along?', 'Mình đi cửa hàng. Bạn đi cùng không?']]],
  [3, 'm31', ['Talk about the weather with a neighbour', 'Nói chuyện thời tiết với hàng xóm'], [['Tänään on tosi kylmä!', 'It is really cold today!', 'Hôm nay lạnh thật!'], ['Huomenna sataa lunta.', 'Tomorrow it will snow.', 'Ngày mai trời có tuyết.']]],
  [3, 'm32', ['Ask when a shop closes', 'Hỏi cửa hàng mấy giờ đóng cửa'], [['Mihin aikaan kauppa sulkeutuu?', 'What time does the shop close?', 'Cửa hàng đóng cửa lúc mấy giờ?'], ['Oletteko auki sunnuntaina?', 'Are you open on Sunday?', 'Chủ nhật có mở cửa không?']]],
  [3, 'm33', ['Agree on a time to meet', 'Hẹn giờ gặp nhau'], [['Sopiiko tiistaina kello kaksi?', 'Does Tuesday at two suit you?', 'Thứ Ba lúc hai giờ được không?'], ['Nähdään sitten!', 'See you then!', 'Hẹn gặp lại nhé!']]],
  [4, 'm41', ['Buy fruit at the market', 'Mua trái cây ở chợ'], [['Saisinko kilon omenoita?', 'Could I have a kilo of apples?', 'Cho tôi một ký táo được không?'], ['Paljonko nämä maksavat?', 'How much do these cost?', 'Mấy cái này giá bao nhiêu?']]],
  [4, 'm42', ['Ask for medicine at the pharmacy', 'Hỏi mua thuốc ở hiệu thuốc'], [['Päätäni särkee.', 'I have a headache.', 'Tôi bị đau đầu.'], ['Onko teillä jotain päänsärkyyn?', 'Do you have something for a headache?', 'Có thuốc gì cho đau đầu không?']]],
  [4, 'm43', ['Try on clothes in a shop', 'Thử quần áo ở cửa hàng'], [['Voinko sovittaa tätä?', 'Can I try this on?', 'Tôi thử cái này được không?'], ['Missä on sovituskoppi?', 'Where is the fitting room?', 'Phòng thử đồ ở đâu?']]],
  [5, 'm51', ['Tell a friend what you did at the weekend', 'Kể với bạn cuối tuần bạn đã làm gì'], [['Viikonloppuna kävin uimassa.', 'At the weekend I went swimming.', 'Cuối tuần mình đi bơi.'], ['Lauantaina laitoin ruokaa ystävien kanssa.', 'On Saturday I cooked with friends.', 'Thứ Bảy mình nấu ăn với bạn bè.']]],
  [5, 'm52', ['Return something that does not work', 'Trả lại món đồ bị hỏng'], [['Ostin tämän eilen, mutta se ei toimi.', 'I bought this yesterday, but it does not work.', 'Hôm qua tôi mua cái này, nhưng nó không chạy.'], ['Voinko saada rahat takaisin?', 'Can I get my money back?', 'Tôi lấy lại tiền được không?']]],
  [6, 'm61', ['Ask someone to speak more slowly', 'Nhờ ai đó nói chậm hơn'], [['Voisitko puhua hitaammin?', 'Could you speak more slowly?', 'Bạn nói chậm hơn được không?'], ['Anteeksi, en ymmärtänyt.', 'Sorry, I did not understand.', 'Xin lỗi, tôi không hiểu.']]],
  [6, 'm62', ['Go to a language café and ask a question', 'Đến cà phê ngôn ngữ và hỏi một câu'], [['Mitä teet vapaa-ajalla?', 'What do you do in your free time?', 'Lúc rảnh bạn làm gì?'], ['Haluaisin oppia lisää suomea.', 'I would like to learn more Finnish.', 'Tôi muốn học thêm tiếng Phần.']]],
  [7, 'm71', ['Book a doctor\'s appointment by phone', 'Gọi điện đặt lịch khám bác sĩ'], [['Haluaisin varata ajan lääkärille.', 'I would like to book a doctor\'s appointment.', 'Tôi muốn đặt lịch khám bác sĩ.'], ['Sopiiko huomenna aamulla?', 'Does tomorrow morning suit?', 'Sáng mai có được không?']]],
  [7, 'm72', ['Compare two things in a shop', 'So sánh hai món đồ ở cửa hàng'], [['Tämä on halvempi kuin tuo.', 'This is cheaper than that one.', 'Cái này rẻ hơn cái kia.'], ['Kumpi on parempi?', 'Which one is better?', 'Cái nào tốt hơn?']]],
  [7, 'm73', ['Use spoken Finnish with a friend', 'Dùng văn nói với một người bạn'], [['Mä oon kotona.', 'I am at home.', 'Mình ở nhà.'], ['Mitä sä teet tänään?', 'What are you doing today?', 'Hôm nay bạn làm gì?']]],
  [8, 'm81', ['Find a passive form on a sign and read it aloud', 'Tìm một câu bị động trên biển báo rồi đọc to'], [['Ovet suljetaan kello 21.', 'The doors are closed at 9 pm.', 'Cửa đóng lúc 21 giờ.'], ['Täällä puhutaan suomea ja ruotsia.', 'Finnish and Swedish are spoken here.', 'Ở đây nói tiếng Phần và tiếng Thuỵ Điển.']]],
  [8, 'm82', ['Ask how things are done here', 'Hỏi ở đây làm việc gì đó thế nào'], [['Miten täällä maksetaan?', 'How do you pay here?', 'Ở đây trả tiền thế nào?'], ['Saako tässä istua?', 'May I sit here?', 'Ngồi đây được không?']]],
  [9, 'm91', ['Say what you are doing right now', 'Nói bạn đang làm gì'], [['Olen menossa töihin.', 'I am on my way to work.', 'Tôi đang trên đường đi làm.'], ['Olin juuri syömässä.', 'I was just eating.', 'Tôi vừa đang ăn.']]],
  [9, 'm92', ['Make small talk at work or school', 'Nói chuyện phiếm ở chỗ làm hoặc trường'], [['Mitä mieltä olet tästä?', 'What do you think about this?', 'Bạn nghĩ sao về chuyện này?'], ['Minustakin se on hyvä idea.', 'I also think it is a good idea.', 'Mình cũng thấy đó là ý hay.']]]
];

// quick reference tables; a cell that is an array is a meaning [en, vi]
const REF = [
  { t: ['Cases', 'Các cách'], s: ['Finnish has no little words like in, from or to. The end of the word changes instead, and each ending is called a case. Here they are on talo, house.', 'Tiếng Phần không có giới từ như trong, từ, đến. Thay vào đó, cuối từ đổi đuôi, và mỗi kiểu đuôi gọi là một cách. Dưới đây là các đuôi trên từ talo, ngôi nhà.'],
    h: [['Used for', 'Dùng khi'], ['Ending', 'Đuôi'], ['Example', 'Ví dụ']], r: [
    [['basic form, the subject', 'dạng gốc, chủ ngữ', 'Nominatiivi'], ['no ending', 'không đuôi'], 'talo', ['a house', 'ngôi nhà']],
    [['of, whose', 'của ai, của cái gì', 'Genetiivi'], '-n', 'talon', ['of the house', 'của ngôi nhà']],
    [['some, a part, after numbers', 'một phần, sau số đếm', 'Partitiivi'], '-a, -ta', 'taloa', ['some house, the house as object', 'ngôi nhà, làm tân ngữ']],
    [['in, inside', 'ở trong', 'Inessiivi'], '-ssa', 'talossa', ['in the house', 'trong nhà']],
    [['out of', 'từ trong ra', 'Elatiivi'], '-sta', 'talosta', ['out of the house', 'từ trong nhà ra']],
    [['into', 'đi vào trong', 'Illatiivi'], '-Vn, -hVn, -seen', 'taloon', ['into the house', 'vào trong nhà']],
    [['on, at', 'ở trên, ở chỗ', 'Adessiivi'], '-lla', 'talolla', ['at the house', 'ở chỗ ngôi nhà']],
    [['off, from', 'rời khỏi chỗ', 'Ablatiivi'], '-lta', 'talolta', ['from the house', 'từ chỗ ngôi nhà']],
    [['onto, to someone', 'đến chỗ, cho ai', 'Allatiivi'], '-lle', 'talolle', ['to the house', 'đến chỗ ngôi nhà']],
    [['as, in the role of', 'với vai trò', 'Essiivi'], '-na', 'talona', ['as a house', 'làm ngôi nhà']],
    [['becoming', 'trở thành', 'Translatiivi'], '-ksi', 'taloksi', ['into a house', 'trở thành ngôi nhà']]] },
  { t: ['Verb types', 'Các loại động từ'], s: ['Dictionary form, stem and the minä form', 'Dạng từ điển, gốc và dạng minä'], h: [['Type', 'Loại'], ['Verb', 'Động từ'], ['Stem', 'Gốc'], ['minä', 'minä']], r: [
    ['1', 'puhua', 'puhu-', 'puhun', ['speak', 'nói']], ['2', 'syödä', 'syö-', 'syön', ['eat', 'ăn']], ['3', 'tulla', 'tule-', 'tulen', ['come', 'đến']],
    ['4', 'haluta', 'halua-', 'haluan', ['want', 'muốn']], ['5', 'tarvita', 'tarvitse-', 'tarvitsen', ['need', 'cần']], ['6', 'vanheta', 'vanhene-', 'vanhenen', ['grow old', 'già đi']]] },
  { t: ['Person endings', 'Đuôi theo người'], s: ['On the stem puhu-, speak', 'Gắn vào gốc puhu-, nói'], h: [['Who', 'Ai'], ['Ending', 'Đuôi'], ['Example', 'Ví dụ'], ['Meaning', 'Nghĩa']], r: [
    ['minä', '-n', 'puhun', ['I speak', 'tôi nói']], ['sinä', '-t', 'puhut', ['you speak', 'bạn nói']], ['hän', ['vowel doubled', 'nhân đôi nguyên âm'], 'puhuu', ['he, she speaks', 'anh ấy, cô ấy nói']],
    ['me', '-mme', 'puhumme', ['we speak', 'chúng tôi nói']], ['te', '-tte', 'puhutte', ['you all speak', 'các bạn nói']], ['he', '-vat, -vät', 'puhuvat', ['they speak', 'họ nói']]] },
  { t: ['Consonant gradation', 'Biến đổi phụ âm'], s: ['Strong in the base form, weak in a closed syllable', 'Mạnh ở dạng gốc, yếu khi âm tiết bị đóng'], h: [['Strong', 'Mạnh'], ['Weak', 'Yếu'], ['Example', 'Ví dụ'], ['Meaning', 'Nghĩa']], r: [
    ['kk', 'k', 'kukka → kukan', ['flower', 'bông hoa']], ['pp', 'p', 'kauppa → kaupan', ['shop', 'cửa hàng']], ['tt', 't', 'tyttö → tytön', ['girl', 'cô gái']],
    ['k', ['drops', 'mất đi'], 'jalka → jalan', ['foot', 'bàn chân']], ['p', 'v', 'lupa → luvan', ['permission', 'sự cho phép']], ['t', 'd', 'katu → kadun', ['street', 'đường phố']],
    ['nk', 'ng', 'kenkä → kengän', ['shoe', 'chiếc giày']], ['mp', 'mm', 'kampa → kamman', ['comb', 'cái lược']], ['nt', 'nn', 'ranta → rannan', ['shore', 'bờ biển']],
    ['lt', 'll', 'kulta → kullan', ['gold', 'vàng']], ['rt', 'rr', 'parta → parran', ['beard', 'râu']]] },
  { t: ['Vowel harmony', 'Hài hoà nguyên âm'], s: ['The vowels of the word choose the ending', 'Nguyên âm trong từ quyết định đuôi'], h: [['Word has', 'Từ có'], ['Endings', 'Đuôi'], ['Example', 'Ví dụ'], ['Meaning', 'Nghĩa']], r: [
    ['a o u', '-ssa, -sta, -lla', 'talossa', ['in the house', 'trong nhà']], ['ä ö y', '-ssä, -stä, -llä', 'kylässä', ['in the village', 'trong làng']],
    [['only e, i', 'chỉ có e, i'], '-ssä, -stä, -llä', 'tiellä', ['on the road', 'trên đường']]] },
  { t: ['Question words', 'Từ để hỏi'], s: ['', ''], h: [['Word', 'Từ'], ['Meaning', 'Nghĩa']], r: [
    ['mikä', ['what', 'cái gì']], ['kuka', ['who', 'ai']], ['missä', ['where', 'ở đâu']], ['mistä', ['from where', 'từ đâu']], ['mihin', ['where to', 'đi đâu']],
    ['milloin', ['when', 'khi nào']], ['miksi', ['why', 'tại sao']], ['miten', ['how', 'như thế nào']], ['paljonko', ['how much', 'bao nhiêu']], ['kuinka monta', ['how many', 'bao nhiêu cái']]] }
];

// more YKI material, so a mock exam has two texts to read and two to hear
YKI.read.push(
  { t: 'Kokkolan kuntokeskus\n\nUusi joogaryhmä alkaa tiistaina 7.4. kello 18. Ryhmä kokoontuu kerran viikossa salissa 2. Kurssi kestää kahdeksan viikkoa ja maksaa 40 euroa. Ilmoittaudu viimeistään 3.4. vastaanotossa tai netissä. Ota mukaan oma matto ja vesipullo.',
    q: [['Milloin joogaryhmä alkaa?', 'When does the yoga group start?', 'Lớp yoga bắt đầu khi nào?', 'tiistaina 7.4.', 'torstaina 3.4.;maanantaina 7.4.'],
        ['Kuinka kauan kurssi kestää?', 'How long does the course last?', 'Khoá học kéo dài bao lâu?', 'kahdeksan viikkoa', 'neljä viikkoa;yhden päivän'],
        ['Mitä pitää ottaa mukaan?', 'What do you need to bring?', 'Phải mang theo gì?', 'oma matto ja vesipullo', 'pyyhe ja kengät;passi ja kuva']] },
  { t: 'Hei Minh!\n\nTässä on tietoa uudesta asunnostasi. Avaimet voi hakea isännöitsijän toimistosta perjantaina kello 12 ja 16 välillä. Vuokra maksetaan joka kuun viidenteen päivään mennessä. Saunavuorosi on keskiviikkona kello 19. Sähkösopimus pitää tehdä itse ennen muuttoa.\n\nTerveisin\nPekka Mäki',
    q: [['Milloin avaimet voi hakea?', 'When can the keys be picked up?', 'Khi nào có thể lấy chìa khoá?', 'perjantaina kello 12 ja 16 välillä', 'maanantaina aamulla;keskiviikkona illalla'],
        ['Mihin mennessä vuokra maksetaan?', 'By when is the rent paid?', 'Phải trả tiền thuê trước ngày nào?', 'kuun viidenteen päivään', 'kuun loppuun;kuun ensimmäiseen päivään'],
        ['Mitä Minh tekee itse?', 'What does Minh do himself?', 'Minh phải tự làm gì?', 'Hän tekee sähkösopimuksen.', 'Hän varaa saunavuoron.;Hän maksaa avaimet.']] });
YKI.listen.push(
  { t: 'Hyvät asiakkaat. Kauppamme sulkeutuu viidentoista minuutin kuluttua. Pyydämme teitä tuomaan ostokset kassalle. Huomenna sunnuntaina kauppa on auki kello kahdestatoista kahdeksaantoista. Kiitos käynnistä.',
    q: [['Milloin kauppa sulkeutuu?', 'When does the shop close?', 'Khi nào cửa hàng đóng cửa?', '15 minuutin kuluttua', 'heti;tunnin kuluttua'],
        ['Mitä asiakkaiden pitää tehdä?', 'What should customers do?', 'Khách hàng nên làm gì?', 'tuoda ostokset kassalle', 'lähteä heti ulos;soittaa kauppaan'],
        ['Milloin kauppa on auki sunnuntaina?', 'When is the shop open on Sunday?', 'Chủ nhật cửa hàng mở lúc nào?', 'kello 12 ja 18 välillä', 'kello 8 ja 21 välillä;Se on kiinni.']] },
  { t: 'Hei, tässä on Mari Centrian opintotoimistosta. Huomisen suomen kurssin luokka on vaihtunut. Tunti on luokassa B204, ei luokassa A110. Aika on sama, kello yhdeksän. Muista ottaa mukaan kurssikirja. Kiitos ja hyvää päivänjatkoa.',
    q: [['Mikä on muuttunut?', 'What has changed?', 'Điều gì đã thay đổi?', 'luokka', 'aika;opettaja'],
        ['Mihin aikaan tunti alkaa?', 'What time does the lesson start?', 'Buổi học bắt đầu lúc mấy giờ?', 'kello yhdeksän', 'kello kymmenen;kello kahdeksan'],
        ['Mitä pitää ottaa mukaan?', 'What should you bring?', 'Phải mang theo gì?', 'kurssikirja', 'tietokone;henkilökortti']] });
YKI.write.push(
  { p: ['You want to join a Finnish conversation group at the library. Write a message of 30 to 50 words: introduce yourself, say why you want to join, ask when the group meets.', 'Bạn muốn tham gia nhóm nói tiếng Phần ở thư viện. Viết tin nhắn 30 đến 50 từ: giới thiệu bản thân, nói vì sao muốn tham gia, hỏi nhóm gặp nhau khi nào.'],
    m: 'Hei! Olen Minh ja asun Kokkolassa. Opiskelen suomea, ja haluaisin puhua sitä enemmän. Siksi haluaisin tulla mukaan keskusteluryhmään. Milloin ryhmä kokoontuu, ja maksaako se jotain? Kiitos vastauksesta! Terveisin Minh',
    r: [['30 words or more', '30 từ trở lên', s => s.w.length >= 30], ['who you are', 'giới thiệu bản thân', s => /\b(olen|nimeni)\b/.test(s.t)], ['why', 'lý do', s => /\b(koska|siksi|haluaisin|haluan)\b/.test(s.t)], ['a question', 'một câu hỏi', s => /\?/.test(s.raw)]] });
YKI.speak.push(
  { p: ['Kerro, millainen sinun kotikaupunkisi on.', 'Describe your home town.', 'Kể về thành phố quê bạn.'],
    m: 'Kotikaupunkini on Hanoi. Se on Vietnamin pääkaupunki, ja siellä asuu paljon ihmisiä. Kaduilla on paljon moottoripyöriä. Ruoka on tosi hyvää, ja kahvilat ovat auki myöhään. Kesällä on kuuma, mutta talvella on vähän viileämpää.' },
  { p: ['Olet lääkärissä. Kerro, mikä sinulla on ja kuinka kauan olet ollut sairas.', 'You are at the doctor. Say what is wrong and how long you have been ill.', 'Bạn đang ở phòng khám. Nói bạn bị gì và đã ốm bao lâu.'],
    m: 'Minulla on kova kurkkukipu ja kuumetta. Olen ollut sairas kolme päivää. Yöllä en voi nukkua, koska yskin paljon. Olen ottanut särkylääkettä, mutta se ei auta.' });

// ===== helpers =====
const PHOV = { ajan: ['an appointment', 'lịch hẹn'], ole: ['have', 'có'], kertaa: ['times', 'lần'] };
const exRowFi = (fi, en, vi) => '<button type="button" class="exr ex" data-say="' + esc(fi) + '"><span><b>' + il(fi, PHOV) + '</b><small>' + esc(isVi() ? vi : en) + '</small></span>' + SPK + '</button>';
const twoL = a => Array.isArray(a) ? a[isVi() ? 1 : 0] : a;

// ===== 1. Finnish voice =====
$('novb').addEventListener('click', () => { try { window.AndroidTTS.installVoice(); } catch (e) {} });
$('novx').addEventListener('click', () => { S.novx = true; save(); document.documentElement.classList.add('novx'); });
if (S.novx) document.documentElement.classList.add('novx');
$('novb').hidden = !(window.AndroidTTS && window.AndroidTTS.installVoice);

// ===== 2. word search =====
const srchFi = s => s.toLowerCase().replace(/[.,!?]/g, '').trim();
const findWords = q0 => {
  const q = srchFi(q0); if (q.length < 2) return [];
  const out = [], seen = new Set(), add = (fi, en, vi, u, note) => { const k = fi.toLowerCase(); if (seen.has(k) || out.length >= 12) return; seen.add(k); out.push({ fi, en, vi, u, note }); };
  const vocab = []; for (const u of V) for (const x of u.items) vocab.push([x, u]);
  // a form like kotona leads to koti
  const key = meanKey(q);
  if (key) { const hit = vocab.find(([x]) => x.ans[0].toLowerCase() === key); const m = DICT[key]; if (hit) add(hit[0].ans[0], hit[0].en, hit[0].vi, hit[1], key !== q ? q : ''); else if (m) add(key, m[0], m[1], null, key !== q ? q : ''); }
  // a verb form like puhun also shows the verb itself
  const cv = typeof CV !== 'undefined' && CV.find(r => r.slice(1, 9).includes(q));
  if (cv) { const vu = vocab.find(([x]) => x.ans[0].toLowerCase() === cv[0]); add(cv[0], 'to ' + cv[9], cv[10], vu ? vu[1] : null, q); }
  for (const [x, u] of vocab) if (x.ans[0].toLowerCase().startsWith(q)) add(x.ans[0], x.en, x.vi, u);
  const re = new RegExp('(^|[^\\p{L}])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'iu');
  for (const [x, u] of vocab) if (re.test(x.en || '') || re.test(x.vi || '')) add(x.ans[0], x.en, x.vi, u);
  for (const p of PHR) for (const l of p.l) if (out.length < 12 && (l[0].toLowerCase().includes(q) || re.test(l[1]) || re.test(l[2]))) add(l[0], l[1], l[2], null, '', p);
  return out;
};
const srchR = () => {
  const q = $('pvs').value, res = findWords(q), on = q.trim().length >= 2;
  $('pvl').hidden = on; $('pvr').hidden = !on;
  if (!on) return;
  $('pvr').innerHTML = res.length ? res.map(r => {
    const where = r.u ? uT(r.u) : '', ex = r.u && sentFor(r.fi);
    return '<div class="srw"><button type="button" class="exr ex" data-say="' + esc(r.fi) + '"><span><b>' + paint(r.fi) + '</b>' + (r.note ? '<em class="srf">' + esc(r.note) + '</em>' : '') + '<small>' + esc(isVi() ? r.vi : r.en) + '</small>' +
      (where ? '<small class="srl">' + esc(L2('Lesson: ', 'Bài: ') + where) + '</small>' : '') + '</span>' + SPK + '</button>' +
      (ex ? '<button type="button" class="srsv' + (mySaved(r.fi) ? ' on' : '') + '" data-sv="' + esc(r.fi) + '" aria-label="' + esc(L2('Save word', 'Lưu từ')) + '"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button>' : '') + '</div>';
  }).join('') : '<p class="srn">' + esc(L2('No word found. Try the dictionary form, like koti.', 'Không tìm thấy. Thử dạng từ điển, ví dụ koti.')) + '</p>';
};
$('pvs').addEventListener('input', srchR);
$('pvr').addEventListener('click', e => {
  const sv = e.target.closest('[data-sv]'); if (!sv) return;
  const w = sv.dataset.sv, x = V.flatMap(u => u.items).find(y => y.ans[0] === w), s = sentFor(w);
  if (!x || !s) return;
  S.my = S.my || [];
  if (mySaved(w)) { S.my = S.my.filter(m => m.w !== myKey(w)); S.rev = S.rev.filter(r => !(r.k.m === 'w' && r.k.w === myKey(w))); sv.classList.remove('on'); save(); return; }
  S.my.push({ w: myKey(w), f: s.form, b: w, en: x.en, vi: x.vi, s: s.fi.replace('___', s.form), se: s.en, sv: s.vi });
  S.rev.push({ k: { m: 'w', w: myKey(w) }, st: 1, due: Date.now() + IV[1] }); save(); sv.classList.add('on');
});

// ===== 3 and 7. quick reference: grammar tables and the phrasebook =====
let refTab = 'g';
const refR = () => {
  for (const b of $('refseg').querySelectorAll('button')) b.classList.toggle('on', b.dataset.r === refTab);
  const k = isVi() ? 1 : 0;
  $('refc').innerHTML = refTab === 'g'
    ? REF.map(tb => '<section class="rft"><h3>' + esc(tb.t[k]) + '</h3>' + (tb.s[k] ? '<p class="rfs">' + hl(tb.s[k]) + '</p>' : '') +
        '<table><thead><tr>' + tb.h.map(c => '<th>' + esc(c[k]) + '</th>').join('') + '</tr></thead><tbody>' +
        tb.r.map(r => { const m = r.length > tb.h.length ? r[r.length - 1] : null, cells = m ? r.slice(0, -1) : r;
          return '<tr>' + cells.map((c, i) => '<td>' + (Array.isArray(c) && c.length === 3 ? '<b class="rfl">' + esc(c[k]) + '</b><span class="rfn">' + esc(c[2]) + '</span>' : Array.isArray(c) ? '<span class="rfm">' + esc(c[k]) + '</span>' : /^-|^[a-zäöy]{1,2}$|^\d$/i.test(c) && i < 2 ? '<b class="rfe">' + esc(c).replace(/, /g, '<br>') + '</b>' : '<b>' + paint(c) + '</b>') +
            (m && i === cells.length - 1 ? '<span class="rfm">' + esc(m[k]) + '</span>' : '') + '</td>').join('') + '</tr>'; }).join('') + '</tbody></table></section>').join('')
    : PHR.map(p => '<details class="phs"><summary><b>' + esc(p.t[k]) + '</b><em>' + p.l.length + '</em></summary>' + p.l.map(l => exRowFi(l[0], l[1], l[2])).join('') + '</details>').join('');
};
const refOpen = tab => { if (tab) refTab = tab; refR(); $('ref').hidden = false; $('ref').scrollTop = 0; };
$('refseg').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) { refTab = b.dataset.r; refR(); } });
$('refx').addEventListener('click', () => { $('ref').hidden = true; });
$('qref').addEventListener('click', () => refOpen('g'));
document.addEventListener('click', e => { if (e.target.closest('.help')) setTimeout(() => { $('qref').hidden = $('qzs').hidden; }, 0); }, true);

// ===== 5. missions =====
// missions hang on a lesson, so they follow it into whatever chapter it lands in
MIS.push(
  ['b2agt', 'mb1', ['Tell a friend about a news story you read', 'Kể cho bạn bè nghe một tin bạn đã đọc'], [['Luin uutisen, jonka mukaan vuokrat nousevat.', 'I read a story saying that rents are going up.', 'Tôi đọc tin nói tiền thuê nhà sẽ tăng.'], ['Hallituksen päättämä laki tulee voimaan ensi vuonna.', 'The law the government decided comes into force next year.', 'Luật chính phủ quyết định sẽ có hiệu lực năm sau.'], ['Mitä mieltä sinä olet siitä?', 'What do you think about it?', 'Bạn nghĩ sao về chuyện đó?']]],
  ['b2agt', 'mb2', ['Ask an office what you have to send', 'Hỏi cơ quan bạn cần gửi những gì'], [['Mitä liitteitä hakemukseen on liitettävä?', 'Which attachments must go with the application?', 'Đơn phải kèm những giấy tờ gì?'], ['Mihin mennessä lomake on palautettava?', 'By when must the form be returned?', 'Mẫu đơn phải nộp trước ngày nào?'], ['Voisitteko kertoa, onko päätös jo tehty?', 'Could you tell me whether the decision has been made?', 'Anh chị cho tôi biết đã có quyết định chưa được không?']]]);
const MISU = ['olla', 'v23', 'in', 'when', 'part', 'past', 'cond', 'comp', 'pass', 'inf3'];
MIS.forEach(m => { if (typeof m[0] === 'number') m[0] = MISU[m[0]]; });
const misHtml = ci => {
  const ids = new Set((chapters()[ci] || []).map(i => PATH[i].id)), list = MIS.filter(m => ids.has(m[0])); if (!list.length) return '';
  return '<div class="mis"><p class="mih">' + esc(L2('Out in Kokkola', 'Ngoài đời ở Kokkola')) + '</p>' + list.map(m => {
    const on = !!(S.mis || {})[m[1]];
    return '<button type="button" class="mio' + (on ? ' on' : '') + '" data-mis="' + m[1] + '"><span class="mck">' + (on ? '✓' : '') + '</span><span>' + esc(twoL(m[2])) + '</span></button>';
  }).join('') + '</div>';
};
let misCur = null;
const misOpen = id => {
  const m = MIS.find(x => x[1] === id); if (!m) return; misCur = id;
  const on = !!(S.mis || {})[id];
  $('msb').innerHTML = '<span class="tk">' + esc(L2('Out in Kokkola', 'Ngoài đời ở Kokkola')) + '</span><h2>' + esc(twoL(m[2])) + '</h2><p class="rfs">' + esc(L2('What you can say', 'Bạn có thể nói')) + '</p>' + m[3].map(l => exRowFi(l[0], l[1], l[2])).join('');
  $('msgo').textContent = on ? L2('Not done yet', 'Chưa làm') : L2('I did it', 'Mình đã làm');
  $('msgo').classList.toggle('alt', on);
  $('msv').hidden = false;
};
$('map').addEventListener('click', e => { const b = e.target.closest('[data-mis]'); if (b) misOpen(b.dataset.mis); });
$('msgo').addEventListener('click', () => {
  S.mis = S.mis || {}; if (S.mis[misCur]) delete S.mis[misCur]; else S.mis[misCur] = today();
  save(); $('msv').hidden = true; lobbyR();
});
$('msv').addEventListener('click', e => { if (e.target === $('msv')) $('msv').hidden = true; });

// ===== 4. placement test =====
const isNew = () => !Object.values(S.g || {}).some(v => v >= 80);
const homeTop = () => isNew() && !S.placed ? '<button type="button" class="plc" id="plcard"><span><b>' + esc(L2('Know some Finnish already?', 'Đã biết chút tiếng Phần?')) + '</b><small>' + esc(L2('A 5 minute test finds where to start', 'Bài kiểm tra 5 phút cho biết nên bắt đầu từ đâu')) + '</small></span><i>' + esc(L2('Start', 'Làm bài')) + '</i></button>' : '';
const plBlock = ci => {
  const ch = chapters()[ci] || [], gr = [], vo = [];
  for (const i of ch) { const u = PATH[i]; if (!u.items || u.cp) continue; u.items.forEach((x, j) => (u.ch === 'w' && x.voc ? vo : u.ch === 'g' ? gr : []).push({ t: 'item', u: ALL.indexOf(u), i: j, beat: -1, mode: x.voc ? 'pick' : undefined })); }
  return [...shuf(gr).slice(0, 3), ...shuf(vo).slice(0, 1)];
};
const startPlace = () => {
  const first = plBlock(0);
  run([{ t: 'xteach', beat: -1, html: () => '<div class="tcard"><span class="tk">' + esc(L2('Placement', 'Xếp lớp')) + '</span><p class="vh">' + esc(L2('4 questions per chapter. Get 3 right and you move on to the next one.', 'Mỗi chặng 4 câu. Đúng 3 câu thì sang chặng tiếp theo.')) + '</p><p class="rfs">' + esc(L2('Not sure? Skip with the answer button, it only tells us where to start.', 'Không chắc thì cứ xem đáp án, bài này chỉ để biết nên bắt đầu từ đâu.')) + '</p></div>' },
    ...first, { t: 'plg', c: 0 }], { unit: null, title: L2('Placement', 'Xếp lớp'), plS: true });
  Q.pl = { r0: Q.right, n0: Q.n, passed: 0 };
};
XT.plg = {
  render: e => {
    const got = Q.right - Q.pl.r0, n = Q.n - Q.pl.n0, ok = n > 0 && got >= Math.max(1, n - 1), last = e.c >= chapters().length - 1;
    if (ok) Q.pl.passed = e.c + 1;
    Q.pl.end = !ok || last; Q.pl.r0 = Q.right; Q.pl.n0 = Q.n;
    qHead(null); $('qtitle').textContent = L2('Placement', 'Xếp lớp');
    const name = chapName(e.c);
    $('qq').innerHTML = '<div class="tcard"><span class="tk">' + esc(L2('Chapter ', 'Chặng ') + (e.c + 1) + ', ' + name) + '</span><p class="vh">' + esc(t('rightof')(got, n)) + '</p>' +
      (Q.pl.end ? '<p class="rfs">' + esc(Q.pl.passed ? L2('You start at chapter ', 'Bạn bắt đầu từ chặng ') + (Q.pl.passed + 1) + '.' : L2('Start from the beginning, it will go quickly.', 'Bắt đầu từ đầu nhé, phần đầu sẽ đi nhanh thôi.')) + '</p>' : '<p class="rfs">' + esc(L2('Passed. On to the next chapter.', 'Đạt. Sang chặng tiếp theo.')) + '</p>') + '</div>';
    setInputs('next'); qAct();
  },
  label: () => Q.pl && Q.pl.end ? L2('Done', 'Xong') : t('next'),
  submit: () => {
    const e = Q.list[Q.k];
    if (!Q.pl.end) { Q.list.push(...plBlock(e.c + 1), { t: 'plg', c: e.c + 1 }); return false; }
    const CH = chapters();
    for (let c = 0; c < Q.pl.passed; c++) for (const i of CH[c]) { const id = PATH[i].id; S.g[id] = Math.max(S.g[id] || 0, 80); }
    S.placed = Q.pl.passed || -1; save(); Q.list.length = Q.k + 1; qBack(); return true;
  }
};
$('map').addEventListener('click', e => { if (e.target.closest('#plcard')) startPlace(); });
$('plgo').addEventListener('click', () => { endTour(); startPlace(); });

// ===== 8. reminder shows a word and opens its review =====
let remLast = '';
const remWord = () => {
  const rem = window.AndroidRemind; if (!S.remind || !rem || !rem.word) return;
  const it = S.rev.filter(x => x.k.m === 'g' && byId(x.k.u) && byId(x.k.u).ch === 'w').sort((a, b) => a.due - b.due)[0];
  if (!it) return;
  const w = byId(it.k.u).items[it.k.i].ans[0], text = L2('Remember ' + w + '? Tap to review it.', 'Còn nhớ ' + w + ' không? Chạm để ôn lại.'), key = JSON.stringify(it.k);
  if (text + key === remLast) return; remLast = text + key;
  try { rem.word(text, key); } catch (e) {}
};
window.__openReview = s => {
  let k = null; try { k = JSON.parse(s); } catch (e) {}
  if (!k || !k.u || !byId(k.u)) return startPractice();
  const rest = gDue().filter(x => !same(x.k, k)).sort((a, b) => a.due - b.due).slice(0, 9).flatMap(x => revEntries(x.k));
  run([...revEntries(k), ...rest], { unit: null, title: t('rev') });
};

// ===== 9. YKI mock exam =====
const MOCKMIN = 30;
const startMock = () => {
  const r = shuf(YKI.read).slice(0, 2), l = shuf(YKI.listen).slice(0, 2);
  run([{ t: 'xteach', beat: -1, html: () => '<div class="tcard"><span class="tk">' + esc(L2('YKI mock exam', 'Thi thử YKI')) + '</span><p class="vh">' + esc(L2('Reading, listening, writing and speaking in ' + MOCKMIN + ' minutes.', 'Đọc, nghe, viết và nói trong ' + MOCKMIN + ' phút.')) + '</p><p class="rfs">' + esc(L2('The clock starts when you tap Start. You get a score for each part at the end.', 'Đồng hồ chạy khi bạn bấm Bắt đầu. Cuối bài có điểm cho từng phần.')) + '</p></div>' },
    ...r.map(s => ({ t: 'yk', k: 'read', s })), ...l.map(s => ({ t: 'yk', k: 'listen', s })), { t: 'yw', s: pick(YKI.write) }, { t: 'ys', s: pick(YKI.speak) }],
    { unit: null, title: 'YKI' });
  Q.mock = { t0: 0, p: { read: [0, 0], listen: [0, 0], write: [0, 0], speak: [0, 0] }, timer: null };
};
const mockAdd = (part, r, n) => { if (Q && Q.mock) { Q.mock.p[part][0] += r; Q.mock.p[part][1] += n; } };
const mockTick = () => {
  const m = Q && Q.mock; if (!m || !m.t0 || Q.end) return clearInterval(m && m.timer);
  const left = Math.max(0, m.t0 + MOCKMIN * 60e3 - Date.now()), mm = Math.floor(left / 60e3), ss = Math.floor(left % 60e3 / 1e3);
  $('qtitle').textContent = 'YKI ' + mm + ':' + String(ss).padStart(2, '0');
  if (!left) { clearInterval(m.timer); if (Q.ys) clearInterval(Q.ys.timer); Q.k = Q.list.length - 1; qFinish(); }
};
// the clock starts after the intro card
$('qform').addEventListener('submit', () => { const m = Q && Q.mock; if (m && !m.t0 && Q.k === 0) { m.t0 = Date.now(); m.timer = setInterval(mockTick, 1000); } }, true);
const mockFinish = () => {
  const m = Q.mock; clearInterval(m.timer);
  const parts = [['read', L2('Reading', 'Đọc')], ['listen', L2('Listening', 'Nghe')], ['write', L2('Writing', 'Viết')], ['speak', L2('Speaking', 'Nói')]];
  const rows = parts.map(([p, name]) => { const [r, n] = m.p[p], pc = n ? Math.round(100 * r / n) : 0; return [name, pc, n > 0]; });
  S.ymk = S.ymk || []; S.ymk.push([today(), ...rows.map(x => x[1])]); if (S.ymk.length > 20) S.ymk.shift(); save();
  $('qq').innerHTML = '<div class="tcard ymr"><span class="tk">' + esc(L2('Your parts', 'Kết quả từng phần')) + '</span>' + rows.map(([name, pc, did]) =>
    '<div class="ymp"><span>' + esc(name) + '</span><span class="mbar"><i style="width:' + pc + '%"></i></span><em>' + (did ? pc + '%' : L2('not done', 'chưa làm')) + '</em></div>' +
    '<p class="ymv ' + (pc >= 60 ? 'ok' : 'no') + '">' + esc(!did ? '' : pc >= 60 ? L2('Around level 3', 'Khoảng mức 3') : L2('Not level 3 yet', 'Chưa tới mức 3')) + '</p>').join('') +
    '<p class="rfs">' + esc(L2('An estimate from the practice in this app, not an official score.', 'Đây là ước tính theo bài luyện trong app, không phải điểm thi chính thức.')) + '</p></div>';
  $('qq').classList.add('teach'); $('qen').textContent = ''; $('qgo').textContent = L2('Done', 'Xong');
};
// speaking in the mock: say how it went after hearing the example
const ysRate = () => '<div class="ysr"><p class="rfs">' + esc(L2('Compared with the example, did you say enough?', 'So với bài mẫu, bạn đã nói đủ ý chưa?')) + '</p><button type="button" class="chip" data-ys="1">' + esc(L2('Yes, mostly', 'Khá đủ')) + '</button><button type="button" class="chip" data-ys="0">' + esc(L2('Not yet', 'Chưa đủ')) + '</button></div>';
$('qq').addEventListener('click', e => {
  const b = e.target.closest('[data-ys]'); if (!b || !Q || !Q.mock || Q.mock.ysd) return;
  Q.mock.ysd = true; mockAdd('speak', +b.dataset.ys, 1);
  for (const c of $('qq').querySelectorAll('[data-ys]')) { c.disabled = true; c.classList.toggle('on', c === b); }
});

// ===== 10. study calendar: the last 15 weeks =====
const calHtml = () => {
  const H = S.hist || {}, G2 = GOAL(), end = new Date(); end.setHours(0, 0, 0, 0);
  const start = new Date(end); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 7 * 14);
  const k = isVi() ? 1 : 0, cols = [];
  for (let w = 0; w < 15; w++) {
    let c = '';
    for (let d = 0; d < 7; d++) {
      const day = new Date(start); day.setDate(start.getDate() + w * 7 + d);
      const n = H[dayKey(day)] || 0, lv = day > end ? 'f' : !n ? '' : n >= G2 ? 'l3' : n >= G2 / 2 ? 'l2' : 'l1';
      c += '<i class="' + lv + '" title="' + day.getDate() + '.' + (day.getMonth() + 1) + ': ' + n + '"></i>';
    }
    cols.push('<div>' + c + '</div>');
  }
  const days = isVi() ? ['T2', '', 'T4', '', 'T6', '', 'CN'] : ['Mo', '', 'We', '', 'Fr', '', 'Su'];
  return '<div class="cal"><div class="cald">' + days.map(d => '<small>' + d + '</small>').join('') + '</div><div class="calg">' + cols.join('') + '</div></div>' +
    '<div class="calk"><small>' + esc(L2('none', 'chưa học')) + '</small><i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><small>' + esc(L2('daily goal', 'đủ mục tiêu')) + '</small></div>';
};

// ===== back button: close the new layers first =====
// main.js sets __back after this file, so wrap it once everything has loaded
setTimeout(() => {
  const ob = window.__back;
  window.__back = () => {
    if (!wpop.hidden) { wpop.hidden = true; return true; }
    if (!$('msv').hidden) { $('msv').hidden = true; return true; }
    if (!$('ref').hidden) { $('ref').hidden = true; return true; }
    return ob();
  };
}, 0);

// ===== hold a word: a small card with its meaning =====
const wpop = document.createElement('div'); wpop.className = 'wpop'; wpop.id = 'wpop'; wpop.hidden = true; wpop.setAttribute('role', 'dialog'); document.body.appendChild(wpop);
let lpT = null, lpX = 0, lpY = 0, lpFired = false, wpWord = '';
const wordPop = el => {
  const raw = (el.querySelector('.ilw') || el).textContent.trim(), w = raw.replace(/[.,!?:;"“”()]/g, '');
  if (!w || /^\d+$/.test(w)) return;
  const hit = findWords(w)[0], key = meanKey(w), m = hit ? [hit.en, hit.vi] : key ? DICT[key] : null;
  const base = hit ? hit.fi : key || '', vi = isVi();
  wpWord = base || w;
  const canSave = hit && hit.u && sentFor(hit.fi);
  wpop.innerHTML = '<b class="wpw">' + paint(w) + '</b>' + (base && base.toLowerCase() !== w.toLowerCase() ? '<small class="wpb">' + esc(L2('from ', 'từ gốc ')) + '<b>' + paint(base) + '</b></small>' : '') +
    '<span class="wpm">' + esc(m ? m[vi ? 1 : 0] : L2('No meaning saved for this word yet.', 'Chưa có nghĩa cho từ này.')) + '</span>' +
    (hit && hit.u ? '<small class="wpl">' + esc(L2('Lesson: ', 'Bài: ') + uT(hit.u)) + '</small>' : '') +
    '<div class="wpa"><button type="button" data-wp="say" aria-label="' + esc(L2('Play', 'Nghe')) + '">' + SPK + '</button>' +
    (canSave ? '<button type="button" data-wp="save" class="' + (mySaved(hit.fi) ? 'on' : '') + '" aria-label="' + esc(L2('Save word', 'Lưu từ')) + '"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button>' : '') + '</div>';
  wpop.hidden = false;
  const r = el.getBoundingClientRect(), pw = wpop.offsetWidth, ph = wpop.offsetHeight;
  let left = Math.min(innerWidth - pw - 10, Math.max(10, r.left + r.width / 2 - pw / 2)), top = r.top - ph - 10;
  if (top < 10) top = r.bottom + 10;
  wpop.style.left = left + 'px'; wpop.style.top = top + 'px';
  wpop.classList.remove('in'); void wpop.offsetWidth; wpop.classList.add('in');
  say(w, null);
};
document.addEventListener('pointerdown', e => {
  if (!wpop.hidden && !e.target.closest('#wpop')) wpop.hidden = true;
  const w = e.target.closest('.il'); if (!w) return;
  lpX = e.clientX; lpY = e.clientY; lpFired = false; clearTimeout(lpT);
  lpT = setTimeout(() => { lpT = null; lpFired = true; try { if (S.snd !== false && navigator.vibrate) navigator.vibrate(10); } catch (x) {} wordPop(w); }, 430);
}, true);
document.addEventListener('pointermove', e => { if (lpT && Math.hypot(e.clientX - lpX, e.clientY - lpY) > 8) { clearTimeout(lpT); lpT = null; } }, true);
document.addEventListener('pointerup', () => { clearTimeout(lpT); lpT = null; }, true);
document.addEventListener('pointercancel', () => { clearTimeout(lpT); lpT = null; }, true);
// the tap that ends a long press should not also play the row or submit
document.addEventListener('click', e => { if (lpFired) { lpFired = false; if (!e.target.closest('#wpop')) { e.stopPropagation(); e.preventDefault(); } } }, true);
document.addEventListener('contextmenu', e => { if (e.target.closest('.il')) e.preventDefault(); });
document.addEventListener('scroll', () => { if (!wpop.hidden) wpop.hidden = true; }, true);
wpop.addEventListener('click', e => {
  const b = e.target.closest('[data-wp]'); if (!b) return;
  if (b.dataset.wp === 'say') return say(wpWord, null);
  const w = wpWord, x = V.flatMap(u => u.items).find(y => y.ans[0] === w), s = sentFor(w); if (!x || !s) return;
  S.my = S.my || [];
  if (mySaved(w)) { S.my = S.my.filter(m => m.w !== myKey(w)); S.rev = S.rev.filter(r => !(r.k.m === 'w' && r.k.w === myKey(w))); b.classList.remove('on'); }
  else { S.my.push({ w: myKey(w), f: s.form, b: w, en: x.en, vi: x.vi, s: s.fi.replace('___', s.form), se: s.en, sv: s.vi }); S.rev.push({ k: { m: 'w', w: myKey(w) }, st: 1, due: Date.now() + IV[1] }); b.classList.add('on'); }
  save();
});
// the search keyboard goes away on Enter
$('pvs').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });

// the word card goes away when the screen, a sheet or the question changes
new MutationObserver(ms => { if (!wpop.hidden && ms.some(m => m.target !== wpop && m.target.id !== 'wpop')) wpop.hidden = true; }).observe(document.body, { attributes: true, attributeFilter: ['hidden'], subtree: true });
new MutationObserver(() => { if (!wpop.hidden) wpop.hidden = true; }).observe($('qq'), { childList: true });

// settings tabs
$('stabs').addEventListener('click', e => {
  const b = e.target.closest('[data-st]'); if (!b) return;
  for (const x of $('stabs').children) x.classList.toggle('on', x === b);
  for (const p of document.querySelectorAll('.sgrp')) p.hidden = p.dataset.pane !== b.dataset.st;
});
