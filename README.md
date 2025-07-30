
# RFM Segmentasyon

[![Projeyi İncele](https://img.shields.io/badge/Canlı%20Demo-Tıkla-blue?style=for-the-badge)](https://rfm-segmentation-case.vercel.app/)


- 100 satırlık mock RFM datası otomatik üretilir
- Recency, Frequency, Monetary değerleri normalize edilip skorlanır
- 5x5 grid üzerinde (x=frequency_score, y=monetary_score) konumlanır
- Recency, Frequency, Monetary skorlarıyla filtreleme yapılabilir
- Seçilen item'lar checkbox ile seçilir
- Seçilen ID'ler API’ye gönderilir

## Tech Stack

- [Next.js 13+ (App Router)](https://nextjs.org/docs/app) 
- TypeScript
- Tailwind CSS
- Axios
- React Context API + useReducer

---

## Kurulum

### 1. Repoyu klonla

```bash
git clone https://github.com/enesscollak/rfm-segmentation.git
```

### 2. Gerekli paketleri yükle

```bash
npm install
```

### 3. Geliştirme sunucusunu başlat

```bash
npm run dev
```

> `http://localhost:3000` adresinde çalışır.

---

### Dataset:

Mock dataset döner (100 satır, normalize edilmiş)
> Mock veri adresi (GET) -> http://localhost:3000/api/data

> Seçilen ID'lerin gönderildiği adres (POST) -> http://localhost:3000/api/selected-ids
