# Baoding Power555 — React

React versiyasi (Vite + React Router).

## O‘rnatish

```bash
cd baoding-react
npm install
```

Agar `npm install` xato bersa (sertifikat), tarmoq/admin bilan hal qiling yoki:

```bash
npm install --registry https://registry.npmjs.org/
```

## Rasmlar

`public/assets/` papkasiga qo‘ying:

- `brand-logo.png` (official logo)
- `photo1.png`, `photo2.png`, `photo3.png`

(Eski HTML loyihadagi `assets/` papkadan nusxa olish mumkin.)

## Ishga tushirish

```bash
npm run dev
```

Brauzer: http://localhost:5173

## Build (GitHub Pages uchun)

```bash
npm run build
```

`dist/` papkani hostingga yuklang.

## Sahifalar

| Yo‘l | Tavsif |
|------|--------|
| `/` | Bosh sahifa |
| `/buy?product=photo1` | Buyurtma va aloqa |

## Til

UZ / RU / EN — `localStorage` da `bp_lang` kaliti bilan saqlanadi.
