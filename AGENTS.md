# Kilo · první paralelní etapa
Přečti docs/V1.md a src/model.ts. Pracuješ ve sdíleném checkoutu. Upravuj pouze svůj adresář včetně testů a krátkého README s veřejným API. Neměň sdílené soubory ani závislosti. Žádné resetování, přesuny větví, commit, push nebo nasazení. Rozhraní exportuj z index.ts. Testuj přes npx.cmd vitest run src/TVŮJ_ADRESÁŘ. Nahlas výsledky a otevřené závislosti.

## A · src/strength
Čisté výpočty e1RM, rekordů, denních agregací, totalu, 90denního okna, cílů a lig s injektovanými verzovanými tabulkami. Datum dnes přebírej jako argument. Testuj hranice, chybějící profil, smazání PR, varianty a příklady ze specifikace. Prověř zdroje pro základní cviky a dolož omezení. Nešiř cizí tabulky bez oprávnění.

## B · src/transfer
Bez UI implementuj parsování, náhled, detekci možných duplicit, potvrzení vybraných řádků, export TXT, bezpečné CSV a verzovaný JSON včetně validace obnovy a hlášení konfliktů. Testuj doslovnou ukázku, desetinné čárky, neplatné řádky, všechny typy, opakovaný import a obousměrný převod.

## C · src/cloud
Firebase modul s předanou konfigurací, Auth, propojení účtu, profil, váhy, cviky a zápisy, offline persistence, stav synchronizace a odhlášení. Připrav firestore.rules a konfiguraci emulátorů uvnitř adresáře. Otestuj dostupnou část bez živé služby, popiš ověření izolace UID a omezení. Žádné produkční přístupy.

## D · src/ui
Vytvoř komponentu KiloApp s typovanými daty a callbacky pro integraci, lokalizaci cs/en/de a vlastní izolované CSS. Mobilní navigace, číselný zápis, seznam a editace, katalog, profil, přehled a grafy dle zadání. Výpočty i cloud dostávej přes props. Žádná ukázková data v produkci. Testuj validaci a úplnost překladů.

## Integrace po dokončení A–D
Koordinátor zkontroluje rozhraní a změny, zapojí moduly v src/main.tsx, doplní dialogy importu a obnovy, konfiguraci a emulátorové testy, ověří npm run verify a scénáře v docs/V1.md. Před vydáním zajistí práva ke standardům a konfiguraci Firebase Kilo.
