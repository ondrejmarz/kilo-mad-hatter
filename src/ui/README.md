# KiloApp

Z index.ts importujte KiloApp, typ KiloProps a language(navigator.language).
Při změně UID komponentu znovu připojte přes key={uid}. Vložte ji přímo do kořene aplikace. Světlý a tmavý režim sledují systém.

- today je místní YYYY-MM-DD. Pro nový profil nastavte locale přes language, radar podle core. exercises obsahuje i povinné, volitelné a archivované cviky. archived je seznam ID skrytých z nového zápisu. Volitelné cviky lze takto vypnout už při inicializaci.
- onChange dostává diskriminovanou unii podle type. U entry a exercise chybějící id znamená vytvoření, jinak nahrazení (vynechaný goal ruší cíl). ID a createdAt přidává adaptér. Editace zachová původní snímek profilu. Archivace vyžaduje samostatnou perzistenci. Callback dokončete po místním přijetí změny i offline, při chybě vyhoďte výjimku. Vraťte aktualizované props a stav synchronizace.
- onOpen otevírá externí dialog účtu nebo přenosu. Přihlášení, propojení, reset hesla, odhlášení a import/export řeší integrace.
- stats dodává výpočtový adaptér pro aktuální locale. best je nejlepší historická liga, total odhad v kg, missing ID chybějících cviků, activity počty sérií podle data. entries podle ID obsahuje league včetně postupu nebo důvodu nedostupnosti, low pro nižší přesnost a případně status.
- exercises ve stats podle ID obsahuje best a current (90 dní) s lokalizovaným label a radius 0–1, Elite = 1. Neznámé body vynechte. percent je procento cíle (100 = splněno), daily vzestupná denní maxima e1RM v kg, records lokalizované řádky rekordů včetně jednotek, reason vysvětlení chybějící ligy.

Spuštění testů z kořene: npx.cmd vitest run src/ui. Pokrývají číselné vstupy, slovník a serverové vykreslení přehledu. Mobilní prohlížeče, čtečku a offline scénáře ověřte po integraci.
