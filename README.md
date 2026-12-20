# Kelime Sahnesi

İki kişinin aynı sorularla, ayrı ayrı oynayıp skorlarını karşılaştırdığı kelime oyunu.

**Canlı site:** https://baranyavas.github.io/kelime-sahnesi/

**Hafıza oyunu:** https://baranyavas.github.io/kelime-sahnesi/hafiza.html

## Hafıza oyunu — 20'de 20

- **6 × 20** dikdörtgen tahta (uzun kenar yukarı doğru), toplam 120 kare
- **Her satırda tam olarak bir yeşil kare** olacak şekilde 20 kare açılır (sütunlara dengeli dağılır)
- Gösterim süresi **30 saniye** ya da **1 dakika** seçilebilir
- Süre bitince kareler kapanır; yeşil olan 20 kareyi bulmaya çalışırsın
- Doğru kareler yeşil kalır ve ✓ alır; yanlış kareler kısa süre kırmızı yanar
- Amaç: **20/20**; sonuçta süre ve hata sayısı gösterilir

Ayarlar `hafiza.js` başındaki `COLS`, `ROWS`, `TARGET` ve `DURATIONS` sabitlerinden değiştirilebilir. Oyunun dosyaları: `hafiza.html`, `hafiza.css`, `hafiza.js`.

## Kelime oyunu

- **15 bölüm**, her bölümde **14 soru**
- Her bölümde 4–10 harf arasında **ikişer kelime**
- **4:00** ana süre, **30 sn** cevap süresi
- Harf başına **100 puan**; bölüm maksimumu **9.800**
- 1–3 **DeepSeek**, 4–8 **Claude**, 9–15 **DeepSeek (orta seviye)**
- Bölüm 9–15 zorluk dağılımı: **3 kolay, 4 orta altı, 4 orta üstü, 3 zor**
- Uzun ve açıklayıcı soru tanımları; eski Türkçe kelimeler var ama ağırlıklı değil
- Her soruda **iki kademeli sunucu ipucu** var; puanı etkilemez

## Kurallar

1. Bir bölüm seç ve adını yaz.
2. 14 soru için tek bir **4:00** ana süren başlar.
3. Ana süre işlerken **Harf Al** ile kapalı bir harf açabilirsin. Her harf, o kelimenin değerinden **−100 puan** düşürür.
4. Cevap vereceğin zaman **Süreyi Durdur**. Ana süre durur, **30 saniyelik** cevap süresi başlar. Bu sırada harf alınamaz.
5. **İpucu Al** ile iki kademeli sunucu ipucu açabilirsin. İpuçları ana süreyi durdurmaz, puanı etkilemez. Süreyi durdurduktan sonra da kullanılabilir.
6. Doğru cevap: **kapalı harf sayısı × 100** puan.
7. Tüm harfler açılırsa o soru **0 puanla** otomatik geçilir.
8. Yanlış cevap veya 30 saniyede cevap verememe: **kapalı harf sayısı × 100** ceza. Skor eksiye düşebilir.
9. Ana süre cevaplanmamış bir soruda biterse o sorunun kapalı harf değeri düşülür ve oyun biter.

Her bölümde aynı yapı vardır: 4, 5, 6, 7, 8, 9 ve 10 harfli **ikişer** kelime. Soru sırası ve harf açma sırası sabittir. Aynı bölümü seçen iki oyuncu birebir aynı soruları görür.

## İki kişi nasıl yarışır?

- İkiniz de aynı bölümü seçin; biri diğerinden bağımsız oynayabilir.
- Bölüm bitince **Meydan okuma linkini paylaş** düğmesini kullanın.
- Arkadaşınız linki açtığında aynı bölümü oynar ve sonuç ekranında iki skor karşılaştırılır.
- Skorlar cihazda `localStorage` ile saklanır; sunucu yoktur, karşılaştırma bağlantının içinde taşınır.

## Yerelde açma

```bash
python3 -m http.server 4173
```

Sonra `http://localhost:4173`.

## Soruları düzenleme

Tüm sorular `questions.js` içindedir. Yeni bölümlerdeki sorular şu yapıda:

```js
{
  "category": "Kavram",
  "difficulty": "Orta Altı",
  "clue": "Bir sıkıntıdan kurtulmak için başvurulan yolu anlatan...",
  "hints": ["...", "..."],
  "answer": "ÇARE"
}
```

Kurallar:

- Cevap tek kelime olmalı, boşluk içermemeli.
- Her bölümde 4–10 harf arasında **ikişer** cevap olmalı.
- Aynı bölümde cevap tekrarı olmamalı.
- Sorular uzunluk sırasına göre dizilmeli: 4,4,5,5,...,10,10.
- `hints` en fazla iki metin içermeli; oyun bunları sırayla gösterir.

**5 dakikalık versiyon:** `questions.js` içindeki `config.mainSeconds` değerini `240` yerine `300` yap.

## Dosyalar

- `index.html` — sayfa
- `styles.css` — sade mavi/sarı arayüz
- `questions.js` — 15 bölüm × 14 soru
- `app.js` — süre, puan, ipucu ve meydan okuma bağlantısı
- `assets/fonts/` — Fraunces + Manrope (Google Fonts, OFL)
