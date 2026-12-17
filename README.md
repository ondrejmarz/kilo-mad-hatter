# Kilo
Mobilní silový deník pro iOS a Android. [Zadání v1](docs/V1.md) · [Paralelní práce](AGENTS.md)

## Stav
Spustitelná kostra s náhledem prázdného přehledu, ikonami, manifestem, offline aplikačním rozhraním a datovým modelem. Zápisy ani cloud zatím nejsou připojené.

## Lokální vývoj
Node 22.12+ nebo 24, npm. V kořeni spusť postupně `npm ci`, `npm run dev`. Kontrola přes `npm run verify` spustí Vitest, TypeScript a produkční build. Pro kontrolu PWA po sestavení použij `npm run preview` na localhostu. Na telefonu vyžaduje instalace zabezpečený web. Pro vývoj nepoužívej produkční databázi Kwest.
