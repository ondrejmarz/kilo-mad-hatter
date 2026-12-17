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

## Před vydáním
Produkční tabulky lig zatím chybějí. Bez ověřených standardů zůstane radar bez ligových bodů. Výpočty e1RM, osobní rekordy, total a vlastní cíle fungují samostatně. Katalog v src/integration.ts přijímá verzované standardy. Při doplnění tabulek připni verzi také importovaným zápisům a stanov pravidla pro starší data. Otestuj instalaci, offline restart, přihlašování a zálohu na skutečných telefonech iOS a Android. Produkční PWA vyžaduje HTTPS.
