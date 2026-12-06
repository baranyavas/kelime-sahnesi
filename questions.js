/*
 * KELİME SAHNESİ — 15 bölüm
 *
 * 1–3 DeepSeek, 4–8 Claude, 9–15 DeepSeek (orta seviye).
 * Her bölümde 4'ten 10'a kadar ikişer kelime.
 * Bölüm 9–15 zorluk dağılımı: 3 kolay, 4 orta altı, 4 orta üstü, 3 zor.
 * Ana sorular açıklayıcı; her soruda iki kademeli sunucu ipucu var.
 */
window.KELIME_SAHNESI = {
  "version": "4.0.0",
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
    },
    {
      "id": 9,
      "title": "Bölüm 9",
      "creator": "DeepSeek",
      "level": "Orta",
      "questions": [
        {
          "category": "Edebiyat",
          "difficulty": "Orta Altı",
          "clue": "Şiirde somut bir görüntüyle anlatılan düşünceyi, zihinde canlandırılan biçimi anlatan edebiyat terimi.",
          "hints": [
            "Şiirde imgelem.",
            "Zihinde canlanan görüntü."
          ],
          "answer": "İMGE"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Bir sıkıntıya katlanmayı, eziyet çekmeyi; özellikle vefasızlık karşısında duyulan acıyı anlatan eski kelime.",
          "hints": [
            "Sıkıntı.",
            "Vefanın zıddı."
          ],
          "answer": "CEFA"
        },
        {
          "category": "Edebiyat",
          "difficulty": "Kolay",
          "clue": "Raflarda sıralanan, sayfaları çevrildikçe okuyucuyu başka dünyalara götüren; ciltli ya da karton kapaklı eseri anlatan kelime.",
          "hints": [
            "Kütüphanede çok bulunur.",
            "Okumanın ana aracı."
          ],
          "answer": "KİTAP"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Bir iddianın doğruluğunu ortaya koymak için gösterilen belge, iz ya da nesneyi anlatan kelime.",
          "hints": [
            "Mahkemede sunulur.",
            "Delil."
          ],
          "answer": "KANIT"
        },
        {
          "category": "Mutfak",
          "difficulty": "Kolay",
          "clue": "Yazın en çok aranan, kırmızı içi çekirdeklerle dolu, dilim dilim kesilen büyük meyveyi anlatan kelime.",
          "hints": [
            "Yaz meyvesi.",
            "Kabuğu yeşil, içi kırmızı."
          ],
          "answer": "KARPUZ"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Üstü",
          "clue": "Bir kararı, görüşü ya da durumu kabul etmeyip karşı çıkmayı anlatan kelime.",
          "hints": [
            "Kabul etmeme.",
            "Mahkemede karşı çıkma."
          ],
          "answer": "İTİRAZ"
        },
        {
          "category": "Ev",
          "difficulty": "Orta Altı",
          "clue": "Duvarda açılan, ışık ve hava girmesini sağlayan camlı açıklığı anlatan kelime.",
          "hints": [
            "Işık buradan girer.",
            "Cam takılır."
          ],
          "answer": "PENCERE"
        },
        {
          "category": "Sanat",
          "difficulty": "Orta Üstü",
          "clue": "Görkemi, büyüklüğü ve göz alıcılığı; sarayların ve törenlerin havasını anlatan kelime.",
          "hints": [
            "Görkem.",
            "Muhteşemlik."
          ],
          "answer": "İHTİŞAM"
        },
        {
          "category": "Ev",
          "difficulty": "Kolay",
          "clue": "Dört ayağı ve sırtı olan, oturmak için kullanılan tek kişilik mobilyayı anlatan kelime.",
          "hints": [
            "Masanın yanında.",
            "Oturma aracı."
          ],
          "answer": "SANDALYE"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Eksiksiz, kusursuz; aranan bütün nitelikleri taşıyan, üzerinde düzeltilecek bir yanı bulunmayan şeyi anlatan kelime.",
          "hints": [
            "Kusursuz.",
            "Tam not."
          ],
          "answer": "MÜKEMMEL"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "Çok sayıda insanın bir araya geldiği, izdiham yaratan topluluğu anlatan kelime.",
          "hints": [
            "İğne atsan yere düşmez.",
            "Tenha olmayan yer."
          ],
          "answer": "KALABALIK"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Aralarında uygun bir oran bulunanı, birbirine denk düşeni; ölçülü ve ahenkli olanı anlatan kelime.",
          "hints": [
            "Orantılı.",
            "Birbirine denk."
          ],
          "answer": "MÜTENASİP"
        },
        {
          "category": "Teknoloji",
          "difficulty": "Zor",
          "clue": "Ekranı, klavyesi ve belleğiyle işleri kolaylaştıran; verileri saklayıp işleyen elektronik makineyi anlatan kelime.",
          "hints": [
            "Ekran ve klavye.",
            "Bilgi işlem makinesi."
          ],
          "answer": "BİLGİSAYAR"
        },
        {
          "category": "Gezi",
          "difficulty": "Zor",
          "clue": "Uçakların kalkıp indiği, yolcuların bavullarıyla terminale koştuğu büyük alanı anlatan kelime.",
          "hints": [
            "Pist ve terminal.",
            "Uçak yolculuğunun başladığı yer."
          ],
          "answer": "HAVALİMANI"
        }
      ]
    },
    {
      "id": 10,
      "title": "Bölüm 10",
      "creator": "DeepSeek",
      "level": "Orta",
      "questions": [
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Gözlemlenebilen, duyularla algılanan somut durum ya da olayı anlatan felsefe ve bilim terimi.",
          "hints": [
            "Bilimde gözlenen.",
            "Gerçekleşmiş durum."
          ],
          "answer": "OLGU"
        },
        {
          "category": "Tarih",
          "difficulty": "Orta Üstü",
          "clue": "Eski dilde savaşı; iki ordunun kılıç kalkan sesleri arasında karşı karşıya geldiği çarpışmayı anlatan kelime.",
          "hints": [
            "Kılıç kalkan.",
            "Savaş."
          ],
          "answer": "CENG"
        },
        {
          "category": "Doğa",
          "difficulty": "Kolay",
          "clue": "Ufka doğru uzanan, dalgalarıyla kıyıyı döven, tuzlu su kütlesini anlatan kelime.",
          "hints": [
            "Mavi ufuk.",
            "Yazın serinlediğimiz yer."
          ],
          "answer": "DENİZ"
        },
        {
          "category": "Kültür",
          "difficulty": "Orta Altı",
          "clue": "Ölen birinin geride bıraktığı mal, para ve hakların yakınlarına geçmesini anlatan kelime.",
          "hints": [
            "Aileden kalır.",
            "Kalan mal."
          ],
          "answer": "MİRAS"
        },
        {
          "category": "Mutfak",
          "difficulty": "Kolay",
          "clue": "Sütün mayalanmasıyla oluşan, kaşıkla yenen, cacık ve ayranın da temelini oluşturan beyaz yiyeceği anlatan kelime.",
          "hints": [
            "Mayalı süt ürünü.",
            "Cacığın başrolü."
          ],
          "answer": "YOĞURT"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Birine ya da bir şeye karşı duyulan yoğun tiksinmeyi ve düşmanlığı anlatan kelime.",
          "hints": [
            "Sevginin zıddı.",
            "İğrenme."
          ],
          "answer": "NEFRET"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "Sıcakta serinlemek için sallanan, katlanabilir kâğıt ya da kumaş aracı anlatan kelime.",
          "hints": [
            "Sıcakta kullanılır.",
            "Katlanır."
          ],
          "answer": "YELPAZE"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Üstü",
          "clue": "Bir işe alım ya da haber amacıyla yapılan karşılıklı görüşmeyi anlatan kelime.",
          "hints": [
            "İş görüşmesi.",
            "Yüz yüze görüşme."
          ],
          "answer": "MÜLAKAT"
        },
        {
          "category": "Mutfak",
          "difficulty": "Kolay",
          "clue": "Günün ilk öğününü; çay, peynir, zeytin ve sıcak ekmekle başlayan sabah sofrasını anlatan kelime.",
          "hints": [
            "Sabah sofrası.",
            "Güne başlarken yenir."
          ],
          "answer": "KAHVALTI"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Üstü",
          "clue": "Yazı yazmaya yarayan koyu renkli sıvıyı; dolma kalemin içindeki boyayı anlatan kelime.",
          "hints": [
            "Kalemin içinde.",
            "Yazı sıvısı."
          ],
          "answer": "MÜREKKEP"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "Bir inşaat ya da işi sözleşmeyle üstlenen yükleniciyi anlatan kelime.",
          "hints": [
            "İnşaatı alan.",
            "Taahhüt eden."
          ],
          "answer": "MÜTEAHHİT"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Acısını, üzüntüsünü yenmiş, teselli bulmuş; içi rahatlamış olanı anlatan kelime.",
          "hints": [
            "Teselli bulmuş.",
            "Avunmuş."
          ],
          "answer": "MÜTESELLİ"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Bir işte sebat göstermeyi, yılmadan devam etmeyi; iradeyi ayakta tutmayı anlatan kelime.",
          "hints": [
            "Azim.",
            "Pes etmemek."
          ],
          "answer": "KARARLILIK"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Bir konuda karar veremeyen, tereddütte kalan; iki arada bir derede kalmış kişiyi anlatan kelime.",
          "hints": [
            "İkircikli.",
            "Karar veremeyen."
          ],
          "answer": "MÜTEREDDİT"
        }
      ]
    },
    {
      "id": 11,
      "title": "Bölüm 11",
      "creator": "DeepSeek",
      "level": "Orta",
      "questions": [
        {
          "category": "Eğitim",
          "difficulty": "Orta Altı",
          "clue": "Bir kelimenin tek seferde söylenen ses birimini; şiirde ölçüyü oluşturan parçayı anlatan sözcük.",
          "hints": [
            "Şiir ölçüsü.",
            "Kelimenin ses parçası."
          ],
          "answer": "HECE"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Eski dilde güzelliği; güzel yazı sanatının adında da geçen kökü anlatan kelime.",
          "hints": [
            "Güzel olma.",
            "Güzellik."
          ],
          "answer": "HÜSN"
        },
        {
          "category": "Doğa",
          "difficulty": "Kolay",
          "clue": "Gökyüzünde pamuk gibi süzülen, yağmurun ve karın habercisi olan beyaz ya da gri kütleyi anlatan kelime.",
          "hints": [
            "Gökyüzünde yüzer.",
            "Yağmur ondan yağar."
          ],
          "answer": "BULUT"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Bir uyuşmazlığı çözüme bağlayan mahkeme kararını; aynı zamanda düşünme ve karar verme yetisini anlatan kelime.",
          "hints": [
            "Mahkeme kararı.",
            "Sağduyu."
          ],
          "answer": "YARGI"
        },
        {
          "category": "Ulaşım",
          "difficulty": "Kolay",
          "clue": "Rüzgârı arkasına alan teknenin direğine gerilen, bezden yapılmış büyük örtüyü anlatan kelime.",
          "hints": [
            "Rüzgârla şişer.",
            "Teknenin kanadı."
          ],
          "answer": "YELKEN"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "İnsanın kendi ülkesinden, memleketinden uzakta yaşamasını; yabancı yeri anlatan kelime.",
          "hints": [
            "Sıladan uzak.",
            "Hasret çekilen yer."
          ],
          "answer": "GURBET"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Bir işi uzun süre yaparak kazanılan bilgi ve beceriyi; deneyimi anlatan kelime.",
          "hints": [
            "Deneyim.",
            "Yaşayarak öğrenmek."
          ],
          "answer": "TECRÜBE"
        },
        {
          "category": "Edebiyat",
          "difficulty": "Orta Üstü",
          "clue": "Erenlerin, velilerin gösterdiği olağanüstü hâli; mucizeye benzer davranışı anlatan kelime.",
          "hints": [
            "Mucize gibi.",
            "Evliya gösterisi."
          ],
          "answer": "KERAMET"
        },
        {
          "category": "Mutfak",
          "difficulty": "Kolay",
          "clue": "Turuncu kabuğu, sulu dilimleri olan; C vitaminiyle ünlü narenciyeyi anlatan kelime.",
          "hints": [
            "C vitamini deposu.",
            "Turuncu meyve."
          ],
          "answer": "PORTAKAL"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Yiğitliği, insanlığı ve cömertliği; sözünde duran kişinin erdemini anlatan kelime.",
          "hints": [
            "Yiğitlik.",
            "Mertlik."
          ],
          "answer": "MÜRÜVVET"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "İki tarafın bir konuda aynı görüşte buluşması, anlaşmaya varması; uzlaşma ve uyum anlamı taşıyan kelime.",
          "hints": [
            "Uzlaşma.",
            "Anlaşma."
          ],
          "answer": "MUTABAKAT"
        },
        {
          "category": "Günlük",
          "difficulty": "Zor",
          "clue": "Malın tek tek, son kullanıcıya satılmasını; toptan satışın karşıtını anlatan kelime.",
          "hints": [
            "Toptanın zıddı.",
            "Market satışı."
          ],
          "answer": "PERAKENDE"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Sözleri ve davranışları birbirini tutan, düşünceleri arasında çelişki bulunmayan bir bütünü anlatan kelime.",
          "hints": [
            "Sözü sözüne uymak.",
            "Çelişmemek."
          ],
          "answer": "TUTARLILIK"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Yapılması kaçınılmaz olan, ertelenemeyen ve mecburiyet gerektiren bir durumu; yükümlülük hâlini anlatan kelime.",
          "hints": [
            "Mecburiyet.",
            "Şart."
          ],
          "answer": "ZORUNLULUK"
        }
      ]
    },
    {
      "id": 12,
      "title": "Bölüm 12",
      "creator": "DeepSeek",
      "level": "Orta",
      "questions": [
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "Mektubun içine konduğu kâğıt kabı; dil bilgisinde belirteç görevi gören sözcük türünü anlatan kelime.",
          "hints": [
            "Mektup kabı.",
            "Dil bilgisinde belirteç."
          ],
          "answer": "ZARF"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Terbiyeyi, utanmayı ve toplum içinde uyulması gereken ölçülü davranışı anlatan kelime.",
          "hints": [
            "Hayâ.",
            "Terbiye."
          ],
          "answer": "EDEP"
        },
        {
          "category": "Doğa",
          "difficulty": "Kolay",
          "clue": "Tomurcuktan açan, renkli yapraklarıyla bahçeyi süsleyen, arıların uğradığı bitkiyi anlatan kelime.",
          "hints": [
            "Mis gibi kokar.",
            "Bahçenin süsü."
          ],
          "answer": "ÇİÇEK"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Bir toplumda uyulması gereken ilkeyi; oyunlarda kazanmayı sağlayan düzeni anlatan kelime.",
          "hints": [
            "Uyulması gerekir.",
            "Oyunun yasası."
          ],
          "answer": "KURAL"
        },
        {
          "category": "Ulaşım",
          "difficulty": "Kolay",
          "clue": "Kürek ya da motorla ilerleyen, denizde kısa yolculuklar için kullanılan küçük tekneyi anlatan kelime.",
          "hints": [
            "Kürekle gider.",
            "Denizde küçük tekne."
          ],
          "answer": "SANDAL"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Bir işi başarmak için gösterilen çabayı, çalışmayı ve azmi anlatan kelime.",
          "hints": [
            "Çaba.",
            "Azim."
          ],
          "answer": "GAYRET"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Devlet yönetme sanatını; iktidar ve kamu işleriyle ilgili etkinliği anlatan kelime.",
          "hints": [
            "Devlet işleri.",
            "Politika."
          ],
          "answer": "SİYASET"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Bir kişiye ya da kuruma tanınan ayrıcalığı, üstünlüğü anlatan kelime.",
          "hints": [
            "Ayrıcalık.",
            "Özel hak."
          ],
          "answer": "İMTİYAZ"
        },
        {
          "category": "Mutfak",
          "difficulty": "Kolay",
          "clue": "Mor kabuğuyla fileto fileto kesilen; karnıyarık ve musakkanın başrolü olan sebzeyi anlatan kelime.",
          "hints": [
            "Karnıyarıkta var.",
            "Mor sebze."
          ],
          "answer": "PATLICAN"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Kendi başına ayakta duranı, bağımsız olanı; ayrı bir yapıyı anlatan kelime.",
          "hints": [
            "Bağımsız.",
            "Özerk."
          ],
          "answer": "MÜSTAKİL"
        },
        {
          "category": "Tarih",
          "difficulty": "Orta Altı",
          "clue": "Eski evlerde çocukların eğitimiyle ilgilenen, dadılık da yapan kadını anlatan kelime.",
          "hints": [
            "Çocuk eğitmeni.",
            "Evde ders veren."
          ],
          "answer": "MÜREBBİYE"
        },
        {
          "category": "Bilim",
          "difficulty": "Zor",
          "clue": "Bir etkiye karşı gösterilen tepkiyi; kimyada iki maddenin etkileşimini anlatan kelime.",
          "hints": [
            "Tepki.",
            "Kimyasal tepkime."
          ],
          "answer": "REAKSİYON"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Özel hayatın gizliliğini, başkalarının bilmemesi gereken kişisel alanı ve bunun korunmasını anlatan kelime.",
          "hints": [
            "Gizlilik.",
            "Özel hayat."
          ],
          "answer": "MAHREMİYET"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Yönetimde yetkilerin tek bir merkezde toplanmasını; merkeze bağlılığı anlatan kelime.",
          "hints": [
            "Tek merkez.",
            "Yerinden yönetimin zıddı."
          ],
          "answer": "MERKEZİYET"
        }
      ]
    },
    {
      "id": 13,
      "title": "Bölüm 13",
      "creator": "DeepSeek",
      "level": "Orta",
      "questions": [
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "Bir borcun ödenmesi ya da bir işin yapılması için tanınan süreyi anlatan; bankacılıkta da kullanılan kelime.",
          "hints": [
            "Bankada kullanılır.",
            "Süre."
          ],
          "answer": "VADE"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Gerçekleşmesi istenen şeyi; istek ve ülküyü anlatan, “beslemek” fiiliyle de kullanılan kelime.",
          "hints": [
            "Dilek.",
            "Arzu."
          ],
          "answer": "EMEL"
        },
        {
          "category": "Hayvanlar",
          "difficulty": "Kolay",
          "clue": "İnsanın en sadık dostu sayılan, havlayan, koku alma duyusu güçlü evcil hayvanı anlatan kelime.",
          "hints": [
            "Tasma takılır.",
            "Hav hav!"
          ],
          "answer": "KÖPEK"
        },
        {
          "category": "Bilim",
          "difficulty": "Orta Altı",
          "clue": "Gözlem ve deneye dayanan, sistemli bilgi üreten alanların ortak adını anlatan kelime.",
          "hints": [
            "Gözlem ve deney.",
            "Bilginin düzenli hâli."
          ],
          "answer": "BİLİM"
        },
        {
          "category": "Mutfak",
          "difficulty": "Kolay",
          "clue": "Dalında yeşil ya da siyah olgunlaşan, kahvaltıda yenilen, sıkıldığında yağ veren meyveyi anlatan kelime.",
          "hints": [
            "Kahvaltılık.",
            "Yağı da var."
          ],
          "answer": "ZEYTİN"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Olacak bir şeyden duyulan kaygıyı, tasayı; iç huzursuzluğunu anlatan kelime.",
          "hints": [
            "Kaygı.",
            "Telaş."
          ],
          "answer": "ENDİŞE"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Bir kurum ya da işi yürütme, idare etme işini anlatan kelime.",
          "hints": [
            "İdare.",
            "Bir işi çekip çevirme."
          ],
          "answer": "YÖNETİM"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Sevinç, korku ya da bekleyişle ortaya çıkan coşkuyu ve iç titremesini anlatan kelime.",
          "hints": [
            "Coşku.",
            "İç titremesi."
          ],
          "answer": "HEYECAN"
        },
        {
          "category": "Giyim",
          "difficulty": "Kolay",
          "clue": "Belden aşağı giyilen, iki bacağı ayrı saran giysiyi anlatan kelime.",
          "hints": [
            "Bacaklara giyilir.",
            "Üstün alt parçası."
          ],
          "answer": "PANTOLON"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Saygıdeğer olanı, hürmete layık olanı; kendisine saygı duyulan kişiyi anlatan kelime.",
          "hints": [
            "Saygıdeğer.",
            "Pek sayın."
          ],
          "answer": "MUHTEREM"
        },
        {
          "category": "Eğitim",
          "difficulty": "Orta Altı",
          "clue": "Yazıda virgül, nokta, soru işareti gibi işaretlerin kullanımını düzenleyen kuralları anlatan kelime.",
          "hints": [
            "İmla kuralları.",
            "Virgül, nokta..."
          ],
          "answer": "NOKTALAMA"
        },
        {
          "category": "Bilim",
          "difficulty": "Zor",
          "clue": "Eklemlerde ağrı, şişlik ve hareket kısıtlılığına yol açan hastalığı anlatan kelime.",
          "hints": [
            "Eklem ağrısı.",
            "Yaşlılık hastalığı sanılır."
          ],
          "answer": "ROMATİZMA"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Bir işle uğraşıyor olmayı, işi başından aşkın olma durumunu anlatan kelime.",
          "hints": [
            "İşi olma.",
            "Yoğunluk."
          ],
          "answer": "MEŞGULİYET"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Durumdan duruma geçen, sürekli değişen, dönüşen; bir hâlden başka bir hâle giren şeyi anlatan kelime.",
          "hints": [
            "Değişen.",
            "Dönüşen."
          ],
          "answer": "MÜTEHAVVİL"
        }
      ]
    },
    {
      "id": 14,
      "title": "Bölüm 14",
      "creator": "DeepSeek",
      "level": "Orta",
      "questions": [
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Doğumdan ölüme kadar geçen yaşam süresini; bir şeyin dayanabildiği zamanı anlatan kelime.",
          "hints": [
            "Yaşam süresi.",
            "Yaşam boyu."
          ],
          "answer": "ÖMÜR"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Bir amaç uğruna bir şeyi gözden çıkarmayı, kurban etmeyi anlatan kelime.",
          "hints": [
            "Kurban.",
            "Canını vermek."
          ],
          "answer": "FEDA"
        },
        {
          "category": "Günlük",
          "difficulty": "Kolay",
          "clue": "Ucu kâğıda değdiğinde iz bırakan, yazı yazmaya ya da çizim yapmaya yarayan aracı anlatan kelime.",
          "hints": [
            "Okul çantasında olur.",
            "Yazının aracı."
          ],
          "answer": "KALEM"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Güçlü ve yoğun duyguyu; bir şeye aşırı bağlanmayı anlatan kelime.",
          "hints": [
            "Aşırı istek.",
            "İhtiras."
          ],
          "answer": "TUTKU"
        },
        {
          "category": "Bilim",
          "difficulty": "Kolay",
          "clue": "Geceleri gökyüzünde parlayan, çoğu zaman bir nokta gibi görünen gök cismini anlatan kelime.",
          "hints": [
            "Gece parlar.",
            "Gökyüzünün ışıltısı."
          ],
          "answer": "YILDIZ"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Üstü",
          "clue": "Bir yeri gezenlere yol gösteren kişiyi; bir konuda yol gösterici kitabı anlatan kelime.",
          "hints": [
            "Yol gösteren.",
            "Tur rehberi."
          ],
          "answer": "REHBER"
        },
        {
          "category": "Tarih",
          "difficulty": "Orta Altı",
          "clue": "Orta Çağ’da at üstünde savaşan, zırh giyen soylu savaşçıyı anlatan kelime.",
          "hints": [
            "Zırhlı savaşçı.",
            "At üstünde."
          ],
          "answer": "ŞÖVALYE"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Üstü",
          "clue": "Gönül almak için söylenen güzel sözü; övgü ve ilgiyi anlatan kelime.",
          "hints": [
            "Güzel söz.",
            "Övgü."
          ],
          "answer": "İLTİFAT"
        },
        {
          "category": "Doğa",
          "difficulty": "Kolay",
          "clue": "Keskin kokulu, kırmızı ya da beyaz çiçekleri olan; baharat olarak da kullanılan bitkiyi anlatan kelime.",
          "hints": [
            "Kokusu keskin.",
            "Çiçek ve baharat."
          ],
          "answer": "KARANFİL"
        },
        {
          "category": "Spor",
          "difficulty": "Orta Üstü",
          "clue": "Güreş yapan, güçlü kuvvetli olanı; Kırkpınar’da er meydanına çıkanı anlatan kelime.",
          "hints": [
            "Güreşçi.",
            "Yağlı güreş."
          ],
          "answer": "PEHLİVAN"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "Topluluk önünde coşkuyla ortaya konan gösteriyi; alkış, tempo tutma ve sloganlarla yapılan destek gösterisini anlatan kelime.",
          "hints": [
            "Taraftar coşkusu.",
            "Alkış ve slogan."
          ],
          "answer": "TEZAHÜRAT"
        },
        {
          "category": "Bilim",
          "difficulty": "Zor",
          "clue": "Toplumu, toplumsal ilişkileri, grupları ve kurumları inceleyen; insanların birlikte yaşama biçimlerini araştıran bilimi anlatan kelime.",
          "hints": [
            "Toplum bilimi.",
            "Toplumbilim."
          ],
          "answer": "SOSYOLOJİ"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Dini inançlarına bağlı yaşayan, ibadetlerini yerine getiren, dindar kişiyi anlatan kelime.",
          "hints": [
            "Dindar.",
            "İbadet eden."
          ],
          "answer": "MÜTEDEYYİN"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "İki ya da daha fazla şey arasında karşılaştırma yapılarak oluşturulanı anlatan kelime.",
          "hints": [
            "Karşılaştırmalı.",
            "İki şeyi kıyaslayan."
          ],
          "answer": "MUKAYESELİ"
        }
      ]
    },
    {
      "id": 15,
      "title": "Bölüm 15",
      "creator": "DeepSeek",
      "level": "Orta",
      "questions": [
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "Bir ev ya da işyeri için kullanıldığı süre boyunca ödenen düzenli ücreti anlatan kelime.",
          "hints": [
            "Ev sahibine ödenir.",
            "Aylık ödeme."
          ],
          "answer": "KİRA"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Üstü",
          "clue": "Sözünde durmayı, sevgi ve bağlılıkta sadık kalmayı anlatan; “ahde ......” diye de kullanılan kelime.",
          "hints": [
            "Sadakat.",
            "Ahde bağlılık."
          ],
          "answer": "VEFA"
        },
        {
          "category": "Doğa",
          "difficulty": "Kolay",
          "clue": "Evlerin çevresinde çiçek, ağaç ve sebze yetiştirilen; çevresi çitle çevrili açık alanı anlatan kelime.",
          "hints": [
            "Çitteki yeşil alan.",
            "Çiçekler burada yetişir."
          ],
          "answer": "BAHÇE"
        },
        {
          "category": "Kavram",
          "difficulty": "Orta Altı",
          "clue": "Geçmiş, şimdi ve geleceği kapsayan akışı; bir işin yapıldığı süreyi anlatan kelime.",
          "hints": [
            "Saatle ölçülür.",
            "Vakit."
          ],
          "answer": "ZAMAN"
        },
        {
          "category": "Mimari",
          "difficulty": "Kolay",
          "clue": "Camiin yanında yükselen, ezanın okunduğu ince ve uzun kuleyi anlatan kelime.",
          "hints": [
            "Camiin yanında.",
            "Ezan buradan okunur."
          ],
          "answer": "MİNARE"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Üstü",
          "clue": "Sırlarını paylaştığın, en gizli düşüncelerini bile çekinmeden anlatabildiğin, güvendiğin yakın arkadaşı anlatan kelime.",
          "hints": [
            "Sır tutan.",
            "Can arkadaşı."
          ],
          "answer": "SIRDAŞ"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "Bir işin izlenecek yolunu gösteren planı; radyo ya da televizyonda yayınlanan içeriği anlatan kelime.",
          "hints": [
            "Plan.",
            "Yayın akışı."
          ],
          "answer": "PROGRAM"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Üstü",
          "clue": "Bir iş için izin vermeyi, olur demeyi; kolaylık göstermeyi anlatan kelime.",
          "hints": [
            "İzin.",
            "Olur verme."
          ],
          "answer": "MÜSAADE"
        },
        {
          "category": "Sanat",
          "difficulty": "Kolay",
          "clue": "Bir anı ölümsüzleştiren, kâğıda basılan ya da ekranda görünen görüntüyü anlatan kelime.",
          "hints": [
            "Anı yakalar.",
            "Kare kare."
          ],
          "answer": "FOTOĞRAF"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Üstü",
          "clue": "Kendini uzman ya da yetkili biri gibi gösterip insanları kandıran, sahte vaatlerle iş yapan kişiyi anlatan kelime.",
          "hints": [
            "Hilebaz.",
            "Sahte uzman."
          ],
          "answer": "ŞARLATAN"
        },
        {
          "category": "Günlük",
          "difficulty": "Orta Altı",
          "clue": "İş yerlerinde, okullarda ya da alışveriş merkezlerinde yemek ve içecek satılan yeri anlatan kelime.",
          "hints": [
            "Yemekhane.",
            "Çay-kahve molası."
          ],
          "answer": "KAFETERYA"
        },
        {
          "category": "Mutfak",
          "difficulty": "Zor",
          "clue": "Salam, sosis, pastırma gibi işlenmiş et ürünlerinin satıldığı dükkânı anlatan kelime.",
          "hints": [
            "İşlenmiş et satılır.",
            "Salam, sosis reyonu."
          ],
          "answer": "ŞARKÜTERİ"
        },
        {
          "category": "Kavram",
          "difficulty": "Zor",
          "clue": "Ülkesine gönülden bağlı, ülkesi için çalışmayı görev sayan kişiyi anlatan kelime.",
          "hints": [
            "Yurtsever.",
            "Ülkesini seven."
          ],
          "answer": "VATANSEVER"
        },
        {
          "category": "Sanat",
          "difficulty": "Zor",
          "clue": "Kitap, film, oyun ya da sanat eserlerini değerlendirip görüşünü yazan kişiyi anlatan kelime.",
          "hints": [
            "Sanat yorumcusu.",
            "Görüş yazan."
          ],
          "answer": "ELEŞTİRMEN"
        }
      ]
    }
  ]
};
