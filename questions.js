/*
 * KELİME SAHNESİ — zorlu soru seti
 *
 * Bölüm 1–3: DeepSeek
 * Bölüm 4–8: Claude
 *
 * Her bölümde 4'ten 10'a kadar her harf uzunluğundan İKİŞER kelime vardır.
 * Toplam 14 soru, harf başına 100 puan, maksimum 9.800 puan.
 * "hints" alanındaki iki ipucu oyun içinde sırayla açılabilir; puanı etkilemez.
 */
window.KELIME_SAHNESI = {
  "version": "2.0.0",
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
          "category": "Kavram",
          "clue": "Yersiz, saçma söz.",
          "hints": [
            "Boşuna söylenmiş.",
            "Saçmalık."
          ],
          "answer": "ABES"
        },
        {
          "category": "Kavram",
          "clue": "Verilen söz; antlaşma.",
          "hints": [
            "Ahde vefa.",
            "Sözünde durmak için verilen."
          ],
          "answer": "AHİT"
        },
        {
          "category": "Günlük",
          "clue": "Yakın dost.",
          "hints": [
            "Can ciğer arkadaş.",
            "Sırdaş."
          ],
          "answer": "AHBAP"
        },
        {
          "category": "Kavram",
          "clue": "Bir şeyin karşılığı.",
          "hints": [
            "Ödenen fiyat.",
            "Bir fedakârlığın karşılığı."
          ],
          "answer": "BEDEL"
        },
        {
          "category": "Edebiyat",
          "clue": "Eski dilde kuş yuvası.",
          "hints": [
            "Dalda kurulur.",
            "Şairin gönlündeki kuş yuvası."
          ],
          "answer": "AŞİYAN"
        },
        {
          "category": "Kavram",
          "clue": "Suçsuz bulunma; aklanma.",
          "hints": [
            "Mahkemenin aklanma kararı.",
            "Suçsuzluk hükmü."
          ],
          "answer": "BERAAT"
        },
        {
          "category": "Kavram",
          "clue": "İki sözün birbirini tutmaması.",
          "hints": [
            "Tutarsızlık.",
            "Mantıkta paradoks."
          ],
          "answer": "ÇELİŞKİ"
        },
        {
          "category": "Kavram",
          "clue": "Anlayış; kavrayış.",
          "hints": [
            "İnce sezgi.",
            "Bir işi kavrayıp yürütme gücü."
          ],
          "answer": "DİRAYET"
        },
        {
          "category": "Kavram",
          "clue": "Hak etme.",
          "hints": [
            "Emeğinin karşılığı.",
            "Hak edenin hâli."
          ],
          "answer": "İSTİHKAK"
        },
        {
          "category": "Kavram",
          "clue": "Birinin zayıflığından yararlanma.",
          "hints": [
            "Sömürme.",
            "Emek sömürüsü."
          ],
          "answer": "İSTİSMAR"
        },
        {
          "category": "Kavram",
          "clue": "Üzülmüş; duygulanmış.",
          "hints": [
            "İçi burkulmuş.",
            "Teessür duyan."
          ],
          "answer": "MÜTEESSİR"
        },
        {
          "category": "Kavram",
          "clue": "İlişki, bağ; vesile.",
          "hints": [
            "Dolaylı ilgi.",
            "Bir şeyin sebebiyle."
          ],
          "answer": "MÜNASEBET"
        },
        {
          "category": "Tarih",
          "clue": "Egemenliğin halka ait olduğu yönetim.",
          "hints": [
            "29 Ekim 1923.",
            "Atatürk’ün emaneti."
          ],
          "answer": "CUMHURİYET"
        },
        {
          "category": "Tarih",
          "clue": "Beşiktaş’taki tarihî saray.",
          "hints": [
            "Saatleri 9’u 5 geçiyor.",
            "Boğaz kıyısında, deniz doldurularak yapılan bahçe."
          ],
          "answer": "DOLMABAHÇE"
        }
      ]
    },
    {
      "id": 2,
      "title": "Bölüm 2",
      "creator": "DeepSeek",
      "questions": [
        {
          "category": "Bilim",
          "clue": "Sesin geri dönüşü; yankı.",
          "hints": [
            "Dağda bağırınca duyulur.",
            "Echo."
          ],
          "answer": "AKİS"
        },
        {
          "category": "Edebiyat",
          "clue": "Eski dilde şarap.",
          "hints": [
            "Kadehte sunulur.",
            "Divan şiirinde sunulan içki."
          ],
          "answer": "BADE"
        },
        {
          "category": "Günlük",
          "clue": "Yüz, sima.",
          "hints": [
            "Aynada görünür.",
            "İnsanın dış yüzü."
          ],
          "answer": "ÇEHRE"
        },
        {
          "category": "Kavram",
          "clue": "Eski dilde iç, gönül.",
          "hints": [
            "İçte olan.",
            "Derinliğine inmek."
          ],
          "answer": "DERUN"
        },
        {
          "category": "Edebiyat",
          "clue": "Aklını yitirmiş; meczup.",
          "hints": [
            "Leyla ile Mecnun’un hâli.",
            "Deli."
          ],
          "answer": "DİVANE"
        },
        {
          "category": "Tarih",
          "clue": "Eski dilde büyükler, ileri gelenler.",
          "hints": [
            "Toplumun önde gelenleri.",
            "Sözü dinlenen kişiler."
          ],
          "answer": "EKABİR"
        },
        {
          "category": "Kavram",
          "clue": "Yeterlik; ustalık belgesi.",
          "hints": [
            "Sürücü belgesi.",
            "Bir işi yapabilme yeterliliği."
          ],
          "answer": "EHLİYET"
        },
        {
          "category": "Kavram",
          "clue": "Hakkından vazgeçme.",
          "hints": [
            "Fedakârlık.",
            "Vazgeçme; el çekme."
          ],
          "answer": "FERAGAT"
        },
        {
          "category": "Günlük",
          "clue": "Danışma; görüş alma.",
          "hints": [
            "Akıl danışmak.",
            "Bir konuda fikir sorma."
          ],
          "answer": "İSTİŞARE"
        },
        {
          "category": "Günlük",
          "clue": "Karışma; el atma.",
          "hints": [
            "İşe karışma.",
            "Doktorun ameliyatı."
          ],
          "answer": "MÜDAHALE"
        },
        {
          "category": "Bilim",
          "clue": "Dayanma gücü; direnç.",
          "hints": [
            "Fizikte direnç.",
            "Maddenin kopmaya karşı koyması."
          ],
          "answer": "MUKAVEMET"
        },
        {
          "category": "Kültür",
          "clue": "Uygarlık.",
          "hints": [
            "İnsanlığın ilerleme düzeyi.",
            "Şehir hayatının getirdiği düzen."
          ],
          "answer": "MEDENİYET"
        },
        {
          "category": "Sanat",
          "clue": "Deklanşöre basan meslek.",
          "hints": [
            "Vesikalık çeker.",
            "“Gülümseyin!” der."
          ],
          "answer": "FOTOĞRAFÇI"
        },
        {
          "category": "Gezi",
          "clue": "Uçakların kalkıp indiği büyük alan.",
          "hints": [
            "Terminali vardır.",
            "Pist."
          ],
          "answer": "HAVALİMANI"
        }
      ]
    },
    {
      "id": 3,
      "title": "Bölüm 3",
      "creator": "DeepSeek",
      "questions": [
        {
          "category": "Edebiyat",
          "clue": "Eski dilde içki ve sohbet meclisi.",
          "hints": [
            "Sazlı sözlü gece.",
            "Divan şiirinde ezel meclisi."
          ],
          "answer": "BEZM"
        },
        {
          "category": "Kavram",
          "clue": "Eziyet, sıkıntı.",
          "hints": [
            "Sıkıntı çekmek.",
            "Vefanın zıddı."
          ],
          "answer": "CEFA"
        },
        {
          "category": "Edebiyat",
          "clue": "Büyü, sihir.",
          "hints": [
            "Büyülü söz.",
            "Sihirli hâl."
          ],
          "answer": "EFSUN"
        },
        {
          "category": "Kavram",
          "clue": "Eski dilde düşünceler.",
          "hints": [
            "Halkın fikirleri.",
            "Fikirler."
          ],
          "answer": "EFKÂR"
        },
        {
          "category": "Kavram",
          "clue": "Kaygı, tasa.",
          "hints": [
            "İç sıkıntısı.",
            "Telaş."
          ],
          "answer": "ENDİŞE"
        },
        {
          "category": "Kavram",
          "clue": "Çaba; çalışıp didinme.",
          "hints": [
            "Çalışkanlık.",
            "Azim."
          ],
          "answer": "GAYRET"
        },
        {
          "category": "Kavram",
          "clue": "Anlayış; sezgi gücü.",
          "hints": [
            "Zeki olma.",
            "İnce kavrayış."
          ],
          "answer": "FERASET"
        },
        {
          "category": "Kavram",
          "clue": "Gerçek; doğru olan.",
          "hints": [
            "Yalanın zıddı.",
            "Gerçeğin ta kendisi."
          ],
          "answer": "HAKİKAT"
        },
        {
          "category": "Kavram",
          "clue": "Eksiksiz, kusursuz.",
          "hints": [
            "Tam not.",
            "En iyi."
          ],
          "answer": "MÜKEMMEL"
        },
        {
          "category": "Günlük",
          "clue": "Başvuru.",
          "hints": [
            "Resmî dilekçe.",
            "Bir yere başvurmak."
          ],
          "answer": "MÜRACAAT"
        },
        {
          "category": "Kavram",
          "clue": "İçtenlik.",
          "hints": [
            "Yapmacıksız dostluk.",
            "Senli benli olmak."
          ],
          "answer": "SAMİMİYET"
        },
        {
          "category": "Günlük",
          "clue": "Çok sayıda insan yığını.",
          "hints": [
            "İğne atsan yere düşmez.",
            "Tenha olmayan yer."
          ],
          "answer": "KALABALIK"
        },
        {
          "category": "Ulaşım",
          "clue": "Dikine kalkan hava aracı.",
          "hints": [
            "Pervaneli.",
            "Hava ambulansı."
          ],
          "answer": "HELİKOPTER"
        },
        {
          "category": "Hayvanlar",
          "clue": "Sırtında kabuk taşıyan sürüngen.",
          "hints": [
            "Tavşanla yarışan.",
            "Caretta caretta."
          ],
          "answer": "KAPLUMBAĞA"
        }
      ]
    },
    {
      "id": 4,
      "title": "Bölüm 4",
      "creator": "Claude",
      "questions": [
        {
          "category": "Tarih",
          "clue": "Eski dilde savaş.",
          "hints": [
            "Kılıç kalkan.",
            "Yiğitlik."
          ],
          "answer": "CENG"
        },
        {
          "category": "Edebiyat",
          "clue": "Eski dilde göz.",
          "hints": [
            "Gören organ.",
            "Divan şiirinde sevgilinin gözü."
          ],
          "answer": "DİDE"
        },
        {
          "category": "Edebiyat",
          "clue": "Ayrılık.",
          "hints": [
            "Hicran.",
            "Vuslatın zıddı."
          ],
          "answer": "FİRAK"
        },
        {
          "category": "Kavram",
          "clue": "Eski dilde şüphe.",
          "hints": [
            "Kuşku.",
            "İçe düşen kuşku."
          ],
          "answer": "GÜMAN"
        },
        {
          "category": "Kavram",
          "clue": "Dolaşık, karışık.",
          "hints": [
            "Çözülmesi zor.",
            "Düğüm gibi."
          ],
          "answer": "GİRİFT"
        },
        {
          "category": "Kavram",
          "clue": "Yabancı yer; sıladan uzaklık.",
          "hints": [
            "Hasret çekmek.",
            "Sıladan uzakta olma."
          ],
          "answer": "GURBET"
        },
        {
          "category": "Kavram",
          "clue": "Yurt sevgisi; gayret.",
          "hints": [
            "Millî duygu.",
            "Yurtseverlik."
          ],
          "answer": "HAMİYET"
        },
        {
          "category": "Kavram",
          "clue": "Coşku; iç titremesi.",
          "hints": [
            "Sevinç veya korku.",
            "Ajitasyon."
          ],
          "answer": "HEYECAN"
        },
        {
          "category": "Günlük",
          "clue": "Yazı yazmaya yarayan sıvı.",
          "hints": [
            "Kalemin içinde.",
            "Dolma kalem."
          ],
          "answer": "MÜREKKEP"
        },
        {
          "category": "Kavram",
          "clue": "Yiğitlik; insanlık.",
          "hints": [
            "Erdem.",
            "Mertlik."
          ],
          "answer": "MÜRÜVVET"
        },
        {
          "category": "Kavram",
          "clue": "Teşekkür borçlu.",
          "hints": [
            "Gönül borcu.",
            "Şükran duyan."
          ],
          "answer": "MİNNETTAR"
        },
        {
          "category": "Kavram",
          "clue": "Anlaşma; uygunluk.",
          "hints": [
            "İki tarafın uzlaşması.",
            "Uzlaşma."
          ],
          "answer": "MUTABAKAT"
        },
        {
          "category": "Gezi",
          "clue": "Resimli, zarfsız gönderilen kart.",
          "hints": [
            "Tatil selamı.",
            "Pul yapıştırılır."
          ],
          "answer": "KARTPOSTAL"
        },
        {
          "category": "Kültür",
          "clue": "Biriktirilmiş nesneler bütünü.",
          "hints": [
            "Pul, kart, para.",
            "Biriktirme merakı."
          ],
          "answer": "KOLEKSİYON"
        }
      ]
    },
    {
      "id": 5,
      "title": "Bölüm 5",
      "creator": "Claude",
      "questions": [
        {
          "category": "Kavram",
          "clue": "Terbiye; utanma.",
          "hints": [
            "Toplum içinde utanılacak şeyden kaçınma.",
            "Hayâ."
          ],
          "answer": "EDEP"
        },
        {
          "category": "Kavram",
          "clue": "İstek; gerçekleşmesi beklenen.",
          "hints": [
            "Umutla arzu arası.",
            "Bir şeyi elde etme hevesi."
          ],
          "answer": "EMEL"
        },
        {
          "category": "Kavram",
          "clue": "Eski dilde kurtuluş.",
          "hints": [
            "Zor durumdan çıkma.",
            "Kurtulma."
          ],
          "answer": "HALAS"
        },
        {
          "category": "Sanat",
          "clue": "Eski dilde süs; güzel görünüş.",
          "hints": [
            "Süsleme.",
            "Yazı ve tezhip sanatı."
          ],
          "answer": "HİLYE"
        },
        {
          "category": "Kavram",
          "clue": "Özlem.",
          "hints": [
            "Gurbet acısı.",
            "Birine duyulan özlem."
          ],
          "answer": "HASRET"
        },
        {
          "category": "Kavram",
          "clue": "Bilgelik; derin anlayış.",
          "hints": [
            "Bilge olma.",
            "Sorgulanamaz bilgelik."
          ],
          "answer": "HİKMET"
        },
        {
          "category": "Sanat",
          "clue": "Görkem, gösteriş.",
          "hints": [
            "Sarayların hâli.",
            "Muhteşemlik."
          ],
          "answer": "İHTİŞAM"
        },
        {
          "category": "Kavram",
          "clue": "Ayrıcalık.",
          "hints": [
            "Başkalarına tanınmayan hak.",
            "Seçkinlik."
          ],
          "answer": "İMTİYAZ"
        },
        {
          "category": "Kavram",
          "clue": "Seçkin; istisna.",
          "hints": [
            "Herkes gibi olmayan.",
            "Kuralın dışında."
          ],
          "answer": "MÜSTESNA"
        },
        {
          "category": "Kavram",
          "clue": "Alçakgönüllü.",
          "hints": [
            "Burnu yere yakın.",
            "Tevazu sahibi."
          ],
          "answer": "MÜTEVAZI"
        },
        {
          "category": "Günlük",
          "clue": "Yüklenici; taahhüt eden.",
          "hints": [
            "İnşaatı alan.",
            "Sözleşmeyle iş üstlenen."
          ],
          "answer": "MÜTEAHHİT"
        },
        {
          "category": "Kavram",
          "clue": "Karşı çıkma; aykırı görüş.",
          "hints": [
            "İktidarın karşısı.",
            "Muhalif olma."
          ],
          "answer": "MUHALEFET"
        },
        {
          "category": "Kavram",
          "clue": "Yazgı; alın yazısı.",
          "hints": [
            "Kader.",
            "Değiştirilemez sanılan."
          ],
          "answer": "MUKADDERAT"
        },
        {
          "category": "Kavram",
          "clue": "Kibirli; büyüklük taslayan.",
          "hints": [
            "Burnu Kafdağı’nda.",
            "Tevazuun zıddı."
          ],
          "answer": "MÜTEKEBBİR"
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
          "clue": "Bir amaç uğruna gözden çıkarma.",
          "hints": [
            "Kurban.",
            "Canını vermek."
          ],
          "answer": "FEDA"
        },
        {
          "category": "Kavram",
          "clue": "Eski dilde güzellik.",
          "hints": [
            "Güzel yazı sanatının adında geçer.",
            "Güzellik."
          ],
          "answer": "HÜSN"
        },
        {
          "category": "Kavram",
          "clue": "Bilgelik; anlayış.",
          "hints": [
            "Marifet.",
            "İnce bilgi."
          ],
          "answer": "İRFAN"
        },
        {
          "category": "Kavram",
          "clue": "Eski, öncesiz.",
          "hints": [
            "Ezelî.",
            "Çok eski dost."
          ],
          "answer": "KADİM"
        },
        {
          "category": "Kavram",
          "clue": "Saygı.",
          "hints": [
            "Büyüklere gösterilir.",
            "İzzet ve ikram."
          ],
          "answer": "HÜRMET"
        },
        {
          "category": "Günlük",
          "clue": "Karşı çıkma; kabul etmeme.",
          "hints": [
            "Mahkemede karara karşı çıkma.",
            "Ret."
          ],
          "answer": "İTİRAZ"
        },
        {
          "category": "Edebiyat",
          "clue": "Erenlerin gösterdiği olağanüstü hâl.",
          "hints": [
            "Mucize gibi.",
            "Evliyanın gösterdiği."
          ],
          "answer": "KERAMET"
        },
        {
          "category": "Kavram",
          "clue": "Üstünlük, ayrıcalık.",
          "hints": [
            "Fazilet.",
            "Başkalarından iyi olma."
          ],
          "answer": "MEZİYET"
        },
        {
          "category": "Kavram",
          "clue": "Bağımsız; kendi başına.",
          "hints": [
            "Ayrı bir yapı.",
            "Özerk."
          ],
          "answer": "MÜSTAKİL"
        },
        {
          "category": "Kavram",
          "clue": "Görkemli, büyüleyici.",
          "hints": [
            "İhtişamlı.",
            "Göz alıcı."
          ],
          "answer": "MUHTEŞEM"
        },
        {
          "category": "Tarih",
          "clue": "Çocuk eğitmeni; dadı.",
          "hints": [
            "Evde eğitim veren.",
            "Evlat terbiye eden."
          ],
          "answer": "MÜREBBİYE"
        },
        {
          "category": "Eğitim",
          "clue": "İmla işaretlerini kullanma kuralları.",
          "hints": [
            "Virgül, nokta, soru işareti.",
            "İmla."
          ],
          "answer": "NOKTALAMA"
        },
        {
          "category": "Günlük",
          "clue": "Girişimci; atılım yapan.",
          "hints": [
            "İş kuran.",
            "Cesur girişim."
          ],
          "answer": "MÜTEŞEBBİS"
        },
        {
          "category": "Kavram",
          "clue": "Teşekkür eden; minnettar.",
          "hints": [
            "Gönül borçlusu.",
            "Şükran duyan."
          ],
          "answer": "MÜTEŞEKKİR"
        }
      ]
    },
    {
      "id": 7,
      "title": "Bölüm 7",
      "creator": "Claude",
      "questions": [
        {
          "category": "Edebiyat",
          "clue": "Divan şiirinde dünya nimetlerine aldırmayan tip.",
          "hints": [
            "Zahide karşıt.",
            "Meyhane müdavimi."
          ],
          "answer": "RİND"
        },
        {
          "category": "Kavram",
          "clue": "Eski dilde geçmiş.",
          "hints": [
            "Anıların zamanı.",
            "Ati’nin zıddı."
          ],
          "answer": "MAZİ"
        },
        {
          "category": "Kavram",
          "clue": "Olgun, yetkin.",
          "hints": [
            "Kemale ermek.",
            "Eksiksiz."
          ],
          "answer": "KAMİL"
        },
        {
          "category": "Kavram",
          "clue": "Eski dilde büyük.",
          "hints": [
            "Allahuekber’de geçer.",
            "Küçüğün zıddı."
          ],
          "answer": "KEBİR"
        },
        {
          "category": "Kavram",
          "clue": "Eski dilde kavram.",
          "hints": [
            "Manadan doğan.",
            "Anlam."
          ],
          "answer": "MEFHUM"
        },
        {
          "category": "Kavram",
          "clue": "Ölçüt; sınama taşı.",
          "hints": [
            "Altın ayarı.",
            "Doğruluk ölçüsü."
          ],
          "answer": "MİHENK"
        },
        {
          "category": "Kavram",
          "clue": "İki yüzlü davranma; denge.",
          "hints": [
            "Görünüşte anlaşma.",
            "Siyasi denge."
          ],
          "answer": "MUVAZAA"
        },
        {
          "category": "Günlük",
          "clue": "Görüşme; iş görüşmesi.",
          "hints": [
            "İşe alım.",
            "Adayla yüz yüze görüşme."
          ],
          "answer": "MÜLAKAT"
        },
        {
          "category": "Kavram",
          "clue": "Saygıdeğer.",
          "hints": [
            "Hürmete layık.",
            "Pek sayın."
          ],
          "answer": "MUHTEREM"
        },
        {
          "category": "Spor",
          "clue": "Güreşçi; güçlü kuvvetli.",
          "hints": [
            "Yağlı güreş.",
            "Kırkpınar."
          ],
          "answer": "PEHLİVAN"
        },
        {
          "category": "Kavram",
          "clue": "Orantılı; uygun.",
          "hints": [
            "Birbirine denk.",
            "Ahenkli."
          ],
          "answer": "MÜTENASİP"
        },
        {
          "category": "Günlük",
          "clue": "Coşkulu toplu gösteri.",
          "hints": [
            "Taraftar coşkusu.",
            "Alkış, slogan."
          ],
          "answer": "TEZAHÜRAT"
        },
        {
          "category": "Kavram",
          "clue": "Düşünür.",
          "hints": [
            "Fikir adamı.",
            "Filozof."
          ],
          "answer": "MÜTEFEKKİR"
        },
        {
          "category": "Kavram",
          "clue": "Alışılmışın çok üstü.",
          "hints": [
            "Sıra dışı.",
            "Doğaüstü değil."
          ],
          "answer": "OLAĞANÜSTÜ"
        }
      ]
    },
    {
      "id": 8,
      "title": "Bölüm 8",
      "creator": "Claude",
      "questions": [
        {
          "category": "Müzik",
          "clue": "Eski dilde ses, ezgi.",
          "hints": [
            "Bir makam adı.",
            "Ney’in sesi."
          ],
          "answer": "NEVA"
        },
        {
          "category": "Kavram",
          "clue": "Sözünde durma; bağlılık.",
          "hints": [
            "Ahde sadakat.",
            "Sevenin bağlılığı."
          ],
          "answer": "VEFA"
        },
        {
          "category": "Kavram",
          "clue": "Gizli anlam; simge.",
          "hints": [
            "Şifre gibi.",
            "Remiz."
          ],
          "answer": "RUMUZ"
        },
        {
          "category": "Sanat",
          "clue": "Gösteriş; parıltı.",
          "hints": [
            "Görkem.",
            "Işıltı."
          ],
          "answer": "ŞAŞAA"
        },
        {
          "category": "Kavram",
          "clue": "Zorluk; güçlük.",
          "hints": [
            "Zor beğenen.",
            "Çözülmesi zor."
          ],
          "answer": "MÜŞKÜL"
        },
        {
          "category": "Kavram",
          "clue": "Tiksinme; kin.",
          "hints": [
            "Sevginin zıddı.",
            "İğrenme."
          ],
          "answer": "NEFRET"
        },
        {
          "category": "Kavram",
          "clue": "Üzüntü; esef.",
          "hints": [
            "Acıma duymak.",
            "İçin sızlaması."
          ],
          "answer": "TEESSÜR"
        },
        {
          "category": "Günlük",
          "clue": "Gönül alıcı güzel söz; övgü.",
          "hints": [
            "Birine hoş söz söylemek.",
            "Övgü."
          ],
          "answer": "İLTİFAT"
        },
        {
          "category": "Günlük",
          "clue": "Sahtekâr; usta görünen dolandırıcı.",
          "hints": [
            "Piyango satan.",
            "Hilebaz."
          ],
          "answer": "ŞARLATAN"
        },
        {
          "category": "Günlük",
          "clue": "Minnet sunma.",
          "hints": [
            "Sağ ol demek.",
            "Şükran ifadesi."
          ],
          "answer": "TEŞEKKÜR"
        },
        {
          "category": "Kavram",
          "clue": "Kimsesizlik.",
          "hints": [
            "Tek başına olma.",
            "Issızlık."
          ],
          "answer": "YALNIZLIK"
        },
        {
          "category": "Tarih",
          "clue": "Halkın yönetimi.",
          "hints": [
            "Seçim.",
            "Çoğunluk yönetimi."
          ],
          "answer": "DEMOKRASİ"
        },
        {
          "category": "Kavram",
          "clue": "Üzerine düşeni yapma.",
          "hints": [
            "Sonuçları üstlenme.",
            "Mesuliyet."
          ],
          "answer": "SORUMLULUK"
        },
        {
          "category": "Bilim",
          "clue": "Sıcaklık ölçer.",
          "hints": [
            "Ateş ölçer.",
            "Cıvalı olanı vardı."
          ],
          "answer": "TERMOMETRE"
        }
      ]
    }
  ]
};
