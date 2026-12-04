/*
 * KELİME SAHNESİ — soru seti
 *
 * Her bölümde 4'ten 10'a kadar her harf uzunluğundan İKİŞER kelime vardır.
 * Toplam 14 soru, harf başına 100 puan, maksimum 9.800 puan.
 * Sorular ve sıra sabittir; aynı bölümü seçen herkes aynı sahneye çıkar.
 */
window.KELIME_SAHNESI = {
  version: "1.0.0",
  config: {
    mainSeconds: 240,        // 5 dakikalık versiyon için 300 yapabilirsiniz.
    answerSeconds: 30,
    pointsPerLetter: 100,
    questionsPerEpisode: 14
  },
  episodes: [
    {
      id: 1,
      title: "Bölüm 1",
      questions: [
        {
          category: "Doğa",
          clue: "Gövdesi toprağa kök salar, dalları gökyüzüne uzanır; meyve ve gölge sunar.",
          answer: "AĞAÇ"
        },
        {
          category: "Mutfak",
          clue: "Kırmızı ya da yeşil kabuğuyla dalından koparılan, çıtır çıtır meyve.",
          answer: "ELMA"
        },
        {
          category: "Edebiyat",
          clue: "Raflarda sıralanır; sayfaları çevrildikçe başka dünyaların kapısını aralar.",
          answer: "KİTAP"
        },
        {
          category: "Hayvanlar",
          clue: "Kurnazlığıyla ün salmış, kabarık kuyruklu orman sakini.",
          answer: "TİLKİ"
        },
        {
          category: "Mutfak",
          clue: "Dalında yeşil veya siyah olgunlaşır; sıkıldığında yağ verir, kahvaltıya tat katar.",
          answer: "ZEYTİN"
        },
        {
          category: "Giyim",
          clue: "Gömleğin yakasında düğümlenen, takım elbiseyi tamamlayan kumaş şerit.",
          answer: "KRAVAT"
        },
        {
          category: "Doğa",
          clue: "Tırtıldan doğar; renkli kanatlarıyla çiçekten çiçeğe konar.",
          answer: "KELEBEK"
        },
        {
          category: "Günlük",
          clue: "Kapıyı açan küçük metal parça; kaybolunca bütün evi aratır.",
          answer: "ANAHTAR"
        },
        {
          category: "Ev",
          clue: "Dört ayağı ve bir sırtı var; oturmak için kullanılır.",
          answer: "SANDALYE"
        },
        {
          category: "Gezi",
          clue: "Sınırı geçerken kimliğinin yol arkadaşı olan belge.",
          answer: "PASAPORT"
        },
        {
          category: "Kültür",
          clue: "Raflarında binlerce kitabın sessizce beklediği bilgi evi.",
          answer: "KÜTÜPHANE"
        },
        {
          category: "Bilim",
          clue: "Gözle görülemeyeni büyüten, minik dünyalara açılan kapı.",
          answer: "MİKROSKOP"
        },
        {
          category: "Hayvanlar",
          clue: "Sırtındaki eviyle ağır ağır yol alan, sabırlı sürüngen.",
          answer: "KAPLUMBAĞA"
        },
        {
          category: "Kavram",
          clue: "Üzerine düşeni yapma ve yaptıklarının sonucunu üstlenme hali.",
          answer: "SORUMLULUK"
        }
      ]
    },
    {
      id: 2,
      title: "Bölüm 2",
      questions: [
        {
          category: "Eğitim",
          clue: "Sınıfta belirli bir konuya ayrılan öğrenme saati.",
          answer: "DERS"
        },
        {
          category: "Kavram",
          clue: "Yarının daha güzel olacağına dair içte taşınan inanç.",
          answer: "UMUT"
        },
        {
          category: "Doğa",
          clue: "Sabah ufukta doğar, gün boyu gökyüzünü ısıtır, akşam batıda vedalaşır.",
          answer: "GÜNEŞ"
        },
        {
          category: "Müzik",
          clue: "Pop, rock veya klasik gibi türleri olan; söz ve notadan oluşan müzik parçası.",
          answer: "ŞARKI"
        },
        {
          category: "Hayvanlar",
          clue: "Keskin gözleriyle yüksekten avını izleyen, gökyüzünün güçlü kuşu.",
          answer: "KARTAL"
        },
        {
          category: "Edebiyat",
          clue: "Gerçeküstü olaylarla süslenen, halkın inandığı eski anlatı.",
          answer: "EFSANE"
        },
        {
          category: "Teknoloji",
          clue: "Uzaktaki bir sesi kulağına getiren, cebinden ayırmadığın cihaz.",
          answer: "TELEFON"
        },
        {
          category: "Sanat",
          clue: "Perde açılır, oyuncular sahnede başka bir hayatı canlandırır.",
          answer: "TİYATRO"
        },
        {
          category: "Mutfak",
          clue: "Günün ilk sofrası; çay, peynir ve sıcak ekmek kokusuyla başlar.",
          answer: "KAHVALTI"
        },
        {
          category: "Bilim",
          clue: "Gökyüzünü yakınlaştıran, yıldızların peşine düşen optik alet.",
          answer: "TELESKOP"
        },
        {
          category: "Ev",
          clue: "Soğuk gecelerde üstüne sarıldığın yumuşak örtü.",
          answer: "BATTANİYE"
        },
        {
          category: "Doğa",
          clue: "Yağmur bitince gökyüzünde beliren, yedi renkli köprü.",
          answer: "GÖKKUŞAĞI"
        },
        {
          category: "Teknoloji",
          clue: "Ekranı, klavyesi ve belleğiyle işleri kolaylaştıran elektronik makine.",
          answer: "BİLGİSAYAR"
        },
        {
          category: "Kültür",
          clue: "Pul, kart veya sanat eseri gibi parçaları bir araya getirerek oluşturulan özel birikim.",
          answer: "KOLEKSİYON"
        }
      ]
    },
    {
      id: 3,
      title: "Bölüm 3",
      questions: [
        {
          category: "Ev",
          clue: "Bir mekâna girmek için açılan, menteşelerle tutturulmuş kanat.",
          answer: "KAPI"
        },
        {
          category: "Ulaşım",
          clue: "Denizde yol alan, gövdesinin büyük kısmı suyun içinde kalan taşıt.",
          answer: "GEMİ"
        },
        {
          category: "Günlük",
          clue: "Ucu kâğıda değdiğinde düşünceleri iz bırakarak anlatan araç.",
          answer: "KALEM"
        },
        {
          category: "Mimari",
          clue: "İki yakayı birbirine bağlayan, ayakları suya değen yapı.",
          answer: "KÖPRÜ"
        },
        {
          category: "Eğitim",
          clue: "Çizgili sayfaları, notları ve karalamaları saklayan kâğıt yoldaş.",
          answer: "DEFTER"
        },
        {
          category: "Teknoloji",
          clue: "Parmak uçlarının harfler ve tuşlarla buluştuğu giriş aracı.",
          answer: "KLAVYE"
        },
        {
          category: "Mutfak",
          clue: "Kırmızı kabuğu, sulu içiyle salataların ve yemeklerin başrolü.",
          answer: "DOMATES"
        },
        {
          category: "Eğitim",
          clue: "Sıraların ardında öğrenmenin heyecanını yaşayan kişi.",
          answer: "ÖĞRENCİ"
        },
        {
          category: "Giyim",
          clue: "Belden aşağı giyilen, iki bacağı ayrı saran giysi.",
          answer: "PANTOLON"
        },
        {
          category: "Doğa",
          clue: "Bulutlardan yere düşen elektrik boşalması; gök gürültüsünün yoldaşı.",
          answer: "YILDIRIM"
        },
        {
          category: "Mutfak",
          clue: "Turuncu kabuğu kolayca soyulan, dilim dilim tatlı bir kış meyvesi.",
          answer: "MANDALİNA"
        },
        {
          category: "Hayvanlar",
          clue: "İlkbaharda geri dönen, çatal kuyruklu göçmen kuş.",
          answer: "KIRLANGIÇ"
        },
        {
          category: "Teknoloji",
          clue: "Oturma odasının köşesinde, dünyayı ekrana getiren kutu.",
          answer: "TELEVİZYON"
        },
        {
          category: "Gezi",
          clue: "Uçakların kalktığı, yolcuların bavullarıyla acele ettiği büyük alan.",
          answer: "HAVALİMANI"
        }
      ]
    }
  ]
};
