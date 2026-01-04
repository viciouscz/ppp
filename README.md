# PMTISK E-shop

Profesionální e-commerce platforma pro tiskárnu PMTISK v Brně.

## 📋 Popis projektu

PMTISK E-shop je kompletní e-commerce řešení pro tiskárnu specializující se na:
- Tisk fotografií
- Obchodní materiály (vizitky, letáky, plakáty)
- Velkoformátový tisk
- Standardní tisk dokumentů

## 🚀 Technologie

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Supabase (PostgreSQL)
- **Platby**: Stripe
- **Autentizace**: Supabase Auth
- **Stavový management**: Zustand
- **Formuláře**: React Hook Form + Zod
- **UI Komponenty**: Radix UI, Lucide Icons

## 🛠️ Požadavky

- Node.js 18+
- npm / yarn / pnpm
- Supabase účet
- Stripe účet
- SendGrid účet (pro emaily)
- AWS S3 účet (pro ukládání souborů)

## 📦 Instalace

1. Naklonujte repozitář:
   ```bash
   git clone https://github.com/your-repo/pmtisk-eshop.git
   cd pmtisk-eshop
   ```

2. Nainstalujte závislosti:
   ```bash
   npm install
   # nebo
   yarn install
   # nebo
   pnpm install
   ```

3. Vytvořte `.env.local` soubor a vyplňte proměnné prostředí:
   ```bash
   cp .env.local.example .env.local
   ```

4. Spusťte vývojový server:
   ```bash
   npm run dev
   ```

5. Otevřete http://localhost:3000 ve vašem prohlížeči

## 📂 Struktura projektu

```
src/
├── app/              # Next.js stránky a API endpointy
│   ├── (main)/       # Hlavní stránky
│   ├── (auth)/       # Autentizační stránky
│   ├── (admin)/      # Administrační rozhraní
│   └── api/          # API endpointy
├── components/       # React komponenty
│   ├── Layout/       # Layout komponenty
│   ├── Products/     # Produktové komponenty
│   ├── Cart/         # Košíkové komponenty
│   ├── Checkout/     # Checkout komponenty
│   └── ui/           # UI komponenty (Radix UI)
├── lib/              # Utility funkce a API klienti
├── hooks/            # Custom React hooky
├── types/            # TypeScript typy
└── styles/           # Globální styly
```

## 🎯 Klíčové funkce

### 🛒 E-commerce funkce
- **Katalog produktů** s filtrováním a vyhledáváním
- **Detail produktu** s kalkulací ceny v reálném čase
- **Nákupní košík** s množstevními slevami
- **Vícekrokový checkout** s různými dopravními metodami
- **Platby** přes Stripe
- **Sledování objednávek** s aktualizacemi stavu

### 👤 Uživatelské funkce
- Registrace a přihlášení
- Historie objednávek
- Uložené adresy
- Profil uživatele

### 📊 Admin funkce
- Správa produktů (CRUD)
- Správa objednávek
- Základní analytika
- Dashboard s přehledem

### 🎨 Design
- **Responsive design** (mobile-first)
- **WCAG 2.1 AA** přístupnost
- **SEO optimalizace**
- **Výkon** (Lighthouse >90)

## 📦 API Endpointy

- `GET /api/products` - Seznam všech produktů
- `GET /api/products/:id` - Detail produktu
- `GET /api/products/category/:slug` - Produkty podle kategorie
- `POST /api/orders` - Vytvoření nové objednávky
- `GET /api/orders/:id` - Detail objednávky
- `PUT /api/orders/:id` - Aktualizace stavu objednávky
- `POST /api/stripe/webhook` - Stripe webhook
- `GET /api/shipping/calculate` - Výpočet dopravy

## 🔧 Konfigurace

### Supabase
1. Vytvořte projekt na [Supabase](https://supabase.com/)
2. Spusťte `database-schema.sql` v Supabase SQL Editoru
3. Vyplňte proměnné prostředí v `.env.local`

### Stripe
1. Vytvořte účet na [Stripe](https://stripe.com/)
2. Získejte API klíče
3. Nastavte webhook URL: `/api/stripe/webhook`

### SendGrid
1. Vytvořte účet na [SendGrid](https://sendgrid.com/)
2. Vytvořte API klíč
3. Nastavte emailové šablony

## 🚀 Nasazení

Pro nasazení na Vercel:

1. Vytvořte účet na [Vercel](https://vercel.com/)
2. Importujte projekt z GitHubu
3. Nastavte proměnné prostředí
4. Deploy!

## 📝 Licence

MIT License

## 🤝 Kontakt

- Web: [https://pmtisk.cz](https://pmtisk.cz)
- Email: info@pmtisk.cz
- Telefon: +420 728 15 00 15
- Adresa: Banskobystrická 37b, 621 00 Brno-Řečkovice

## 📋 TODO

- [ ] Implementace skutečného Stripe platby
- [ ] Integrace Zásilkovna API
- [ ] Integrace PPL API
- [ ] Emailové šablony v SendGrid
- [ ] Nahraní produktových obrázků
- [ ] Testování a ladění
- [ ] SEO optimalizace
- [ ] Nasazení do produkce