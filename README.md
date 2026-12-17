# Kilo

Mobilní silový deník v češtině, angličtině a němčině. [Zadání v1](docs/V1.md) · [Výpočty](src/strength/README.md) · [Formáty](src/transfer/README.md) · [Firebase](src/cloud/README.md)

## Spuštění
Node 22.12+ nebo 24 a npm. V kořeni spusť `npm ci`, potom `npm run dev`. Bez konfigurace ukládá aplikace data pouze do localStorage tohoto prohlížeče. Před vymazáním dat nebo změnou režimu stáhni v Profilu zálohu JSON. Mezi režimy se údaje automaticky nepřenášejí.

V Profilu otevři Import a export. Vyber jeden cvik, vlož obsah poznámek nebo načti TXT, zkontroluj výběr řádků a ulož. Datum i váha jsou volitelné. TXT obsahuje výkon, úplná záloha JSON také profil a historii. Obnova sloučí data podle ID, při potvrzení mají konfliktní hodnoty ze zálohy přednost.

## Firebase
Cloud se zapne při sestavení s proměnnou `VITE_FIREBASE_CONFIG` v .env.local. Hodnota je JSON webové konfigurace samostatného Firebase projektu Kilo včetně apiKey, projectId, authDomain a appId. Použij pouze klientskou konfiguraci. Aktivuj anonymní a e-mailové přihlášení a publikuj zkontrolovaná pravidla ze src/cloud/firestore.rules pro příslušnou databázi. Připojení účtu zachová UID. Lokální vývojový emulátor používá demo-kilo bez produkčních údajů.

## Testy
- `npm run verify` spouští Vitest, kontrolu typů a produkční sestavení. Test pravidel bez emulátoru přeskočí.
- `npm run test:mobile` po sestavení spouští Chrome přes Playwright na šířce 320 px. Test používej výhradně s místním nebo emulátorovým sestavením.
- Pro emulátory s Firebase CLI a Javou 21 spusť z kořene následující příkazy. Po testech obnov běžné sestavení.

```sh
npm run build:emulator
firebase emulators:exec --config src/cloud/firebase.json --only firestore,auth --project demo-kilo "npm test && npm run test:mobile"
npm run build
```

## Standardy
[Strength Level](https://strengthlevel.com/strength-standards) · verze sl-2026-12-17. Pro 12 cviků jsou zahrnuty tabulky podle tělesné hmotnosti a pohlaví. Kliky, shyby a dipy hodnotíme podle opakování. Ostatní cviky podle e1RM. Leg press odpovídá variantě sled leg press. Hranice pod jedno opakování je uložena jako nula. Při shodě nulových hranic se přeskočí prázdný interval. Záznamy bez verze zůstávají na první verzi.

## Nasazení
Po nastavení VITE_FIREBASE_CONFIG v .env.local spusť firebase deploy --only firestore:rules,hosting --project kilo-mad-hatter. Před nasazením Firebase Hosting vždy sestaví aplikaci znovu.
