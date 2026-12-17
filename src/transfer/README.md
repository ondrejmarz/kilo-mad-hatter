# Přenos dat Kilo

Veřejné API poskytuje index.ts. Modul nic neukládá.

- previewTxt(text, exercise, existingEntries) a asynchronní previewFile(blob, exercise, existingEntries) vracejí rows s číslem line od 1, raw a buď error (format/range), nebo value a duplicate. Neplatné UTF-8 odmítne Promise. Prázdné řádky se přeskočí. Shoda výkonu včetně RPE u stejného cviku bez ohledu na datum označí další výskyt.
- confirmTxt(preview, selected, snapshot?, newId?, now?) vrací Entry[] v pořadí zdroje. selected je Set čísel řádků. Chyby se přeskočí, označené duplicity zůstanou. snapshot(line) vrací volitelné date, bodyKg, sex, jinak null. Výchozí ID generuje crypto.randomUUID(), čas je v ms. Při shodném čase zachovejte pořadí pole.
- exportTxt(exercise, entries) vrací text a warning txt-metadata-loss. Před stažením upozorněte na ztrátu datumu, profilu, ID a času vytvoření. exportCsv(entries, exercises) vrací CSV s čárkami a CRLF pro analýzu, rizikové texty prefixuje apostrofem.
- exportJson(data) a parseBackup(text) používají verzi 1. Data obsahují profile (i null, nastavení locale a radar), exercises, weights a entries. Předejte úplný katalog včetně použitých volitelných cviků a rodičů variant. Povinná trojice je implicitní. Neznámá pole v záloze se odmítají. Chyby JSON a validace zachyťte před zápisem.
- previewRestore(text, current) vrací validovaný backup a conflicts. Stejné ID či profil hlásí jako same/different, další váhu ke stejnému dni jako date. Pro uživatelské rozhodnutí zobrazte obě hodnoty podle collection a id. Po výběru ověřte sloučená data přes exportJson před uložením. Přihlášení ani UID se nepřenášejí.

Testy spustíte přes npx.cmd vitest run src/transfer.
