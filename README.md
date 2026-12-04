# Kelime Sahnesi

Uzaktan iki kişinin **aynı 14 soruyla** yarışabildiği, klasik TV kelime oyunu formatında bir web oyunu.

- **Site:** https://baranyavas.github.io/kelime-sahnesi/
- **Bölüm sayısı:** 3
- **Her bölüm:** 14 soru, 4:00 ana süre, 30 sn cevap süresi, maksimum 9.800 puan
- **Sunucu gerekmez:** saf HTML/CSS/JavaScript. Skor karşılaştırması, sonuç ekranındaki bağlantıyla yapılır.

## Nasıl oynanır?

1. Bir bölüm seç ve adını yaz.
2. 14 soru için tek bir **4:00** ana süren başlar.
3. Ana süre işlerken **Harf Al** ile kapalı bir harf açabilirsin. Her harf, o kelimenin değerinden **−100 puan** düşürür.
4. Cevabı vereceğin zaman **Süreyi Durdur**. Ana süre durur ve **30 saniyelik** cevap süresi başlar. Bu sırada harf alınamaz.
5. Doğru cevapta **kapalı harf sayısı × 100** puan kazanırsın.
6. Tüm harfler açılırsa o soru **0 puanla** otomatik geçilir.
7. Yanlış cevap veya 30 saniyede cevap verememe durumunda **kapalı harf sayısı × 100** puan toplam skordan düşülür. Skor eksiye düşebilir.
8. Ana süre cevaplanmamış bir soruda biterse o sorunun kapalı harf değeri düşülür ve oyun biter.

Her bölümde 4, 5, 6, 7, 8, 9 ve 10 harfli **ikişer** kelime vardır. Soru sırası ve harf açma sırası sabittir. Aynı bölümü seçen iki oyuncu tam olarak aynı soruları görür.

## Arkadaşla oynama

1. İkiniz de aynı siteye girin.
2. Aynı **Bölüm** numarasını seçin.
3. Oyun bittikten sonra **Meydan okuma linkini paylaş** düğmesiyle bağlantıyı arkadaşınıza gönderin.
4. Arkadaşınız linki açtığında aynı bölümü oynar ve sonuç ekranında iki skor karşılaştırılır.

Bu, eşzamanlı/canlı bir sunucu değildir; herkes kendi tarayıcısında oynar. Karşılaştırma linkin içinde taşınır. Skorlar `localStorage` ile yalnızca kendi cihazında saklanır.

## Yerelde açma

Klasörün içinde:

```bash
python3 -m http.server 4173
```

Sonra `http://localhost:4173` adresini aç.

## Yayınlama

Klasör tamamen statiktir. En kolay iki yol:

### Netlify Drop

1. <https://app.netlify.com/drop> adresini aç.
2. `kelime-sahnesi` klasörünü sürükle-bırak.
3. Verilen herkese açık adresi arkadaşınla paylaş.

### GitHub Pages

```bash
git init -b main
git add .
git commit -m "Kelime Sahnesi"
gh repo create kelime-sahnesi --public --source=. --push
gh api --method POST repos/<kullanıcı>/kelime-sahnesi/pages \
  --input - <<'JSON'
{"source":{"branch":"main","path":"/"}}
JSON
```

Birkaç dakika sonra `https://<kullanıcı>.github.io/kelime-sahnesi/` adresinde açılır.

## Soruları düzenleme

Tüm sorular `questions.js` içinde:

```js
{
  category: "Mutfak",
  clue: "Dalında yeşil veya siyah olgunlaşır...",
  answer: "ZEYTİN"
}
```

Kurallar:

- Cevaplar tek kelime olmalı, boşluk içermemeli.
- Her bölümde 4–10 harf arasında **ikişer** cevap bulunmalı.
- Aynı bölümde cevap tekrarı olmamalı.
- Soru sırası uzunluklara göre artmalı (4,4,5,5,...,10,10).
- Yeni bölüm eklerken `config.questionsPerEpisode` değerini ve bölüm sayısını güncelle.

**5 dakikalık versiyon:** `questions.js` içindeki `config.mainSeconds` değerini `240` yerine `300` yap.

## Dosyalar

- `index.html` — sayfa iskeleti
- `styles.css` — görsel stil
- `questions.js` — 3 bölüm × 14 soru
- `app.js` — oyun mantığı, süreler, puanlama, meydan okuma linkleri
- `assets/fonts/` — Fraunces ve Manrope (Google Fonts, OFL)
