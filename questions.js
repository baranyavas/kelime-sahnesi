/*
 * KELİME SAHNESİ — dengeli zorluk seti
 *
 * Bölüm 1–3: DeepSeek
 * Bölüm 4–8: Claude
 *
 * Her bölümde 4'ten 10'a kadar her uzunluktan İKİŞER kelime var.
 * Her uzunlukta bir tanıdık/orta, bir daha zor kelime gelecek şekilde dengelendi.
 * Ana tanımlar uzun ve açıklayıcı; "hints" alanındaki iki ek ipucu oyun içinde açılabilir.
 */
window.KELIME_SAHNESI = {
  "version": "3.0.0",
  "config": {
    "mainSeconds": 240,
    "answerSeconds": 30,
    "pointsPerLetter": 100,
    "questionsPerEpisode": 14
  },
  "episodes": [
    {
      "id": 1,
      "title": "Bölüm 1",
      "creator": "DeepSeek",
      "questions": [
        {
          "category": "Günlük",
          "clue": "Bir sıkıntıdan, dertten ya da zor durumdan kurtulmak için başvurulan yolu anlatan; “çözüm” ve “deva” ile yakın anlamlı kelime.",
          "hints": [
            "Bulamayan \"…sizim\" der.",
            "\"Çözüm\" kelimesinin yakın anlamlısı gibi düşünün."
          ],
          "answer": "ÇARE"
        },
        {
          "category": "Kavram",
          "clue": "Yersiz, gereksiz ve akla uygun olmayan bir davranışı ya da sözü anlatmak için kullanılan; çoğu zaman “boşuna” anlamıyla birlikte düşünülen kelime.",
          "hints": [
            "Boşuna söylenmiş.",
            "Saçmalık."
          ],
          "answer": "ABES"
        },
        {
          "category": "Mimari",
          "clue": "Bir akarsuyun, vadinin ya da boğazın iki yakasını birbirine bağlayan yapıyı anlatan; üzerinden geçmek için kullanılan geçit.",
          "hints": [
            "İstanbul'da Boğaz'ın üzerinde üç tane var.",
            "\"…yü geçene kadar ayıya dayı de\" sözünü hatırlayın."
          ],
          "answer": "KÖPRÜ"
        },
        {
          "category": "Günlük",
          "clue": "Kişinin kendisine çok yakın, sırlarını paylaştığı samimi dostu için kullandığı, Arapça kökenli gündelik kelime.",
          "hints": [
            "Can ciğer arkadaş.",
            "Sırdaş."
          ],
          "answer": "AHBAP"
        },
        {
          "category": "Günlük",
          "clue": "İbresi hep kuzeyi gösteren, yön bulmaya yarayan aracı anlatan; denizcilerin ve izcilerin vazgeçilmezi.",
          "hints": [
            "Denizcilerin, izcilerin vazgeçilmezi.",
            "Ne yapacağını bilemeyene \"…sını şaşırmış\" deriz."
          ],
          "answer": "PUSULA"
        },
        {
          "category": "Edebiyat",
          "clue": "Eski şiirde kuşların yuvasına verilen ad; mecazen bir kişinin ya da gönlün sığındığı yeri anlatır.",
          "hints": [
            "Dalda kurulur.",
            "Şairin gönlündeki kuş yuvası."
          ],
          "answer": "AŞİYAN"
        },
        {
          "category": "Hayvanlar",
          "clue": "Koloniler hâlinde yaşayan, çalışkanlığıyla bilinen küçük böceği anlatan; Ağustos böceği masalındaki çalışkan karakter.",
          "hints": [
            "Ağustos böceği masalını hatırlayın.",
            "Kışlık erzağını yazdan toplar; Süleyman Peygamber kıssasında da konuşur."
          ],
          "answer": "KARINCA"
        },
        {
          "category": "Kavram",
          "clue": "Aynı anda ileri sürülen iki düşüncenin birbirini tutmaması; mantıkta “paradoks” olarak da adlandırılan durum.",
          "hints": [
            "Tutarsızlık.",
            "Mantıkta paradoks."
          ],
          "answer": "ÇELİŞKİ"
        },
        {
          "category": "Mimari",
          "clue": "Basamaklardan oluşan, inip çıkmaya yarayan yapıyı anlatan; alışveriş merkezlerinde yürüyeni bulunan düzenek.",
          "hints": [
            "Alışveriş merkezlerinde yürüyeni de var.",
            "Başarıyı adım adım tırmanmaya benzetiriz: kariyer …i."
          ],
          "answer": "MERDİVEN"
        },
        {
          "category": "Kavram",
          "clue": "Bir emeğin, davranışın ya da hak edişin karşılığını alma durumunu anlatan; “hak etme” anlamında kullanılan kelime.",
          "hints": [
            "Emeğinin karşılığı.",
            "Hak edenin hâli."
          ],
          "answer": "İSTİHKAK"
        },
        {
          "category": "Kültür",
          "clue": "Kitapların düzenli biçimde saklanıp okunduğu yeri anlatan; yüksek sesle konuşulmayan, İskenderiye’nin ünlü olduğu yer.",
          "hints": [
            "Burada yüksek sesle konuşulmaz.",
            "Antik çağın en ünlüsü İskenderiye'deydi."
          ],
          "answer": "KÜTÜPHANE"
        },
        {
          "category": "Kavram",
          "clue": "Bir olaydan, sözden ya da durumdan etkilenerek üzüntü duyan, içi burkulan kişiyi anlatan; “teessür duymak” fiiliyle aynı kökten gelen kelime.",
          "hints": [
            "İçi burkulmuş.",
            "Teessür duyan."
          ],
          "answer": "MÜTEESSİR"
        },
        {
          "category": "Hayvanlar",
          "clue": "Sırtında sert bir kabuk taşıyan, yavaşlığıyla bilinen sürüngenin adı; tavşanla yarışı kazanan hayvan.",
          "hints": [
            "Tavşanla yarışını kazanmıştı.",
            "Akdeniz kıyılarındaki Caretta caretta bunun bir türü."
          ],
          "answer": "KAPLUMBAĞA"
        },
        {
          "category": "Kavram",
          "clue": "İnsanın alın yazısı, kaçınılmaz sonu ve kaderi anlamında kullanılan; “mukadder” kökünden gelen kelime.",
          "hints": [
            "Kader.",
            "Değiştirilemez sanılan."
          ],
          "answer": "MUKADDERAT"
        }
      ]
    },
    {
      "id": 2,
      "title": "Bölüm 2",
      "creator": "DeepSeek",
      "questions": [
        {
          "category": "Günlük",
          "clue": "Ucunda iğne bulunan, balık tutmaya yarayan ip ya da kamışı anlatan; Galata Köprüsü’nde sıra sıra görülen av aracı.",
          "hints": [
            "Galata Köprüsü'nde sıra sıra görürsünüz.",
            "Birini tuzağa düşürmeye çalışana \"… atıyor\" deriz."
          ],
          "answer": "OLTA"
        },
        {
          "category": "Kavram",
          "clue": "İki taraf arasında karşılıklı olarak verilen sözü, yerine getirilmesi gereken bağlayıcı vaadi anlatan eski kökenli kelime.",
          "hints": [
            "Ahde vefa.",
            "Sözünde durmak için verilen."
          ],
          "answer": "AHİT"
        },
        {
          "category": "Kavram",
          "clue": "Acıya, sıkıntıya ve beklemeye yakınmadan katlanma gücünü anlatan; “sonu selamettir” diye övülen erdem.",
          "hints": [
            "Sonu selamettir, derler.",
            "Artık dayanamayan \"… taşı çatladı\" der."
          ],
          "answer": "SABIR"
        },
        {
          "category": "Kavram",
          "clue": "Bir şeyi elde etmek ya da bir davranışın sonucuna katlanmak için ödenen karşılık; çoğu zaman para değil, bir fedakârlık olarak düşünülür.",
          "hints": [
            "Ödenen fiyat.",
            "Bir fedakârlığın karşılığı."
          ],
          "answer": "BEDEL"
        },
        {
          "category": "Ev",
          "clue": "Binanın dış duvarından taşan, çevresi korkuluklu açık bölümü anlatan; yazın çay içilen, çamaşır asılan yer.",
          "hints": [
            "Yazın orada çay içilir, çamaşır asılır.",
            "Romeo ile Juliet'in en ünlü sahnesi burada geçer."
          ],
          "answer": "BALKON"
        },
        {
          "category": "Kavram",
          "clue": "Mahkeme sonucunda sanığın suçsuz bulunup aklanmasını anlatan; hukuk dilinde kullanılan Arapça kökenli kelime.",
          "hints": [
            "Mahkemenin aklanma kararı.",
            "Suçsuzluk hükmü."
          ],
          "answer": "BERAAT"
        },
        {
          "category": "Günlük",
          "clue": "Yağmurdan ya da güneşten korunmak için açılıp kapanan aracı anlatan; plajda altına sığındığımız eşya.",
          "hints": [
            "Kapalı yerde açmak uğursuzluk sayılır.",
            "Plajda altına sığınırız, yağmurda elimizde taşırız."
          ],
          "answer": "ŞEMSİYE"
        },
        {
          "category": "Kavram",
          "clue": "Bir işin inceliklerini kavrayıp güçlüklerini aşma yeteneğini anlatan; “anlayış” ve “kavrayış”la eş anlamlı eski kelime.",
          "hints": [
            "İnce sezgi.",
            "Bir işi kavrayıp yürütme gücü."
          ],
          "answer": "DİRAYET"
        },
        {
          "category": "Hayvanlar",
          "clue": "Barışın simgesi sayılan, eskiden mektup da taşıyan kuşu anlatan; Taksim ve Eminönü’nde yem atılan hayvan.",
          "hints": [
            "Taksim'de, Eminönü'nde yem atılır.",
            "Postacısı da var, takla atanı da."
          ],
          "answer": "GÜVERCİN"
        },
        {
          "category": "Kavram",
          "clue": "Bir kişinin zayıflığını, emeğini ya da iyi niyetini kendi çıkarı için kullanma; “sömürme” anlamına gelen kelime.",
          "hints": [
            "Sömürme.",
            "Emek sömürüsü."
          ],
          "answer": "İSTİSMAR"
        },
        {
          "category": "Mutfak",
          "clue": "Altta su kaynatılan, üstüne demlik oturtulan iki katlı kabı anlatan; Türk kahvaltısının görünmeyen kahramanı.",
          "hints": [
            "Türk kahvaltısının görünmeyen kahramanı.",
            "Demlik bunun tepesinde durur; içinde çay değil su vardır."
          ],
          "answer": "ÇAYDANLIK"
        },
        {
          "category": "Kavram",
          "clue": "İki şey arasındaki ilgi, bağ ya da bir şeyin olmasına yol açan vesile; “dolayısıyla” diye çevrilebilecek kelime.",
          "hints": [
            "Dolaylı ilgi.",
            "Bir şeyin sebebiyle."
          ],
          "answer": "MÜNASEBET"
        },
        {
          "category": "Ulaşım",
          "clue": "Üstündeki büyük pervaneler sayesinde dikine kalkıp inebilen hava aracını anlatan; pisti olmayan, havada asılı kalabilen araç.",
          "hints": [
            "Piste ihtiyacı yok, havada asılı da kalabilir.",
            "Hava ambulansı genellikle budur."
          ],
          "answer": "HELİKOPTER"
        },
        {
          "category": "Kavram",
          "clue": "Kendini büyük gören, kibirlenen, burnu büyük davranan kişiyi anlatan; “kibirli” kelimesinin Arapça kökenli karşılığı.",
          "hints": [
            "Burnu Kafdağı’nda.",
            "Tevazuun zıddı."
          ],
          "answer": "MÜTEKEBBİR"
        }
      ]
    },
    {
      "id": 3,
      "title": "Bölüm 3",
      "creator": "DeepSeek",
      "questions": [
        {
          "category": "Günlük",
          "clue": "Güldürmek, eğlendirmek için yapılan söz ya da davranışı anlatan; 1 Nisan’da bolca yapılan muziplik.",
          "hints": [
            "1 Nisan'da bolca yapılır.",
            "Ciddiyetin karşıtı; \"… bir yana\" deriz."
          ],
          "answer": "ŞAKA"
        },
        {
          "category": "Edebiyat",
          "clue": "Divan edebiyatında sevgiliden gelen bir lütuf gibi sunulan, kadehle içilen içkinin eski adı.",
          "hints": [
            "Kadehte sunulur.",
            "Divan şiirinde sunulan içki."
          ],
          "answer": "BADE"
        },
        {
          "category": "Gezi",
          "clue": "Kazık ve iplerle gerilen, bezden yapılmış taşınabilir barınağı anlatan; kamp yapanların geceyi geçirdiği yer.",
          "hints": [
            "Kamp yapanların evi.",
            "Sirkler de genellikle bunun altında kurulur."
          ],
          "answer": "ÇADIR"
        },
        {
          "category": "Günlük",
          "clue": "İnsanın dış görünüşünü, yüzünü ve yüz ifadesini anlatan; “sima” ile eş anlamlı, Arapça kökenli sözcük.",
          "hints": [
            "Aynada görünür.",
            "İnsanın dış yüzü."
          ],
          "answer": "ÇEHRE"
        },
        {
          "category": "Hayvanlar",
          "clue": "Gagası kıvrık, pençeleri güçlü, yükseklerde uçan büyük yırtıcı kuşu anlatan; kuşların kralı sayılan hayvan.",
          "hints": [
            "Kuşların kralı sayılır.",
            "Siyah-beyazlı bir futbol kulübünün sembolü."
          ],
          "answer": "KARTAL"
        },
        {
          "category": "Edebiyat",
          "clue": "Aklını yitirmiş, davranışları ölçüyü aşmış kişiyi anlatan; divan edebiyatında âşığın hâlini tanımlamak için de kullanılan kelime.",
          "hints": [
            "Leyla ile Mecnun’un hâli.",
            "Deli."
          ],
          "answer": "DİVANE"
        },
        {
          "category": "Günlük",
          "clue": "Numaralı biletlere çekilişle ikramiye dağıtan talih oyununu anlatan; yılbaşında büyük ikramiyesi konuşulan oyun.",
          "hints": [
            "Yılbaşında büyük ikramiyesi konuşulur.",
            "Beklenmedik bir şansa \"… vurdu\" deriz."
          ],
          "answer": "PİYANGO"
        },
        {
          "category": "Kavram",
          "clue": "Bir işi yapabilecek bilgi, beceri ve yetkinliğe sahip olmayı anlatan; sürücü belgesi için de kullanılan kelime.",
          "hints": [
            "Sürücü belgesi.",
            "Bir işi yapabilme yeterliliği."
          ],
          "answer": "EHLİYET"
        },
        {
          "category": "Doğa",
          "clue": "Bulutla yer arasında oluşan, gök gürültüsüyle gelen elektrik boşalmasını anlatan; paratonerin koruduğu doğa olayı.",
          "hints": [
            "Paratoner binaları bundan korur.",
            "Osmanlı padişahı I. Bayezid'in lakabı."
          ],
          "answer": "YILDIRIM"
        },
        {
          "category": "Günlük",
          "clue": "Bir işe, bir söze ya da bir duruma dışarıdan karışmayı; gerektiğinde zor kullanarak araya girmeyi anlatan kelime.",
          "hints": [
            "İşe karışma.",
            "Doktorun ameliyatı."
          ],
          "answer": "MÜDAHALE"
        },
        {
          "category": "Mutfak",
          "clue": "Portakala benzeyen, kabuğu kolay soyulan küçük turunçgili anlatan; kışın Ege ve Akdeniz’de yetişen meyve.",
          "hints": [
            "Kabuğunu sobanın üstüne koyarlar, ev mis kokar.",
            "Kış meyvesi; Ege'de, Akdeniz'de yetişir."
          ],
          "answer": "MANDALİNA"
        },
        {
          "category": "Bilim",
          "clue": "Bir güce, darbeye veya kopmaya karşı koyma; dayanma gücü ve direnç anlamında fizikte de kullanılan kelime.",
          "hints": [
            "Fizikte direnç.",
            "Maddenin kopmaya karşı koyması."
          ],
          "answer": "MUKAVEMET"
        },
        {
          "category": "Mutfak",
          "clue": "Zeytin meyvesinden sıkılarak elde edilen yağı anlatan; sızması en makbul olan, salatalara tat veren ürün.",
          "hints": [
            "Sızması en makbulüdür.",
            "Haklı çıkan için \"… gibi üste çıktı\" deriz."
          ],
          "answer": "ZEYTİNYAĞI"
        },
        {
          "category": "Günlük",
          "clue": "Yeni bir iş, girişim ya da atılım başlatan; risk alarak bir işi yürütmeye çalışan kişiyi anlatan kelime.",
          "hints": [
            "İş kuran.",
            "Cesur girişim."
          ],
          "answer": "MÜTEŞEBBİS"
        }
      ]
    },
    {
      "id": 4,
      "title": "Bölüm 4",
      "creator": "Claude",
      "questions": [
        {
          "category": "Kavram",
          "clue": "Düşünme, akıl yürütme, kavrama ve sonuç çıkarma yeteneğini anlatan; IQ testlerinin ölçmeye çalıştığı zihinsel kapasite.",
          "hints": [
            "IQ testleri bunu ölçmeye çalışır.",
            "Bu yarışma da biraz bunu sınıyor, değil mi?"
          ],
          "answer": "ZEKA"
        },
        {
          "category": "Edebiyat",
          "clue": "Divan şiirinde dostlarla bir araya gelinen, sazın, sözün ve kadehin eksik olmadığı eğlence meclisinin adı.",
          "hints": [
            "Sazlı sözlü gece.",
            "Divan şiirinde ezel meclisi."
          ],
          "answer": "BEZM"
        },
        {
          "category": "Müzik",
          "clue": "Çene altına yerleştirilip yayla çalınan dört telli çalgıyı anlatan; senfoni orkestralarının en kalabalık grubunu oluşturan enstrüman.",
          "hints": [
            "Senfoni orkestrasının en kalabalık grubu.",
            "Paganini bu çalgının efsanesidir."
          ],
          "answer": "KEMAN"
        },
        {
          "category": "Kavram",
          "clue": "Bir şeyin iç tarafını, insanın iç dünyasını ve gönlünü anlatan; günlük dilde “derin” ile karıştırılan eski kelime.",
          "hints": [
            "İçte olan.",
            "Derinliğine inmek."
          ],
          "answer": "DERUN"
        },
        {
          "category": "Günlük",
          "clue": "Görme bozukluğunu düzeltmek ya da gözü korumak için takılan camlı aracı anlatan; miyopların onsuz zorlandığı eşya.",
          "hints": [
            "Miyoplar bunsuz zorlanır.",
            "Güneşlisi de var, kayak için olanı da."
          ],
          "answer": "GÖZLÜK"
        },
        {
          "category": "Kavram",
          "clue": "Düğüm düğüm olmuş, çözülmesi zorlaşmış, birbirine geçmiş şeyleri anlatan; mecazen karmaşık işleri niteler.",
          "hints": [
            "Çözülmesi zor.",
            "Düğüm gibi."
          ],
          "answer": "GİRİFT"
        },
        {
          "category": "Kültür",
          "clue": "Bir şeyin adını söylemeden özelliklerini anlatıp karşıdakine buldurmaya çalışmayı anlatan; “bil bakalım ne?” diye başlayan söz oyunu.",
          "hints": [
            "\"Bil bakalım ne?\" diye başlar.",
            "Çocukluğumuzun söz oyunu; cevabı sorunun içinde saklıdır."
          ],
          "answer": "BİLMECE"
        },
        {
          "category": "Kavram",
          "clue": "Kendi hakkından, bir alacağından ya da bir beklentisinden gönüllü olarak vazgeçmeyi anlatan; “fedakârlık”la yakın anlamlı kelime.",
          "hints": [
            "Fedakârlık.",
            "Vazgeçme; el çekme."
          ],
          "answer": "FERAGAT"
        },
        {
          "category": "Gezi",
          "clue": "Yurt dışına çıkarken kimlik yerine geçen resmî belgeyi anlatan; vizenin sayfalarına basıldığı belge.",
          "hints": [
            "Vize bunun sayfalarına basılır.",
            "Bordosu, yeşili, grisi var."
          ],
          "answer": "PASAPORT"
        },
        {
          "category": "Günlük",
          "clue": "Bir kuruma başvurmak, bir isteği resmî yolla iletmek amacıyla yapılan girişimi anlatan kelime.",
          "hints": [
            "Resmî dilekçe.",
            "Bir yere başvurmak."
          ],
          "answer": "MÜRACAAT"
        },
        {
          "category": "Doğa",
          "clue": "Çiçeğini güneşe doğru çeviren, çekirdeği çerez olarak yenen bitkiyi anlatan; Van Gogh’un tablolarına konu olan ayçiçeği.",
          "hints": [
            "Van Gogh'un ünlü tablolarına konu oldu.",
            "Bir başka adı da ayçiçeğidir."
          ],
          "answer": "GÜNEBAKAN"
        },
        {
          "category": "Kültür",
          "clue": "İnsanların şehirlerde birlikte yaşamasıyla oluşan kültür, bilim, sanat ve düzen birikimini anlatan; “uygarlık” karşılığı kelime.",
          "hints": [
            "İnsanlığın ilerleme düzeyi.",
            "Şehir hayatının getirdiği düzen."
          ],
          "answer": "MEDENİYET"
        },
        {
          "category": "Sanat",
          "clue": "Deklanşöre basmayı meslek edinmiş kişiyi anlatan; düğünlerde ve mezuniyetlerde “gülümseyin!” diyen kişi.",
          "hints": [
            "Vesikalık için ona gideriz.",
            "\"Gülümseyin!\" diyen meslek sahibi."
          ],
          "answer": "FOTOĞRAFÇI"
        },
        {
          "category": "Kavram",
          "clue": "Yapılan bir iyilik karşısında minnet duyan, teşekkür eden; “şükran” kökünden gelen kelime.",
          "hints": [
            "Gönül borçlusu.",
            "Şükran duyan."
          ],
          "answer": "MÜTEŞEKKİR"
        }
      ]
    },
    {
      "id": 5,
      "title": "Bölüm 5",
      "creator": "Claude",
      "questions": [
        {
          "category": "Günlük",
          "clue": "Düşmanı ya da avı ansızın yakalamak için gizlenilen yeri anlatan; “... kurmak” deyimiyle de kullanılan kelime.",
          "hints": [
            "Avcı da asker de kurar.",
            "\"… kurmak\" deyimiyle kullanılır."
          ],
          "answer": "PUSU"
        },
        {
          "category": "Edebiyat",
          "clue": "Divan edebiyatında sevgilinin yüzünde en çok övülen, güzelliğin kaynağı sayılan organın; günlük dildeki gözün eski adı.",
          "hints": [
            "Gören organ.",
            "Divan şiirinde sevgilinin gözü."
          ],
          "answer": "DİDE"
        },
        {
          "category": "Edebiyat",
          "clue": "Olayları ve kişileri geniş bir kurgu içinde anlatan uzun edebî eseri anlatan; hikâyenin daha kapsamlı biçimi.",
          "hints": [
            "Suç ve Ceza da Sefiller de bu türde.",
            "Hikâyenin uzun hâli gibi düşünün; yazanına \"…cı\" denir."
          ],
          "answer": "ROMAN"
        },
        {
          "category": "Edebiyat",
          "clue": "Söz, bakış ya da tılsımlı bir nesneyle etki altına almayı anlatan; “büyü” ve “sihir” kelimelerinin eski karşılığı.",
          "hints": [
            "Büyülü söz.",
            "Sihirli hâl."
          ],
          "answer": "EFSUN"
        },
        {
          "category": "Günlük",
          "clue": "Günleri, haftaları ve ayları sırasıyla gösteren cetvel ya da kitapçığı anlatan; duvara asılanın yaprakları her gün koparılır.",
          "hints": [
            "Duvara asılanın yaprakları her gün koparılır.",
            "Miladisi de var, hicrisi de."
          ],
          "answer": "TAKVİM"
        },
        {
          "category": "Kavram",
          "clue": "Bir kişiye, yere ya da geçmiş günlere duyulan güçlü özlemi anlatan; ayrılık acısıyla birlikte kullanılan kelime.",
          "hints": [
            "Gurbet acısı.",
            "Birine duyulan özlem."
          ],
          "answer": "HASRET"
        },
        {
          "category": "Ev",
          "clue": "Giyilip kirlendikten sonra yıkanan giysilerin genel adını anlatan; makinesi, ipi ve mandalı olan ev işi.",
          "hints": [
            "Makinesi de var, ipi de, mandalı da.",
            "Gizli kalması gereken şeyler ortaya çıkınca \"kirli …lar döküldü\" deriz."
          ],
          "answer": "ÇAMAŞIR"
        },
        {
          "category": "Kavram",
          "clue": "Olayların iç yüzünü çabuk kavrama, doğru sezme ve isabetli yargıda bulunma yeteneğini anlatan; “anlayış” ve “zekâ” ile ilişkili kelime.",
          "hints": [
            "Zeki olma.",
            "İnce kavrayış."
          ],
          "answer": "FERASET"
        },
        {
          "category": "Müzik",
          "clue": "Bir şefin yönetiminde birlikte çalan müzisyenler topluluğunu anlatan; senfonisi ve oda müziği yapan küçüğü olan topluluk.",
          "hints": [
            "Şefin elinde baton vardır.",
            "Senfonisi de var, oda müziği yapan küçüğü de."
          ],
          "answer": "ORKESTRA"
        },
        {
          "category": "Kavram",
          "clue": "Kuralın dışında kalan, benzerleri arasından seçilen, olağanüstü nitelik taşıyan; “istisna” anlamına gelen kelime.",
          "hints": [
            "Herkes gibi olmayan.",
            "Kuralın dışında."
          ],
          "answer": "MÜSTESNA"
        },
        {
          "category": "Eğitim",
          "clue": "Ucu körelen yazı aracını yeniden sivrilten küçük aracı anlatan; okul çantalarının vazgeçilmez parçası.",
          "hints": [
            "Okul çantalarının küçük ama vazgeçilmez parçası.",
            "İçine sokup çevirirsiniz, talaşı içinde kalır."
          ],
          "answer": "KALEMTRAŞ"
        },
        {
          "category": "Kavram",
          "clue": "Düşüncelerde ve davranışlarda yapmacıklığa yer vermeyen, içten ve doğal olma hâlini anlatan kelime.",
          "hints": [
            "Yapmacıksız dostluk.",
            "Senli benli olmak."
          ],
          "answer": "SAMİMİYET"
        },
        {
          "category": "Tarih",
          "clue": "Egemenliğin halka ait olduğu, yöneticilerin seçimle belirlendiği yönetim biçimini anlatan; 29 Ekim 1923’te ilan edilen rejim.",
          "hints": [
            "29 Ekim 1923'te ilan edildi.",
            "Atatürk Gençliğe Hitabe'de bunu gençliğe emanet eder."
          ],
          "answer": "CUMHURİYET"
        },
        {
          "category": "Kavram",
          "clue": "Olayları ve varlığı derinlemesine düşünen, fikir üreten kişiyi anlatan; “düşünür” karşılığı kelime.",
          "hints": [
            "Fikir adamı.",
            "Filozof."
          ],
          "answer": "MÜTEFEKKİR"
        }
      ]
    },
    {
      "id": 6,
      "title": "Bölüm 6",
      "creator": "Claude",
      "questions": [
        {
          "category": "Kavram",
          "clue": "Bir şeyi elde etmeye yönelik güçlü isteği anlatan; “dilek” ile “tutku” arasında duran, kadın adı olarak da kullanılan kelime.",
          "hints": [
            "Dilek ile tutku arasında bir kelime.",
            "Kadın adı olarak da çok kullanılır."
          ],
          "answer": "ARZU"
        },
        {
          "category": "Kavram",
          "clue": "Yaşanmış olayların, geride kalan günlerin; gelecek zamanın karşıtı olan zaman diliminin eski dildeki adı.",
          "hints": [
            "Anıların zamanı.",
            "Ati’nin zıddı."
          ],
          "answer": "MAZİ"
        },
        {
          "category": "Kavram",
          "clue": "Bilinmeyen bir şeyi öğrenme ve anlama isteğini anlatan; “kediyi öldürür” diye şakası yapılan duygu.",
          "hints": [
            "Kediyi öldürdüğü söylenir.",
            "Endişelenen birini \"… etme\" diye teselli ederiz."
          ],
          "answer": "MERAK"
        },
        {
          "category": "Kavram",
          "clue": "Bir topluluğun ya da kişinin düşüncelerini, fikirlerini ve zihinsel hâlini anlatan; “halkın ...ı” diye kullanılan çoğul kelime.",
          "hints": [
            "Halkın fikirleri.",
            "Fikirler."
          ],
          "answer": "EFKÂR"
        },
        {
          "category": "Tarih",
          "clue": "Ceza olarak bir kimseyi zorla başka bir yere göndermeyi anlatan; bitkilerde yeni çıkan filize de verilen ad.",
          "hints": [
            "Namık Kemal Magosa'ya bu şekilde gönderilmişti.",
            "Bitkilerde yeni çıkan filize de bu ad verilir."
          ],
          "answer": "SÜRGÜN"
        },
        {
          "category": "Kavram",
          "clue": "Bilgece düşünme, olayların iç yüzünü kavrama ve doğru sonuca varma yeteneğini anlatan; “sorgulanamaz ...” diye de söylenir.",
          "hints": [
            "Bilge olma.",
            "Sorgulanamaz bilgelik."
          ],
          "answer": "HİKMET"
        },
        {
          "category": "Mutfak",
          "clue": "Dikenli bir kabuk içinde yetişen, kışın közde pişirilerek yenen meyveyi anlatan; Bursa’nın şekerlisi meşhur olan yemiş.",
          "hints": [
            "Bursa'nın şekerlisi meşhurdur.",
            "Kış akşamları sokakta \"kebap\" diye satılır."
          ],
          "answer": "KESTANE"
        },
        {
          "category": "Kavram",
          "clue": "Duyularla görülenin ötesinde, bir şeyin gerçekten olduğu gibi olması; “gerçek” ve “doğru” karşılığı kullanılan kelime.",
          "hints": [
            "Yalanın zıddı.",
            "Gerçeğin ta kendisi."
          ],
          "answer": "HAKİKAT"
        },
        {
          "category": "Doğa",
          "clue": "Duvarlara, ağaçlara tutunup sarılarak tırmanan bitkiyi anlatan; birbirinden ayrılmayan sevgililer için benzetilen bitki.",
          "hints": [
            "Eski binaların duvarlarını yemyeşil kaplar.",
            "Birbirinden ayrılmayan sevgililere \"… gibi sarılmışlar\" deriz."
          ],
          "answer": "SARMAŞIK"
        },
        {
          "category": "Kavram",
          "clue": "Kendi değerini olduğundan büyük göstermeyen, alçakgönüllü davranan; tevazu sahibi kişiyi anlatan kelime.",
          "hints": [
            "Burnu yere yakın.",
            "Tevazu sahibi."
          ],
          "answer": "MÜTEVAZI"
        },
        {
          "category": "Bilim",
          "clue": "Çıplak gözle görülemeyen küçük cisimleri büyüterek gösteren aleti anlatan; biyoloji laboratuvarında lam ve lamelle kullanılan cihaz.",
          "hints": [
            "Biyoloji laboratuvarında lam ve lamelle kullanılır.",
            "Mikroplar ilk kez bununla görüldü."
          ],
          "answer": "MİKROSKOP"
        },
        {
          "category": "Kavram",
          "clue": "Kendisine yapılan bir iyilikten dolayı gönül borcu duyan; “teşekkür borçlu” anlamına gelen kelime.",
          "hints": [
            "Gönül borcu.",
            "Şükran duyan."
          ],
          "answer": "MİNNETTAR"
        },
        {
          "category": "Teknoloji",
          "clue": "Ses ve görüntü yayınlarını alıp ekranda gösteren aleti anlatan; kumandası hep kaybolan, oturma odasının köşesindeki cihaz.",
          "hints": [
            "Kumandası hep kaybolur.",
            "Şu an bu yarışmayı izlediğiniz alet."
          ],
          "answer": "TELEVİZYON"
        },
        {
          "category": "Kavram",
          "clue": "Alışılmışın, sıradan olanın çok üstünde bulunan; doğa yasalarıyla açıklanamayan durumlar için de kullanılan kelime.",
          "hints": [
            "Sıra dışı.",
            "Doğaüstü değil."
          ],
          "answer": "OLAĞANÜSTÜ"
        }
      ]
    },
    {
      "id": 7,
      "title": "Bölüm 7",
      "creator": "Claude",
      "questions": [
        {
          "category": "Doğa",
          "clue": "Tohumdan yetiştirilip başka bir yere dikilmek üzere sökülen, körpe ve küçük bitkiyi anlatan sözcük.",
          "hints": [
            "Domates, biber bahçeye böyle dikilir.",
            "Fidanın küçük kardeşi gibi düşünün."
          ],
          "answer": "FİDE"
        },
        {
          "category": "Müzik",
          "clue": "Klasik Türk müziğinde bir makamın adı olmasının yanında, genel olarak ses, nağme ve ahenk anlamlarında da kullanılan eski kelime.",
          "hints": [
            "Bir makam adı.",
            "Ney’in sesi."
          ],
          "answer": "NEVA"
        },
        {
          "category": "Kültür",
          "clue": "Evlenecek kızın yeni evi için hazırladığı eşyayı anlatan; sandığa konulan, düğünden önce serilen hazırlık.",
          "hints": [
            "Sandığa konur, bohçalara sarılır.",
            "Düğünden önce \"… sermek\" âdettir."
          ],
          "answer": "ÇEYİZ"
        },
        {
          "category": "Kavram",
          "clue": "Bir şeyin doğruluğundan emin olamama, kuşkuya düşme hâlini anlatan; bugün daha çok “kuşku” karşılığıyla bilinen eski sözcük.",
          "hints": [
            "Kuşku.",
            "İçe düşen kuşku."
          ],
          "answer": "GÜMAN"
        },
        {
          "category": "Doğa",
          "clue": "Dağ içinde ya da yer altında oluşmuş doğal kovuğu anlatan; içinde sarkıt ve dikit oluşan yer.",
          "hints": [
            "İçinde sarkıt ve dikit oluşur.",
            "İlk insanlar duvarlarına resim çizmiştir; Platon'un da bir alegorisi var."
          ],
          "answer": "MAĞARA"
        },
        {
          "category": "Kavram",
          "clue": "Değerli metallerin ayarını anlamak için üzerine sürtüldüğü taş; mecazen bir şeyin değerini sınayan ölçüt.",
          "hints": [
            "Altın ayarı.",
            "Doğruluk ölçüsü."
          ],
          "answer": "MİHENK"
        },
        {
          "category": "Teknoloji",
          "clue": "Dönerek gemiyi ya da uçağı ileri iten kanatlı parçayı anlatan; helikopterin tepesinde görülen düzenek.",
          "hints": [
            "Helikopterin tepesinde de bunu görürsünüz.",
            "Birinin etrafında dört dönene \"… gibi dönüyor\" deriz."
          ],
          "answer": "PERVANE"
        },
        {
          "category": "Kavram",
          "clue": "Bir kişiyi ya da şeyi başkalarından ayıran üstün nitelik, fazilet ve ayrıcalık; “üstünlük” anlamında kullanılan kelime.",
          "hints": [
            "Fazilet.",
            "Başkalarından iyi olma."
          ],
          "answer": "MEZİYET"
        },
        {
          "category": "Bilim",
          "clue": "Uzaktaki gök cisimlerini büyüterek gösteren optik aleti anlatan; gözlemevlerinin kubbesinde duran cihaz.",
          "hints": [
            "Gözlemevlerinin kubbesinde durur.",
            "Hubble uzayda dolaşan en ünlülerinden biri."
          ],
          "answer": "TELESKOP"
        },
        {
          "category": "Kavram",
          "clue": "Görkemi, büyüklüğü ve ihtişamıyla hayranlık uyandıran; “göz alıcı” ve “büyüleyici” anlamlarında kullanılan kelime.",
          "hints": [
            "İhtişamlı.",
            "Göz alıcı."
          ],
          "answer": "MUHTEŞEM"
        },
        {
          "category": "Sanat",
          "clue": "Renk kullanılmadan, yalnızca grafitle çizilen resmi anlatan; resim derslerinin ilk tekniği.",
          "hints": [
            "Gölgelendirme bu tekniğin can damarıdır.",
            "Resim derslerinin ilk tekniği; adının yarısı \"kara\"."
          ],
          "answer": "KARAKALEM"
        },
        {
          "category": "Tarih",
          "clue": "Egemenliğin halka ait olduğu, yöneticilerin seçimle belirlendiği yönetim biçimini anlatan; “halk yönetimi” karşılığı kelime.",
          "hints": [
            "Seçim.",
            "Çoğunluk yönetimi."
          ],
          "answer": "DEMOKRASİ"
        },
        {
          "category": "Tarih",
          "clue": "Atatürk’ün son günlerini geçirdiği, Beşiktaş’taki sarayı anlatan; saatleri 9’u 5 geçen yapı.",
          "hints": [
            "Saatleri 9'u 5 geçeyi gösterir.",
            "Adı, deniz doldurularak yapılan bir bahçeden gelir."
          ],
          "answer": "DOLMABAHÇE"
        },
        {
          "category": "Kavram",
          "clue": "Kişinin üzerine düşen görevi yerine getirmesi ve yaptıklarının sonucunu üstlenmesi durumunu anlatan kelime.",
          "hints": [
            "Sonuçları üstlenme.",
            "Mesuliyet."
          ],
          "answer": "SORUMLULUK"
        }
      ]
    },
    {
      "id": 8,
      "title": "Bölüm 8",
      "creator": "Claude",
      "questions": [
        {
          "category": "Hayvanlar",
          "clue": "Atın ve erkek aslanın boynunda bulunan uzun, gür kılları anlatan; yarış atlarında örülen süs.",
          "hints": [
            "Erkek aslanı dişisinden ayıran özellik.",
            "Rüzgârda dalgalanır; yarış atlarında örülür de."
          ],
          "answer": "YELE"
        },
        {
          "category": "Edebiyat",
          "clue": "Divan şiirinde dünya nimetlerine ve kurallara aldırmayan, meyhaneyi mesken tutan; zahidin karşıtı olarak çizilen tip.",
          "hints": [
            "Zahide karşıt.",
            "Meyhane müdavimi."
          ],
          "answer": "RİND"
        },
        {
          "category": "Mutfak",
          "clue": "Kurusu da yenen, içi minik çekirdeklerle dolu tatlı meyveyi anlatan; Aydın’ın kurusuyla ünlü meyve.",
          "hints": [
            "Aydın'ın kurusu meşhurdur.",
            "Değersiz şey için \"… çekirdeğini doldurmaz\" deriz."
          ],
          "answer": "İNCİR"
        },
        {
          "category": "Kavram",
          "clue": "Bilgiyi sadece ezberlemekle kalmayıp onu anlayış ve görgüyle birleştiren; olgunluk ve bilgelik anlamı taşıyan kelime.",
          "hints": [
            "Marifet.",
            "İnce bilgi."
          ],
          "answer": "İRFAN"
        },
        {
          "category": "Kavram",
          "clue": "İnsanın kendi davranışlarını iyi ya da kötü diye yargılayan iç sesi anlatan; “kanaati” ile hukukta da kullanılan kelime.",
          "hints": [
            "Kötülük yapanı bunun azabı rahatsız eder.",
            "Hâkimler \"… kanaati\" ile karar verir."
          ],
          "answer": "VİCDAN"
        },
        {
          "category": "Kavram",
          "clue": "Çözülmesi, aşılması zor olan bir işi, sıkıntılı durumu anlatan; günlük dilde “zorluk” karşılığı kullanılan kelime.",
          "hints": [
            "Zor beğenen.",
            "Çözülmesi zor."
          ],
          "answer": "MÜŞKÜL"
        },
        {
          "category": "Günlük",
          "clue": "Kilidi açıp kapamaya yarayan dişli küçük aracı anlatan; bir sorunun çözümünü açan söze de “... kelime” denir.",
          "hints": [
            "Çilingir bunu kopyalar.",
            "Bir sorunun çözümünü açan söze \"… kelime\" deriz."
          ],
          "answer": "ANAHTAR"
        },
        {
          "category": "Kavram",
          "clue": "Bir olay karşısında duyulan üzüntüyü, acıma ve esef duygusunu anlatan; “üzülmek” fiiliyle aynı kökten gelen kelime.",
          "hints": [
            "Acıma duymak.",
            "İçin sızlaması."
          ],
          "answer": "TEESSÜR"
        },
        {
          "category": "Mutfak",
          "clue": "Kakao, şeker ve kakao yağından yapılan tatlı yiyeceği anlatan; sütlüsü ve bitteri olan atıştırmalık.",
          "hints": [
            "Sütlüsü de var, bitteri de.",
            "Bayramda kolonyayla birlikte ikram edilir."
          ],
          "answer": "ÇİKOLATA"
        },
        {
          "category": "Günlük",
          "clue": "Bir iyiliğe ya da yardıma karşı duyulan minneti sözle dile getirme; “sağ ol” demenin resmî karşılığı.",
          "hints": [
            "Sağ ol demek.",
            "Şükran ifadesi."
          ],
          "answer": "TEŞEKKÜR"
        },
        {
          "category": "Bilim",
          "clue": "Eski uygarlıkların kalıntılarını kazı yoluyla ortaya çıkarıp inceleyen bilimi anlatan; Göbeklitepe’nin gözdesi olduğu alan.",
          "hints": [
            "Göbeklitepe son yılların gözdesi.",
            "Toprağı fırçayla temizleyen kazı ekiplerini düşünün."
          ],
          "answer": "ARKEOLOJİ"
        },
        {
          "category": "Kavram",
          "clue": "İnsanın çevresinden kopmuş, kimsesiz ve tek başına kalmış olma durumunu anlatan; “issızlık”la yakın anlamlı kelime.",
          "hints": [
            "Tek başına olma.",
            "Issızlık."
          ],
          "answer": "YALNIZLIK"
        },
        {
          "category": "Bilim",
          "clue": "Sıcaklığı ölçmeye yarayan aleti anlatan; ateşimiz çıkınca koltuk altına konan, eski modellerinde cıva bulunan cihaz.",
          "hints": [
            "Ateşimiz çıkınca koltuk altına konur.",
            "Eskilerinin içinde cıva vardı."
          ],
          "answer": "TERMOMETRE"
        },
        {
          "category": "Kültür",
          "clue": "Pul, kart, sanat eseri ya da benzeri nesnelerin belirli bir tema etrafında bir araya getirilmesiyle oluşan birikim.",
          "hints": [
            "Pul, kart, para.",
            "Biriktirme merakı."
          ],
          "answer": "KOLEKSİYON"
        }
      ]
    }
  ]
};
