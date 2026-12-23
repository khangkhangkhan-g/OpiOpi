// ---------- Kokkola dialogues: the app speaks, you answer by tapping or speaking ----------
// line: [Finnish, English, Vietnamese, options]; option: [Finnish, English, Vietnamese, next line or 'end', correct, why EN, why VI]
const DLG = [
{ id: 'd1', lv: 'A1', t: ['At the checkout', 'Ở quầy thu ngân'], who: ['Cashier', 'Thu ngân'], end: ['Kiitos ja hyvää päivänjatkoa!', 'Thanks and have a nice day!', 'Cảm ơn và chúc một ngày tốt lành!'],
  l: [['Hei! Löytyikö kaikki?', 'Hi! Did you find everything?', 'Chào! Bạn tìm được đủ đồ chưa?', [
        ['Löytyi, kiitos.', 'Yes, thanks.', 'Có, cảm ơn.', 1, 1], ['Hei! En löytänyt maitoa.', 'Hi! I didn\'t find the milk.', 'Chào! Tôi không tìm thấy sữa.', 4, 1],
        ['Minä olen kassa.', 'I am the checkout.', 'Tôi là quầy thu ngân.', 0, 0, 'I am the checkout.|Löytyi, kiitos.|Yes, I found everything, thanks.|She asked whether you found everything.', 'Tôi là quầy thu ngân.|Löytyi, kiitos.|Tìm được hết rồi, cảm ơn.|Cô ấy hỏi bạn đã tìm đủ đồ chưa.']]],
      ['Onko sinulla Plussa-kortti?', 'Do you have a Plussa card?', 'Bạn có thẻ Plussa không?', [
        ['Ei ole.', 'No, I don\'t.', 'Không có.', 2, 1], ['On, tässä.', 'Yes, here.', 'Có, đây.', 2, 1],
        ['Ei ole kortti.', 'No card.', 'Không có thẻ.', 0, 0, 'Wrong form: kortti needs an ending here.|Ei ole.|No, I don\'t.|After ei ole the thing takes the partitive: korttia. A short Ei ole is enough.', 'Sai dạng: kortti cần thêm đuôi.|Ei ole.|Không có.|Sau ei ole, vật thêm đuôi partitive: korttia. Nói gọn Ei ole là đủ.']]],
      ['Tarvitsetko kassin?', 'Do you need a bag?', 'Bạn có cần túi không?', [
        ['Tarvitsen, kiitos.', 'Yes, please.', 'Có, cảm ơn.', 3, 1], ['Ei kiitos.', 'No thanks.', 'Không, cảm ơn.', 3, 1],
        ['Tarvitsen kassi.', 'I need bag.', 'Tôi cần túi.', 0, 0, 'Wrong form: kassi needs an ending here.|Tarvitsen, kiitos.|Yes, I need one, thanks.|tarvita wants the partitive: kassia. Or answer with the verb alone.', 'Sai dạng: kassi cần thêm đuôi.|Tarvitsen, kiitos.|Có, cảm ơn.|tarvita đòi đuôi partitive: kassia. Hoặc chỉ trả lời bằng động từ.']]],
      ['Se on yhteensä kaksitoista euroa. Kortilla vai käteisellä?', 'That\'s twelve euros in total. Card or cash?', 'Tổng cộng mười hai euro. Thẻ hay tiền mặt?', [
        ['Kortilla, kiitos.', 'By card, please.', 'Bằng thẻ, cảm ơn.', 'end', 1], ['Käteisellä.', 'In cash.', 'Tiền mặt.', 'end', 1],
        ['Kortti.', 'Card.', 'Thẻ.', 0, 0, 'A card.|Kortilla, kiitos.|By card, please.|To say how you pay, add -lla: kortilla by card, käteisellä in cash.', 'Cái thẻ.|Kortilla, kiitos.|Trả bằng thẻ.|Nói trả bằng gì thì thêm -lla: kortilla bằng thẻ, käteisellä bằng tiền mặt.']]],
      ['Maito on tuolla takana, kylmähyllyssä.', 'The milk is back there, on the cold shelf.', 'Sữa ở đằng sau, trên kệ lạnh.', [
        ['Kiitos! Haen sen.', 'Thanks! I\'ll get it.', 'Cảm ơn! Tôi đi lấy.', 1, 1],
        ['Missä maito on?', 'Where is the milk?', 'Sữa ở đâu?', 0, 0, 'Where is the milk?|Kiitos! Haen sen.|Thanks! I\'ll get it.|She just told you where: tuolla takana, back there.', 'Sữa ở đâu?|Kiitos! Haen sen.|Cảm ơn! Tôi đi lấy.|Cô ấy vừa chỉ chỗ rồi: tuolla takana, đằng sau kia.']]]] },
{ id: 'd2', lv: 'A1', t: ['On the bus', 'Trên xe buýt'], who: ['Driver', 'Tài xế'], end: ['Okei, istu vain!', 'Okay, take a seat!', 'Được, mời ngồi!'],
  l: [['Hei. Mihin olet menossa?', 'Hi. Where are you going?', 'Chào. Bạn đi đâu?', [
        ['Keskustaan.', 'To the centre.', 'Vào trung tâm.', 1, 1], ['Centriaan, kiitos.', 'To Centria, please.', 'Đến Centria.', 1, 1],
        ['Keskustassa.', 'In the centre.', 'Ở trung tâm.', 0, 0, 'In the centre. You are already there.|Keskustaan.|To the centre.|Mihin asks where to. Going into a place: repeat the last vowel and add -n. keskusta → keskustaan.', 'Ở trong trung tâm. Tức là bạn đang ở đó rồi.|Keskustaan.|Đến trung tâm.|Mihin hỏi đi đến đâu. Đi vào một nơi: lặp nguyên âm cuối rồi thêm -n. keskusta → keskustaan.']]],
      ['Kertalippu maksaa kolme euroa. Onko sinulla matkakortti?', 'A single ticket costs three euros. Do you have a travel card?', 'Vé một lượt giá ba euro. Bạn có thẻ đi xe không?', [
        ['Ei ole. Ostan kertalipun.', 'No. I\'ll buy a single ticket.', 'Không có. Tôi mua vé một lượt.', 2, 1], ['On. Tässä, olkaa hyvä.', 'Yes. Here you are.', 'Có. Đây ạ.', 3, 1],
        ['Minulla ei ole matkakortti.', 'I don\'t have travel card.', 'Tôi không có thẻ.', 0, 0, 'Wrong form: matkakortti needs an ending here.|Ei ole. Ostan kertalipun.|No. I\'ll buy a single ticket.|After ei ole the thing takes the partitive: matkakorttia.', 'Sai dạng: matkakortti cần thêm đuôi.|Ei ole. Ostan kertalipun.|Không có. Tôi mua vé lượt.|Sau ei ole, vật thêm đuôi partitive: matkakorttia.']]],
      ['Maksatko kortilla?', 'Are you paying by card?', 'Bạn trả bằng thẻ à?', [
        ['Joo, kortilla.', 'Yes, by card.', 'Vâng, bằng thẻ.', 3, 1], ['Maksan käteisellä.', 'I\'ll pay cash.', 'Tôi trả tiền mặt.', 3, 1],
        ['Minä maksaa.', 'I pays.', 'Tôi trả.', 0, 0, 'Wrong person: maksaa is for hän.|Maksan käteisellä.|I\'ll pay in cash.|With minä the verb ends in -n: maksan.', 'Sai ngôi: maksaa là của hän.|Maksan käteisellä.|Tôi trả tiền mặt.|Với minä, động từ tận cùng bằng -n: maksan.']]],
      ['Selvä. Missä haluat jäädä pois?', 'Okay. Where do you want to get off?', 'Được. Bạn muốn xuống ở đâu?', [
        ['Torin pysäkillä.', 'At the market square stop.', 'Ở trạm quảng trường chợ.', 'end', 1], ['Voitko sanoa, kun olemme Centrialla?', 'Can you tell me when we are at Centria?', 'Bác báo tôi khi đến Centria được không?', 'end', 1],
        ['Pysäkki.', 'Stop.', 'Trạm.', 0, 0, 'A stop.|Torin pysäkillä.|At the market square stop.|He asks where. At a stop is -lla: pysäkillä.', 'Cái trạm.|Torin pysäkillä.|Ở trạm quảng trường.|Bác tài hỏi ở đâu. Ở trạm thì dùng -lla: pysäkillä.']]]] },
{ id: 'd3', lv: 'A2', t: ['Student services at Centria', 'Phòng dịch vụ sinh viên ở Centria'], who: ['Staff', 'Nhân viên'], end: ['Hyvä. Mukavaa päivää!', 'Good. Have a nice day!', 'Tốt. Chúc một ngày vui!'],
  l: [['Hei, miten voin auttaa?', 'Hi, how can I help?', 'Chào, tôi giúp gì được?', [
        ['Haluaisin ilmoittautua suomen kurssille.', 'I\'d like to sign up for the Finnish course.', 'Tôi muốn đăng ký khóa tiếng Phần Lan.', 1, 1], ['Tarvitsen opiskelijatodistuksen.', 'I need a student certificate.', 'Tôi cần giấy xác nhận sinh viên.', 3, 1],
        ['Minä auttaa.', 'I helps.', 'Tôi giúp.', 0, 0, 'Wrong person, and it says I help.|Tarvitsen opiskelijatodistuksen.|I need a student certificate.|She offers to help you. Say what you need.', 'Sai ngôi, và nghĩa là tôi giúp.|Tarvitsen opiskelijatodistuksen.|Tôi cần giấy xác nhận sinh viên.|Cô ấy hỏi giúp gì được. Hãy nói bạn cần gì.']]],
      ['Selvä. Mikä on opiskelijanumerosi?', 'Okay. What is your student number?', 'Được. Mã sinh viên của bạn là gì?', [
        ['Se on 12345.', 'It\'s 12345.', 'Là 12345.', 2, 1], ['Opiskelijanumeroni on 12345.', 'My student number is 12345.', 'Mã sinh viên của tôi là 12345.', 2, 1],
        ['Minun nimi on Minh.', 'My name is Minh.', 'Tên tôi là Minh.', 0, 0, 'My name is Minh.|Se on 12345.|It is 12345.|She asked for your student number, not your name.', 'Tên tôi là Minh.|Se on 12345.|Là 12345.|Cô ấy hỏi mã sinh viên, không hỏi tên.']]],
      ['Kiitos. Kurssi alkaa maanantaina kello yhdeksän. Sopiiko se?', 'Thanks. The course starts on Monday at nine. Does that suit you?', 'Cảm ơn. Khóa học bắt đầu thứ Hai lúc chín giờ. Bạn thấy được không?', [
        ['Sopii hyvin, kiitos.', 'That suits me well, thanks.', 'Rất tiện, cảm ơn.', 'end', 1], ['Valitettavasti en pääse silloin. Onko iltakurssia?', 'Sadly I can\'t then. Is there an evening course?', 'Tiếc là lúc đó tôi không đi được. Có lớp buổi tối không?', 4, 1],
        ['Maanantai kello yhdeksän.', 'Monday at nine.', 'Thứ Hai lúc chín giờ.', 0, 0, 'Monday, nine o\'clock.|Sopii hyvin, kiitos.|That suits me well, thanks.|Sopiiko? is a yes or no question. Answer Sopii yes or Ei sovi no.', 'Thứ Hai, chín giờ.|Sopii hyvin, kiitos.|Được, cảm ơn.|Sopiiko? là câu hỏi có hay không. Trả lời Sopii được hoặc Ei sovi không được.']]],
      ['Todistuksen saat OMA-palvelusta. Tarvitsetko sen suomeksi vai englanniksi?', 'You get the certificate from the OMA service. Do you need it in Finnish or English?', 'Bạn lấy giấy qua dịch vụ OMA. Bạn cần bản tiếng Phần Lan hay tiếng Anh?', [
        ['Englanniksi, kiitos.', 'In English, please.', 'Tiếng Anh, cảm ơn.', 'end', 1], ['Suomeksi.', 'In Finnish.', 'Tiếng Phần Lan.', 'end', 1],
        ['Englanti.', 'English.', 'Tiếng Anh.', 0, 0, 'English, the name of the language.|Englanniksi, kiitos.|In English, please.|In a language takes -ksi: englanniksi, suomeksi.', 'Tiếng Anh, tên ngôn ngữ.|Englanniksi, kiitos.|Bằng tiếng Anh.|Bằng tiếng gì thì dùng -ksi: englanniksi, suomeksi.']]],
      ['On. Iltakurssi on tiistaisin ja torstaisin kello 17.', 'Yes. The evening course is on Tuesdays and Thursdays at 17.', 'Có. Lớp buổi tối vào thứ Ba và thứ Năm lúc 17 giờ.', [
        ['Hienoa, otan sen.', 'Great, I\'ll take it.', 'Tuyệt, tôi chọn lớp đó.', 'end', 1], ['Kiitos, ilmoittaudun siihen.', 'Thanks, I\'ll sign up for it.', 'Cảm ơn, tôi sẽ đăng ký lớp đó.', 'end', 1]]]] },
{ id: 'd4', lv: 'A2', t: ['Booking a doctor', 'Đặt lịch khám'], who: ['Nurse', 'Y tá'], end: ['Hyvä. Ota henkilökortti mukaan. Hyvää paranemista!', 'Good. Bring your ID. Get well soon!', 'Tốt. Nhớ mang thẻ căn cước. Chúc mau khỏe!'],
  l: [['Terveysasema, hoitaja Laine. Miten voin auttaa?', 'Health centre, nurse Laine. How can I help?', 'Trạm y tế, y tá Laine. Tôi giúp gì được?', [
        ['Haluaisin varata lääkäriajan.', 'I\'d like to book a doctor\'s appointment.', 'Tôi muốn đặt lịch khám bác sĩ.', 1, 1], ['Olen sairas. Tarvitsen apua.', 'I am ill. I need help.', 'Tôi bị ốm. Tôi cần giúp đỡ.', 1, 1],
        ['Minä olen lääkäri.', 'I am a doctor.', 'Tôi là bác sĩ.', 0, 0, 'I am a doctor.|Haluaisin varata lääkäriajan.|I\'d like to book a doctor\'s appointment.|You are calling to book a time.', 'Tôi là bác sĩ.|Haluaisin varata lääkäriajan.|Tôi muốn đặt lịch khám bác sĩ.|Bạn gọi để đặt lịch khám.']]],
      ['Mitä oireita sinulla on?', 'What symptoms do you have?', 'Bạn có triệu chứng gì?', [
        ['Minulla on kuumetta ja yskää.', 'I have a fever and a cough.', 'Tôi bị sốt và ho.', 2, 1], ['Päätä särkee ja kurkku on kipeä.', 'I have a headache and a sore throat.', 'Tôi đau đầu và đau họng.', 2, 1],
        ['Minä on kuume.', 'I is fever.', 'Tôi là sốt.', 0, 0, 'Wrong form: it reads I is fever.|Minulla on kuumetta.|I have a fever.|To have is minulla on. An illness takes the partitive: kuumetta.', 'Sai dạng: nghĩa như tôi là sốt.|Minulla on kuumetta.|Tôi bị sốt.|Có là minulla on. Bệnh thêm đuôi partitive: kuumetta.']]],
      ['Kuinka kauan oireet ovat jatkuneet?', 'How long have the symptoms lasted?', 'Triệu chứng kéo dài bao lâu rồi?', [
        ['Kolme päivää.', 'Three days.', 'Ba ngày.', 3, 1], ['Eilisestä asti.', 'Since yesterday.', 'Từ hôm qua.', 3, 1],
        ['Kolme päivä.', 'Three day.', 'Ba ngày.', 0, 0, 'Wrong form: päivä needs an ending after a number.|Kolme päivää.|Three days.|After a number the noun takes the partitive: päivää.', 'Sai dạng: sau số đếm päivä cần thêm đuôi.|Kolme päivää.|Ba ngày.|Sau số đếm, danh từ thêm đuôi partitive: päivää.']]],
      ['Lääkäri voi nähdä sinut huomenna kello 14. Sopiiko?', 'The doctor can see you tomorrow at 14. Does that suit you?', 'Bác sĩ có thể khám bạn ngày mai lúc 14 giờ. Được không?', [
        ['Sopii, kiitos.', 'That suits me, thanks.', 'Được, cảm ơn.', 'end', 1], ['Voisiko aika olla aamulla?', 'Could the time be in the morning?', 'Có thể hẹn buổi sáng không?', 4, 1],
        ['Huomenna kello neljätoista on.', 'Tomorrow at fourteen is.', 'Ngày mai lúc mười bốn giờ là.', 0, 0, 'Tomorrow at 14 is. The sentence is not finished.|Sopii, kiitos.|That suits me, thanks.|Sopiiko? is a yes or no question. Answer Sopii yes or Ei sovi no.', 'Ngày mai lúc 14 giờ là. Câu chưa xong.|Sopii, kiitos.|Được, cảm ơn.|Sopiiko? là câu hỏi có hay không. Trả lời Sopii được hoặc Ei sovi không được.']]],
      ['Aamulla on vapaa aika kello 8.30.', 'There is a free time in the morning at 8.30.', 'Buổi sáng còn trống lúc 8.30.', [
        ['Se sopii hyvin.', 'That suits me well.', 'Giờ đó rất tiện.', 'end', 1], ['Kiitos, otan sen.', 'Thanks, I\'ll take it.', 'Cảm ơn, tôi chọn giờ đó.', 'end', 1]]]] },
{ id: 'd5', lv: 'A2', t: ['A shift at the café', 'Ca làm ở quán cà phê'], who: ['Manager', 'Quản lý'], end: ['Kiitos, olet ihana!', 'Thanks, you\'re great!', 'Cảm ơn, bạn tuyệt lắm!'],
  l: [['Moi! Voisitko tehdä lauantaina aamuvuoron?', 'Hi! Could you do a morning shift on Saturday?', 'Chào! Thứ Bảy bạn làm ca sáng được không?', [
        ['Voin. Mihin aikaan se alkaa?', 'I can. What time does it start?', 'Được. Ca bắt đầu lúc mấy giờ?', 1, 1], ['Valitettavasti en voi, minulla on tentti.', 'Sadly I can\'t, I have an exam.', 'Tiếc là tôi không làm được, tôi có bài thi.', 2, 1],
        ['Minä voin lauantai.', 'I can Saturday.', 'Tôi được thứ Bảy.', 0, 0, 'Wrong form: lauantai needs an ending.|Voin. Mihin aikaan se alkaa?|I can. What time does it start?|On a day takes -na: lauantaina. Or just say Voin.', 'Sai dạng: lauantai cần thêm đuôi.|Voin. Mihin aikaan se alkaa?|Được. Mấy giờ bắt đầu?|Vào ngày nào thì dùng -na: lauantaina. Hoặc chỉ nói Voin.']]],
      ['Vuoro alkaa kello seitsemän ja loppuu kello kolme.', 'The shift starts at seven and ends at three.', 'Ca bắt đầu lúc bảy giờ và kết thúc lúc ba giờ.', [
        ['Selvä, tulen ajoissa.', 'Okay, I\'ll be on time.', 'Được, tôi sẽ đến đúng giờ.', 'end', 1], ['Hyvä, nähdään lauantaina!', 'Good, see you on Saturday!', 'Tốt, hẹn gặp thứ Bảy!', 'end', 1],
        ['Seitsemän on aikaisin minulle on.', 'Seven is early for me is.', 'Bảy giờ là sớm với tôi là.', 0, 0, 'Two on in one sentence.|Selvä, tulen ajoissa.|Okay, I\'ll be on time.|One on is enough: Seitsemän on minulle aikaisin.', 'Hai chữ on trong một câu.|Selvä, tulen ajoissa.|Được, tôi sẽ đến đúng giờ.|Một chữ on là đủ: Seitsemän on minulle aikaisin.']]],
      ['Ei se mitään. Voitko tehdä sunnuntaina iltavuoron?', 'No problem. Can you do an evening shift on Sunday?', 'Không sao. Chủ nhật bạn làm ca tối được không?', [
        ['Sunnuntaina voin.', 'On Sunday I can.', 'Chủ nhật thì được.', 3, 1], ['Voin, jos se alkaa iltapäivällä.', 'I can, if it starts in the afternoon.', 'Được, nếu ca bắt đầu buổi chiều.', 3, 1],
        ['Sunnuntai on hyvä päivässä.', 'Sunday is good in day.', 'Chủ nhật tốt trong ngày.', 0, 0, 'Wrong form: it reads Sunday is good inside a day.|Sunnuntaina voin.|On Sunday I can.|On a day takes -na: sunnuntaina.', 'Sai dạng: nghĩa như chủ nhật tốt ở trong một ngày.|Sunnuntaina voin.|Chủ nhật thì được.|Vào ngày nào thì dùng -na: sunnuntaina.']]],
      ['Kiva! Vuoro alkaa kello 15 ja loppuu kello 22.', 'Nice! The shift is from 15 to 22.', 'Hay quá! Ca từ 15 đến 22 giờ.', [
        ['Selvä, kiitos!', 'Okay, thanks!', 'Được, cảm ơn!', 'end', 1], ['Kiitos, merkitsen sen kalenteriin.', 'Thanks, I\'ll put it in my calendar.', 'Cảm ơn, tôi sẽ ghi vào lịch.', 'end', 1]]]] },
{ id: 'd6', lv: 'B1', t: ['The washing machine is broken', 'Máy giặt bị hỏng'], who: ['Maintenance', 'Bảo trì'], end: ['Selvä, merkitsin tämän. Kiitos soitosta!', 'Okay, I\'ve noted it. Thanks for calling!', 'Được, tôi đã ghi lại. Cảm ơn đã gọi!'],
  l: [['Huoltoyhtiö, Mattila. Miten voin auttaa?', 'Maintenance company, Mattila. How can I help?', 'Công ty bảo trì, Mattila nghe. Tôi giúp gì được?', [
        ['Pesukone ei toimi asunnossani.', 'The washing machine in my flat doesn\'t work.', 'Máy giặt trong căn hộ của tôi bị hỏng.', 1, 1], ['Asunnossani on ongelma pesukoneen kanssa.', 'There is a problem with the washing machine in my flat.', 'Căn hộ của tôi có vấn đề với máy giặt.', 1, 1],
        ['Pesukone ei toimii.', 'The washing machine not works.', 'Máy giặt không chạy.', 0, 0, 'Wrong form: toimii keeps its ending after ei.|Pesukone ei toimi asunnossani.|The washing machine in my flat doesn\'t work.|After ei the verb drops its person ending: ei toimi.', 'Sai dạng: toimii vẫn giữ đuôi sau ei.|Pesukone ei toimi asunnossani.|Máy giặt trong căn hộ tôi không chạy.|Sau ei, động từ bỏ đuôi ngôi: ei toimi.']]],
      ['Mikä on osoitteesi?', 'What is your address?', 'Địa chỉ của bạn là gì?', [
        ['Osoitteeni on Rantakatu 5 B 12.', 'My address is Rantakatu 5 B 12.', 'Địa chỉ của tôi là Rantakatu 5 B 12.', 2, 1], ['Asun Rantakadulla, talossa 5 B, asunnossa 12.', 'I live on Rantakatu, building 5 B, flat 12.', 'Tôi ở phố Rantakatu, nhà 5 B, căn 12.', 2, 1],
        ['Minä asun Rantakatu.', 'I live Rantakatu.', 'Tôi sống Rantakatu.', 0, 0, 'Wrong form: the street needs an ending.|Osoitteeni on Rantakatu 5 B 12.|My address is Rantakatu 5 B 12.|Living on a street takes -lla: Rantakadulla. Or give it as Osoitteeni on.', 'Sai dạng: tên phố cần thêm đuôi.|Osoitteeni on Rantakatu 5 B 12.|Địa chỉ của tôi là Rantakatu 5 B 12.|Sống trên phố nào thì dùng -lla: Rantakadulla. Hoặc nói Osoitteeni on.']]],
      ['Milloin huoltomies voi tulla? Sopiiko huomenna aamupäivällä?', 'When can the repairman come? Is tomorrow morning okay?', 'Khi nào thợ sửa đến được? Sáng mai có được không?', [
        ['Huomenna sopii, olen kotona koko päivän.', 'Tomorrow is fine, I\'m home all day.', 'Ngày mai được, tôi ở nhà cả ngày.', 3, 1], ['Olen silloin koulussa. Sopisiko iltapäivä?', 'I\'m at school then. Would the afternoon suit?', 'Lúc đó tôi ở trường. Buổi chiều có được không?', 3, 1],
        ['Huomenna aamupäivä.', 'Tomorrow morning.', 'Sáng mai.', 0, 0, 'Tomorrow, late morning.|Huomenna sopii, olen kotona koko päivän.|Tomorrow suits me, I\'m home all day.|Sopiiko? is a yes or no question. Say Sopii or Ei sovi.', 'Ngày mai, buổi sáng muộn.|Huomenna sopii, olen kotona koko päivän.|Mai được, tôi ở nhà cả ngày.|Sopiiko? là câu hỏi có hay không. Nói Sopii hoặc Ei sovi.']]],
      ['Hyvä. Voiko huoltomies tulla sisään yleisavaimella, jos et ole kotona?', 'Good. Can the repairman come in with the master key if you\'re not home?', 'Tốt. Thợ có thể dùng chìa khóa chung để vào nếu bạn không ở nhà không?', [
        ['Voi, ei haittaa.', 'Yes, no problem.', 'Được, không sao.', 'end', 1], ['Haluaisin olla kotona, kun hän tulee.', 'I\'d like to be home when he comes.', 'Tôi muốn ở nhà khi anh ấy đến.', 'end', 1],
        ['Kyllä voi tulla avain.', 'Yes can come key.', 'Có thể đến chìa khóa.', 0, 0, 'Wrong form: it reads yes, a key can come.|Voi, ei haittaa.|Yes, that\'s fine.|Answer the voiko question with voi, then ei haittaa, no problem.', 'Sai dạng: nghĩa như có, chìa khoá có thể đến.|Voi, ei haittaa.|Được, không sao.|Trả lời câu voiko bằng voi, rồi ei haittaa là không sao.']]]] }
];
// match what the microphone heard against the reply options
const heardScore = (heard, fi) => { const a = toks(heard).map(fold), b = toks(fi).map(fold); if (!b.length) return 0; return b.filter(w => a.includes(w)).length / b.length; };
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const startDialog = d => {
  d = d || DLG.find(x => gBest(x.id) < 80) || pick(DLG);
  run([{ t: 'dlg', d }, ...qaEntries(3)], { unit: null, title: d.t[isVi() ? 1 : 0], dlgS: d });
};
const dlgRender = e => {
  const d = e.d; qHead(null); $('qtitle').textContent = d.t[isVi() ? 1 : 0];
  Q.dg = { d, node: 0, log: [], tries: 0 };
  $('qq').classList.add('teach'); document.querySelector('.qband').classList.add('rdb');
  dlgSay(d.l[0]);
};
const bubble = (who, s, me) => '<div class="bb' + (me ? ' me' : '') + '"><small>' + esc(who) + '</small><span>' + paint(s[0]) + '</span><i>' + esc(s[isVi() ? 2 : 1]) + '</i></div>';
const dlgDraw = () => {
  const g = Q.dg;
  $('qq').innerHTML = '<div class="tcard chat">' + g.log.join('') + '</div>';
  const c = $('qq').querySelector('.chat'); c.scrollTop = c.scrollHeight;
  document.querySelector('.qband').scrollTop = 1e6;
};
const dlgSay = line => {
  const g = Q.dg, k = isVi() ? 1 : 0;
  g.log.push(bubble(g.d.who[k], line, false)); dlgDraw(); say(line[0], null);
  const ch = $('qch'); ch.style.gridTemplateColumns = '1fr';
  ch.classList.toggle('rp', STT);
  ch.innerHTML = (STT ? '<button type="button" class="dmic" id="dmic">' + MIC + esc(L2('Say your answer', 'Nói câu trả lời')) + '</button><button type="button" class="dhint" id="dhint">' + esc(L2('Show the options', 'Xem các lựa chọn')) + '</button>' : '') +
    shuf(line[3].map((o, i) => i)).map(i => '<button type="button" class="dop" data-d="' + i + '">' + paint(line[3][i][0]) + '</button>').join('');
  $('qfb').innerHTML = ''; $('qfb').className = 'fb'; setInputs('choose');
};
const dlgPick = (i, heard) => {
  const g = Q.dg, line = g.d.l[g.node], o = line[3][i], k = isVi() ? 1 : 0, btn = $('qch').querySelector('[data-d="' + i + '"]');
  if (!o[4]) {
    g.tries++; if (btn) { btn.classList.add('bad'); btn.disabled = true; }
    const w = (k ? o[6] : o[5]).split('|');
    $('qfb').className = 'fb bad';
    $('qfb').innerHTML = '<div class="dx"><span class="dxl">' + esc(t('notq')) + '</span>' + (heard ? '<div class="you">' + esc(t('heard') + heard) + '</div>' : '') +
      (w.length === 4
        ? '<div class="dr no"><small>' + esc(L2('You said', 'Bạn nói')) + '</small><span><b>' + paint(o[0]) + '</b><i>' + hl(w[0]) + '</i></span></div>' +
          '<div class="dr yes"><small>' + esc(L2('Say', 'Nên nói')) + '</small><span><b>' + paint(w[1]) + '</b><i>' + esc(w[2]) + '</i></span></div>' +
          '<p class="dw">' + hl(w[3]) + '</p>'
        : '<p class="dw">' + hl(w[0]) + '</p>') + '</div>';
    return;
  }
  Q.n++; if (!g.tries) Q.right++; g.tries = 0; tick();
  g.log.push(bubble(L2('You', 'Bạn'), o, true));
  if (o[3] === 'end') {
    g.log.push(bubble(g.d.who[k], g.d.end, false)); dlgDraw(); say(g.d.end[0], null);
    $('qch').innerHTML = ''; $('qfb').innerHTML = ''; setInputs('next'); $('qgo').textContent = Q.k < Q.list.length - 1 ? t('next') : t('finish'); Q.dg.done = true; return;
  }
  g.node = o[3]; setTimeout(() => dlgSay(g.d.l[g.node]), 350); dlgDraw();
};
$('qch').addEventListener('click', e => {
  if (!Q || !Q.dg || Q.dg.done) return;
  const b = e.target.closest('[data-d]'); if (b) return dlgPick(+b.dataset.d);
  if (e.target.closest('#dhint')) { $('qch').classList.remove('rp'); return; }
  if (e.target.closest('#dmic')) {
    window.__sttHook = (type, v) => {
      if (type === 'start') { $('dmic').classList.add('on'); return; }
      window.__sttHook = null; const m = $('dmic'); if (m) m.classList.remove('on');
      if (type === 'error') { $('qfb').innerHTML = '<div class="you">' + esc(t('notcaught')) + '</div>'; return; }
      const heard = String((v || [])[0] || ''), line = Q.dg.d.l[Q.dg.node];
      const best = line[3].map((o, i) => [i, Math.max(...(v || []).map(h => heardScore(String(h), o[0])))]).sort((a, b) => b[1] - a[1])[0];
      if (!best || best[1] < .6) { $('qfb').className = 'fb'; $('qfb').innerHTML = '<div class="you">' + esc(t('heard') + heard + '. ' + t('notcaught')) + '</div>'; return; }
      dlgPick(best[0], heard);
    };
    try { window.AndroidSTT.listen(); } catch (err) { window.__sttHook = null; }
  }
});
$('qq').addEventListener('click', e => { const b = e.target.closest('.bb'); if (b && Q && Q.dg) b.classList.toggle('tr'); });
