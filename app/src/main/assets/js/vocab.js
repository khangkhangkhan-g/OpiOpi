// OpiOpi vocabulary chapter, from the course notes (Chapters 1 to 3). Each word: [Finnish, English, Vietnamese]
const V = [
{ id: 'w_hi', t: 'Greetings', v: 'Chào hỏi', w: [
  ['Hei', 'Hello', 'Xin chào'], ['Hyvää huomenta', 'Good morning', 'Chào buổi sáng'], ['Hyvää iltaa', 'Good evening', 'Chào buổi tối'],
  ['Hyvää yötä', 'Good night', 'Chúc ngủ ngon'], ['Mitä kuuluu?', 'How are you?', 'Bạn khỏe không?'], ['Hyvää, kiitos', 'Fine, thanks', 'Khỏe, cảm ơn'],
  ['Kiitos', 'Thank you', 'Cảm ơn'], ['Ole hyvä', "You're welcome", 'Không có gì'], ['Anteeksi', 'Sorry', 'Xin lỗi'],
  ['Ei se mitään', 'No problem', 'Không sao'], ['Näkemiin', 'Goodbye', 'Tạm biệt'], ['Moi moi', 'Bye', 'Bye nhé']] },
{ id: 'w_cls', t: 'In class', v: 'Trong lớp học', w: [
  ['En ymmärrä', "I don't understand", 'Tôi không hiểu'], ['En tiedä', "I don't know", 'Tôi không biết'],
  ['Voitko toistaa?', 'Can you repeat?', 'Bạn nhắc lại được không?'], ['Voitko puhua hitaammin?', 'Can you speak more slowly?', 'Bạn nói chậm hơn được không?'],
  ['Puhutko englantia?', 'Do you speak English?', 'Bạn có nói tiếng Anh không?'], ['Voitko auttaa minua?', 'Can you help me?', 'Bạn giúp tôi được không?'],
  ['Miten sanotaan suomeksi?', 'How do you say it in Finnish?', 'Nói bằng tiếng Phần Lan thế nào?'], ['Mitä tämä tarkoittaa?', 'What does this mean?', 'Cái này nghĩa là gì?'],
  ['Kiitos avusta', 'Thanks for the help', 'Cảm ơn đã giúp'], ['Hieno juttu', 'Great', 'Hay quá'],
  ['Kuulostaa hyvältä', 'Sounds good', 'Nghe hay đấy'], ['Ai jaa', 'Oh, I see', 'Ồ, vậy à']] },
{ id: 'w_me', t: 'Family and study', v: 'Gia đình và học tập', w: [
  ['äiti', 'mother', 'mẹ'], ['isä', 'father', 'bố'], ['veli', 'brother', 'anh, em trai'], ['sisko', 'sister', 'chị, em gái'],
  ['perhe', 'family', 'gia đình'], ['lapsi', 'child', 'trẻ em'], ['ystävä', 'friend', 'bạn'], ['opiskelija', 'student', 'sinh viên'],
  ['opettaja', 'teacher', 'giáo viên'], ['koulu', 'school', 'trường'], ['kurssi', 'course', 'khóa học'], ['tehtävä', 'exercise', 'bài tập'],
  ['tentti', 'exam', 'kỳ thi'], ['kirja', 'book', 'sách'], ['kynä', 'pen', 'bút']] },
{ id: 'w_home', t: 'Home', v: 'Nhà ở', w: [
  ['koti', 'home', 'nhà'], ['asunto', 'apartment', 'căn hộ'], ['huone', 'room', 'phòng'], ['keittiö', 'kitchen', 'bếp'],
  ['kylpyhuone', 'bathroom', 'phòng tắm'], ['sänky', 'bed', 'giường'], ['pöytä', 'table', 'bàn'], ['tuoli', 'chair', 'ghế'],
  ['avain', 'key', 'chìa khóa'], ['pesutupa', 'laundry room', 'phòng giặt'], ['opiskelija-asunto', 'student flat', 'nhà sinh viên']] },
{ id: 'w_food', t: 'Food and drink', v: 'Đồ ăn, thức uống', w: [
  ['vesi', 'water', 'nước'], ['maito', 'milk', 'sữa'], ['kahvi', 'coffee', 'cà phê'], ['tee', 'tea', 'trà'],
  ['leipä', 'bread', 'bánh mì'], ['riisi', 'rice', 'gạo, cơm'], ['kana', 'chicken', 'gà'], ['kala', 'fish', 'cá'],
  ['omena', 'apple', 'táo'], ['peruna', 'potato', 'khoai tây'], ['jäätelö', 'ice cream', 'kem'], ['sokeri', 'sugar', 'đường'],
  ['banaani', 'banana', 'chuối'], ['tomaatti', 'tomato', 'cà chua']] },
{ id: 'w_city', t: 'Town and shopping', v: 'Thành phố, mua sắm', w: [
  ['kauppa', 'shop', 'cửa hàng'], ['apteekki', 'pharmacy', 'hiệu thuốc'], ['pankki', 'bank', 'ngân hàng'], ['kirjasto', 'library', 'thư viện'],
  ['sairaala', 'hospital', 'bệnh viện'], ['asema', 'station', 'nhà ga'], ['posti', 'post office', 'bưu điện'], ['puisto', 'park', 'công viên'],
  ['kioski', 'kiosk', 'quầy hàng'], ['bussipysäkki', 'bus stop', 'trạm xe buýt'], ['hinta', 'price', 'giá'], ['raha', 'money', 'tiền'],
  ['kortti', 'card', 'thẻ'], ['kuitti', 'receipt', 'hóa đơn'], ['alennus', 'discount', 'giảm giá'], ['tarjous', 'offer', 'ưu đãi']] },
{ id: 'w_go', t: 'Getting around', v: 'Đi lại', w: [
  ['bussi', 'bus', 'xe buýt'], ['juna', 'train', 'tàu hỏa'], ['metro', 'metro', 'tàu điện ngầm'], ['auto', 'car', 'ô tô'],
  ['taksi', 'taxi', 'taxi'], ['bussilla', 'by bus', 'bằng xe buýt'], ['autolla', 'by car', 'bằng ô tô'], ['kotiin', 'home, going', 'về nhà'],
  ['kotona', 'at home', 'ở nhà'], ['töissä', 'at work', 'đang ở chỗ làm'], ['töihin', 'to work', 'đi làm'], ['ajaa', 'to drive', 'lái xe']] },
{ id: 'w_land', t: 'Countries', v: 'Quốc gia', w: [
  ['Suomi', 'Finland', 'Phần Lan'], ['Vietnam', 'Vietnam', 'Việt Nam'], ['Ruotsi', 'Sweden', 'Thụy Điển'], ['Norja', 'Norway', 'Na Uy'],
  ['Viro', 'Estonia', 'Estonia'], ['Venäjä', 'Russia', 'Nga'], ['Ranska', 'France', 'Pháp'], ['Saksa', 'Germany', 'Đức'],
  ['Espanja', 'Spain', 'Tây Ban Nha'], ['Englanti', 'England', 'Anh'], ['Kiina', 'China', 'Trung Quốc'], ['Japani', 'Japan', 'Nhật Bản'],
  ['Kreikka', 'Greece', 'Hy Lạp'], ['Yhdysvallat', 'the United States', 'Hoa Kỳ'], ['Tanska', 'Denmark', 'Đan Mạch'], ['Puola', 'Poland', 'Ba Lan']] },
{ id: 'w_who', t: 'Nationality and language', v: 'Quốc tịch và ngôn ngữ', w: [
  ['suomalainen', 'Finnish person', 'người Phần Lan'], ['vietnamilainen', 'Vietnamese person', 'người Việt Nam'], ['ruotsalainen', 'Swedish person', 'người Thụy Điển'],
  ['venäläinen', 'Russian person', 'người Nga'], ['brasilialainen', 'Brazilian person', 'người Brazil'], ['kiinalainen', 'Chinese person', 'người Trung Quốc'],
  ['kieli', 'language', 'ngôn ngữ'], ['äidinkieli', 'mother tongue', 'tiếng mẹ đẻ'], ['suomea', 'Finnish, after puhua', 'tiếng Phần Lan, sau puhua'],
  ['englantia', 'English, after puhua', 'tiếng Anh, sau puhua'], ['kotoisin', 'from, by origin', 'quê ở'], ['minkämaalainen', 'from which country', 'người nước nào']] },
{ id: 'w_wrd', t: 'Small words', v: 'Từ nối, từ ngắn', w: [
  ['ja', 'and', 'và'], ['mutta', 'but', 'nhưng'], ['koska', 'because', 'vì'], ['sitten', 'then', 'sau đó'],
  ['myös', 'also', 'cũng'], ['nyt', 'now', 'bây giờ'], ['ensin', 'first', 'trước tiên'], ['vähän', 'a little', 'một ít'],
  ['jo', 'already', 'đã'], ['vielä', 'still, yet', 'vẫn, còn'], ['kohta', 'soon', 'sắp'], ['melkein', 'almost', 'gần như'],
  ['vasta', 'only, not until', 'mới, mãi mới'], ['muu', 'other', 'khác'], ['tänään', 'today', 'hôm nay'], ['huomenna', 'tomorrow', 'ngày mai']] },
{ id: 'w_adj', t: 'Adjectives', v: 'Tính từ', w: [
  ['hyvä', 'good', 'tốt'], ['huono', 'bad', 'xấu, kém'], ['iso', 'big', 'lớn'], ['pieni', 'small', 'nhỏ'],
  ['uusi', 'new', 'mới'], ['vanha', 'old', 'cũ, già'], ['kallis', 'expensive', 'đắt'], ['halpa', 'cheap', 'rẻ'],
  ['vaikea', 'difficult', 'khó'], ['helppo', 'easy', 'dễ'], ['kaunis', 'beautiful', 'đẹp'], ['ruma', 'ugly', 'xấu xí'],
  ['nopea', 'fast', 'nhanh'], ['hidas', 'slow', 'chậm'], ['pitkä', 'long, tall', 'dài, cao'], ['lyhyt', 'short', 'ngắn, thấp']] },
{ id: 'w_col', t: 'Colours', v: 'Màu sắc', w: [
  ['valkoinen', 'white', 'trắng'], ['musta', 'black', 'đen'], ['punainen', 'red', 'đỏ'], ['sininen', 'blue', 'xanh dương'],
  ['vihreä', 'green', 'xanh lá'], ['keltainen', 'yellow', 'vàng'], ['harmaa', 'grey', 'xám'], ['ruskea', 'brown', 'nâu']] },
{ id: 'w_sky', t: 'Weather', v: 'Thời tiết', w: [
  ['sää', 'weather', 'thời tiết'], ['aurinko paistaa', 'the sun shines', 'trời nắng'], ['sataa', 'it rains', 'trời mưa'], ['sataa lunta', 'it snows', 'tuyết rơi'],
  ['tuulee', 'it is windy', 'có gió'], ['on pilvistä', 'it is cloudy', 'trời nhiều mây'], ['on sumuista', 'it is foggy', 'có sương mù'], ['on lämmin', 'it is warm', 'trời ấm'],
  ['on kylmä', 'it is cold', 'trời lạnh'], ['pakkanen', 'frost', 'trời dưới 0 độ'], ['helle', 'heat wave', 'nắng nóng'], ['aste', 'degree', 'độ'],
  ['räntä', 'sleet', 'mưa tuyết'], ['ukkonen', 'thunder', 'sấm sét'], ['on liukasta', 'it is slippery', 'đường trơn'], ['valoisa', 'bright', 'sáng']] },
{ id: 'w_day', t: 'Days', v: 'Các thứ', w: [
  ['maanantai', 'Monday', 'thứ Hai'], ['tiistai', 'Tuesday', 'thứ Ba'], ['keskiviikko', 'Wednesday', 'thứ Tư'], ['torstai', 'Thursday', 'thứ Năm'],
  ['perjantai', 'Friday', 'thứ Sáu'], ['lauantai', 'Saturday', 'thứ Bảy'], ['sunnuntai', 'Sunday', 'Chủ nhật'], ['viikko', 'week', 'tuần'],
  ['maanantaina', 'on Monday', 'vào thứ Hai'], ['maanantaisin', 'on Mondays', 'các thứ Hai']] },
{ id: 'w_mon', t: 'Months', v: 'Các tháng', w: [
  ['tammikuu', 'January', 'tháng Một'], ['helmikuu', 'February', 'tháng Hai'], ['maaliskuu', 'March', 'tháng Ba'], ['huhtikuu', 'April', 'tháng Tư'],
  ['toukokuu', 'May', 'tháng Năm'], ['kesäkuu', 'June', 'tháng Sáu'], ['heinäkuu', 'July', 'tháng Bảy'], ['elokuu', 'August', 'tháng Tám'],
  ['syyskuu', 'September', 'tháng Chín'], ['lokakuu', 'October', 'tháng Mười'], ['marraskuu', 'November', 'tháng Mười một'], ['joulukuu', 'December', 'tháng Mười hai']] },
{ id: 'w_time', t: 'Seasons and times of day', v: 'Mùa và buổi', w: [
  ['talvi', 'winter', 'mùa đông'], ['kevät', 'spring', 'mùa xuân'], ['kesä', 'summer', 'mùa hè'], ['syksy', 'autumn', 'mùa thu'],
  ['aamu', 'morning', 'buổi sáng'], ['aamupäivä', 'late morning', 'buổi trước trưa'], ['iltapäivä', 'afternoon', 'buổi chiều'], ['ilta', 'evening', 'buổi tối'],
  ['yö', 'night', 'ban đêm'], ['päivä', 'day', 'ngày'], ['talvella', 'in winter', 'vào mùa đông'], ['kesällä', 'in summer', 'vào mùa hè'],
  ['aamulla', 'in the morning', 'vào buổi sáng'], ['illalla', 'in the evening', 'vào buổi tối']] },
{ id: 'w_verb', t: 'Verbs', v: 'Động từ', w: [
  ['puhua', 'to speak', 'nói'], ['asua', 'to live', 'sống'], ['ostaa', 'to buy', 'mua'], ['istua', 'to sit', 'ngồi'],
  ['katsoa', 'to watch', 'xem'], ['maksaa', 'to pay, to cost', 'trả tiền, có giá'], ['etsiä', 'to look for', 'tìm'], ['lukea', 'to read', 'đọc'],
  ['nukkua', 'to sleep', 'ngủ'], ['antaa', 'to give', 'cho'], ['pitää', 'to like', 'thích'], ['ymmärtää', 'to understand', 'hiểu'],
  ['soittaa', 'to call', 'gọi điện'], ['kertoa', 'to tell', 'kể'], ['lähteä', 'to leave', 'rời đi'], ['säästää', 'to save', 'tiết kiệm'],
  ['nauraa', 'to laugh', 'cười'], ['muuttaa', 'to move house', 'chuyển nhà']] },
{ id: 'w_loan', t: 'Easy words', v: 'Từ dễ nhớ', w: [
  ['radio', 'radio', 'radio'], ['televisio', 'television', 'tivi'], ['musiikki', 'music', 'âm nhạc'], ['historia', 'history', 'lịch sử'],
  ['paperi', 'paper', 'giấy'], ['hotelli', 'hotel', 'khách sạn'], ['teatteri', 'theatre', 'nhà hát'], ['poliisi', 'police', 'cảnh sát'],
  ['passi', 'passport', 'hộ chiếu'], ['viisumi', 'visa', 'thị thực'], ['kamera', 'camera', 'máy ảnh'], ['turisti', 'tourist', 'du khách'],
  ['salaatti', 'salad', 'salad'], ['viini', 'wine', 'rượu vang']] },
{ id: 'w_map', t: 'The world', v: 'Thế giới', w: [
  ['maailma', 'world', 'thế giới'], ['Eurooppa', 'Europe', 'châu Âu'], ['Aasia', 'Asia', 'châu Á'], ['Afrikka', 'Africa', 'châu Phi'],
  ['pohjoinen', 'north', 'bắc'], ['etelä', 'south', 'nam'], ['itä', 'east', 'đông'], ['länsi', 'west', 'tây'],
  ['naapurimaa', 'neighbouring country', 'nước láng giềng'], ['maa', 'country', 'quốc gia'], ['kaupunki', 'city', 'thành phố'], ['kotimaa', 'home country', 'quê hương']] },
{"id":"w_body","t":"Body and health","v":"Cơ thể và sức khỏe","w":[["pää","head","đầu"],["käsi","hand","tay"],["jalka","leg, foot","chân"],["silmä","eye","mắt"],["korva","ear","tai"],["suu","mouth","miệng"],["nenä","nose","mũi"],["vatsa","stomach","bụng"],["selkä","back","lưng"],["hammas","tooth","răng"],["sairas","ill","ốm"],["terve","healthy","khỏe mạnh"],["kipeä","sore","đau"],["lääke","medicine","thuốc"]]},
{"id":"w_clo","t":"Clothes","v":"Quần áo","w":[["vaatteet","clothes","quần áo"],["paita","shirt","áo"],["housut","trousers","quần"],["hame","skirt","chân váy"],["mekko","dress","váy liền"],["takki","coat","áo khoác"],["kengät","shoes","giày"],["sukat","socks","tất"],["pipo","beanie","mũ len"],["hanskat","gloves","găng tay"],["kaulahuivi","scarf","khăn quàng cổ"],["farkut","jeans","quần bò"],["sateenvarjo","umbrella","ô, dù"],["koko","size","cỡ"]]},
{"id":"w_kit","t":"Kitchen and meals","v":"Bếp và bữa ăn","w":[["aamupala","breakfast","bữa sáng"],["lounas","lunch","bữa trưa"],["päivällinen","dinner","bữa tối"],["välipala","snack","bữa phụ"],["lautanen","plate","đĩa"],["kuppi","cup","cốc"],["lasi","glass","ly"],["veitsi","knife","dao"],["haarukka","fork","nĩa"],["lusikka","spoon","thìa"],["jääkaappi","fridge","tủ lạnh"],["uuni","oven","lò nướng"],["keittää","to cook, boil","nấu, đun"],["paistaa","to fry","chiên, rán"]]},
{"id":"w_food2","t":"More food","v":"Thêm đồ ăn","w":[["juusto","cheese","phô mai"],["liha","meat","thịt"],["kinkku","ham","giăm bông"],["muna","egg","trứng"],["voi","butter","bơ"],["jogurtti","yoghurt","sữa chua"],["mehu","juice","nước ép"],["olut","beer","bia"],["sipuli","onion","hành tây"],["porkkana","carrot","cà rốt"],["kurkku","cucumber","dưa chuột"],["mansikka","strawberry","dâu tây"],["appelsiini","orange","cam"],["puuro","porridge","cháo"],["keitto","soup","súp"],["suklaa","chocolate","sô cô la"]]},
{"id":"w_job","t":"Work","v":"Công việc","w":[["työ","work, job","công việc"],["työpaikka","workplace","nơi làm việc"],["myyjä","salesperson","người bán hàng"],["kokki","cook","đầu bếp"],["siivooja","cleaner","người dọn dẹp"],["sairaanhoitaja","nurse","y tá"],["insinööri","engineer","kỹ sư"],["kuljettaja","driver","tài xế"],["johtaja","manager","quản lý"],["asiakas","customer","khách hàng"],["palkka","salary","lương"],["työvuoro","shift","ca làm"],["harjoittelu","internship","thực tập"],["hakemus","application","đơn xin"]]},
{"id":"w_free","t":"Free time","v":"Thời gian rảnh","w":[["harrastus","hobby","sở thích"],["urheilu","sport","thể thao"],["jalkapallo","football","bóng đá"],["uida","to swim","bơi"],["juosta","to run","chạy"],["laulaa","to sing","hát"],["piirtää","to draw","vẽ"],["pelata","to play a game","chơi"],["elokuva","film","phim"],["konsertti","concert","buổi hòa nhạc"],["kuntosali","gym","phòng gym"],["kävellä","to walk","đi bộ"],["tanssia","to dance","nhảy, khiêu vũ"],["valokuvata","to take photos","chụp ảnh"]]},
{"id":"w_feel","t":"Feelings","v":"Cảm xúc","w":[["iloinen","happy","vui"],["surullinen","sad","buồn"],["väsynyt","tired","mệt"],["vihainen","angry","giận"],["nälkäinen","hungry","đói"],["janoinen","thirsty","khát"],["kiireinen","busy","bận"],["ystävällinen","friendly","thân thiện"],["hauska","fun","vui nhộn"],["tylsä","boring","chán"],["rauhallinen","calm","bình tĩnh"],["ujo","shy","nhút nhát"],["mukava","nice","dễ chịu"],["hermostunut","nervous","lo lắng"]]},
{"id":"w_tech","t":"Phone and computer","v":"Điện thoại và máy tính","w":[["puhelin","phone","điện thoại"],["tietokone","computer","máy tính"],["sähköposti","email","email"],["viesti","message","tin nhắn"],["salasana","password","mật khẩu"],["netti","internet","mạng"],["sovellus","app","ứng dụng"],["laturi","charger","sạc"],["näyttö","screen","màn hình"],["tulostaa","to print","in"],["ladata","to charge, download","sạc, tải"],["lähettää","to send","gửi"],["vastata","to answer","trả lời"],["tallentaa","to save","lưu"]]},
{"id":"w_live","t":"Living at home","v":"Sinh hoạt ở nhà","w":[["vuokra","rent","tiền thuê nhà"],["vuokranantaja","landlord","chủ nhà"],["naapuri","neighbour","hàng xóm"],["ovi","door","cửa"],["ikkuna","window","cửa sổ"],["sohva","sofa","ghế sofa"],["lamppu","lamp","đèn"],["matto","rug","thảm"],["pesukone","washing machine","máy giặt"],["roskat","rubbish","rác"],["siivota","to clean","dọn dẹp"],["pestä","to wash","giặt, rửa"],["herätä","to wake up","thức dậy"],["suihku","shower","vòi sen"]]},
{"id":"w_verb2","t":"More verbs","v":"Thêm động từ","w":[["ajatella","to think","nghĩ"],["tarvita","to need","cần"],["haluta","to want","muốn"],["osata","to know how","biết làm"],["voida","to be able","có thể"],["tavata","to meet","gặp"],["avata","to open","mở"],["sulkea","to close","đóng"],["aloittaa","to start","bắt đầu"],["lopettaa","to stop","dừng, kết thúc"],["muistaa","to remember","nhớ"],["unohtaa","to forget","quên"],["tulla","to come","đến"],["mennä","to go","đi"]]},
{"id":"w_adj2","t":"More adjectives","v":"Thêm tính từ","w":[["tärkeä","important","quan trọng"],["valmis","ready","sẵn sàng"],["vapaa","free","rảnh, trống"],["varattu","taken","đã có người"],["auki","open","đang mở"],["kiinni","closed","đang đóng"],["täynnä","full","đầy"],["tyhjä","empty","trống rỗng"],["puhdas","clean","sạch"],["likainen","dirty","bẩn"],["märkä","wet","ướt"],["kuiva","dry","khô"],["oikea","right, correct","đúng"],["väärä","wrong","sai"]]},
{"id":"w_often","t":"How often","v":"Mức độ thường xuyên","w":[["aina","always","luôn luôn"],["usein","often","thường"],["joskus","sometimes","thỉnh thoảng"],["harvoin","rarely","hiếm khi"],["ei koskaan","never","không bao giờ"],["heti","right away","ngay"],["myöhemmin","later","sau"],["aikaisin","early","sớm"],["viikonloppu","weekend","cuối tuần"],["arkipäivä","weekday","ngày thường"],["tunti","hour, lesson","tiếng, tiết học"],["minuutti","minute","phút"],["vuosi","year","năm"],["kuukausi","month","tháng"]]},
{"id":"w_town2","t":"More places","v":"Thêm địa điểm","w":[["kirkko","church","nhà thờ"],["museo","museum","bảo tàng"],["satama","harbour","cảng"],["lentokenttä","airport","sân bay"],["rautatieasema","railway station","ga tàu"],["uimahalli","swimming hall","bể bơi"],["kauppakeskus","shopping centre","trung tâm mua sắm"],["terveysasema","health centre","trạm y tế"],["poliisiasema","police station","đồn cảnh sát"],["parturi","barber","tiệm cắt tóc"],["tori","market square","quảng trường chợ"],["silta","bridge","cây cầu"],["risteys","crossroads","ngã tư"],["keskusta","city centre","trung tâm thành phố"]]},
{"id":"w_ask","t":"Question words","v":"Từ để hỏi","w":[["kuka","who","ai"],["mikä","what","cái gì"],["missä","where","ở đâu"],["mistä","where from","từ đâu"],["mihin","where to","đến đâu"],["milloin","when","khi nào"],["miksi","why","tại sao"],["miten","how","thế nào"],["paljonko","how much","bao nhiêu"],["montako","how many","mấy"],["kenen","whose","của ai"],["millainen","what kind","như thế nào"],["kumpi","which of two","cái nào trong hai"],["mitä","what (partitive)","cái gì"]]},
{"id":"w_wild","t":"Nature and animals","v":"Thiên nhiên và động vật","w":[["meri","sea","biển"],["joki","river","sông"],["saari","island","đảo"],["puu","tree","cây"],["kukka","flower","hoa"],["lintu","bird","chim"],["hirvi","moose","nai sừng tấm"],["karhu","bear","gấu"],["poro","reindeer","tuần lộc"],["kissa","cat","mèo"],["koira","dog","chó"],["hevonen","horse","ngựa"],["lehmä","cow","bò"],["luonto","nature","thiên nhiên"]]}
];
