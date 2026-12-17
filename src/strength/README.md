# Síla a ligy

Import z ./strength. Vstupy jsou validované záznamy podle režimu cviku, unikátní ID a místní datum today ve formátu YYYY-MM-DD. Po editaci nebo smazání volej výpočet nad aktuálním seznamem.

- estimate(kg, reps, rpe?) vrací n, e1rm a lowAccuracy.
- rank(value, thresholds) přijímá pět přísně rostoucích prahů. progress je podíl aktuálního stupně, remaining zbývající výkon. radar je 0–1, Beginner začíná na 0,2. Pod prvním kladným prahem je poloha úměrná výkonu.
- evaluateEntry(mode, entry, catalog?) vrací Rating nebo klíč důvodu nedostupnosti. U opakování zaokrouhli cílový práh pro zobrazení nahoru.
- summarize(exercise, entries, today, catalog?) vrací best (e1RM, čistá opakování, přidané kg se znaménkem, sekundy či metry), goalPercent bez omezení na 100 %, heaviest, byReps, dailyVolume, chronologické days, ratings podle ID a nejlepší history a form. Objem počítáme jen pro činku. Pro dopomoc je cílová metrika přidaná váha, procento tedy může být záporné.
- overview(exercises, entries, today, catalog?) zahrnuje summaries podle ID, globální history a form, activity podle data, estimatedTotal a missing. Předej i archivované cviky. Pro osy použij history?.radar a form?.radar, chybějící hodnoty ponech jako mezery.

## Integrace standardů

Catalog.tables musí obsahovat pouze schválené tabulky s uvedeným zdrojem, unikátní podle cviku, pohlaví, metriky a verze. Řádky seřaď vzestupně podle unikátní tělesné hmotnosti v kg. Metriky jsou e1rmKg, reps a addedKg (přidaná hmotnost, nikoli součet s tělem). Čas a vzdálenost jsou bez lig. Catalog.versionFor(entry) musí vrátit uloženou verzi při zápisu. Entry zatím nemá pole pro verzi, integrace musí zajistit její uchování i při záloze a obnově. Bez verze nepoužívej aktuální tabulku.

[Benč](https://strengthlevel.com/strength-standards/bench-press/kg), [dřep](https://strengthlevel.com/strength-standards/squat/kg) a [mrtvý tah](https://strengthlevel.com/strength-standards/deadlift/kg) mají na Strength Level standardy 1RM v kg podle pohlaví a tělesné hmotnosti. [Podmínky](https://strengthlevel.com/terms-and-conditions) omezují systematické stahování, ukládání a kopírování. Souhlas s distribucí ani stabilní verze nejsou doložené. Produkční data nejsou součástí modulu. Před vydáním zajisti oprávnění a neměnné verze nebo jiný licencovaný zdroj.
