# Firebase pro Kilo

V prohlížeči volejte jednou mimo React render `createCloud(firebaseOptions, publish, emulator = false)`. Pro lokální test předejte projekt demo-kilo, apiKey demo a true. Funkce publish dostává celý State. Při změně UID zahoďte také formuláře a odvozená data UI. Při ukončení zavolejte dispose().

- Obnovení Auth předchází automatickému anonymnímu přihlášení. Po chybě lze opakovat start(). Po logout() použijte login(email,password) nebo anonymous(). Nové načtení bez relace opět zakládá anonymní účet.
- link(uid,email,password) zachová UID. Kolizi předejte uživateli, účty se neslučují. resetPassword(email) spouští obnovu. Před odhlášením či přepnutím anonymního uživatele varujte před ztrátou přístupu. Změny účtu čekají na potvrzení zápisů, offline mohou čekat až do připojení.
- profile(uid,profile), save(uid,kind,row), remove(uid,kind,id). Kind je entries, exercises nebo weights. Předávejte UID z okamžiku otevření formuláře a stabilní ID i při opakování. Dokument se nahrazuje celý. Smazání cviku nemaže historii.
- data obsahují profil nebo null a tři neseřazená pole. status dle kolekce či profile rozlišuje cached, pending, confirmed a failed. Cached neznamená jistý výpadek sítě. writes a errors používají cestu /entries/id apod., pro profil prázdný řetězec. Chyby odběrů jsou pod názvem kolekce nebo profile, přihlášení pod auth. Zachyťte i odmítnuté Promise. Offline neblokujte UI čekáním na Promise zápisu, aktualizujte ho ze snapshotů.

## Testy

Z kořene spusťte `npx.cmd vitest run src/cloud`. V src/cloud s Firebase CLI a Javou 21 spusťte také

```
firebase.cmd emulators:exec --only firestore,auth --project demo-kilo "npx.cmd vitest run emulator.test.ts"
```

Dva samostatné klienty testují vlastní zápis a čtení všech cest, zákaz cizího čtení, zápisu a mazání, neplatná data, výpadek v paměti, propojení a kolizi. Test používá čerstvé emulátory.

## Před vydáním

Koordinátor doplní konfiguraci Kilo, poskytovatele Auth a PWA cache aplikace. Na iOS a Androidu načtěte online, odpojte síť, upravte záznam, zavřete aplikaci, otevřete offline a po připojení ověřte jediný dokument na druhém zařízení. Zopakujte s odmítnutým zápisem a přepnutím UID ve dvou kartách.

IndexedDB je sdílená v rámci originu a odhlášení ji fyzicky nemaže. Používejte na důvěryhodném zařízení. Při nedostupné persistenci SDK může přejít do paměti. Po restartu zůstává stav snapshotů, historie Promise a jednotlivých chyb se neukládá. Pravidla kontrolují formát data, nikoli délku konkrétního měsíce, typ prvních tří os radaru a kladnou váhu u základní trojice. Soulad s režimem vlastního cviku ověřte v aplikaci. Sdílený model zatím nemá archivaci ani verzi standardu.
