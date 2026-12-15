# Preparazione prova orale NCC – Pietradefusi 2026

Sito statico di studio per la prova orale del concorso per 10 autorizzazioni NCC del Comune di Pietradefusi (prova del 17/12/2026).

Contiene:

- un piano di studio giornaliero dal 6 al 16 dicembre;
- schede sulle 4 materie dell'art. 6 del bando: Codice della strada, Regolamento comunale NCC, territorio e trasporti, inglese, più la normativa nazionale e regionale sugli NCC;
- circa 240 quiz a risposta multipla con spiegazione, domande orali con risposta modello e una simulazione d'esame a tempo (casuale, più 4 simulazioni fisse a tema senza domande in comune).

I progressi vengono salvati solo nel browser (`localStorage`).

**Materiale non ufficiale.** Non è stato realizzato né approvato dal Comune di Pietradefusi. In caso di dubbio valgono i testi ufficiali: bando, Regolamento comunale, L. 21/1992, L.R. Campania 10/2024, D.Lgs. 285/1992.

## Struttura

- `index.html`: la pagina, una single page app senza dipendenze
- `assets/app.js`: navigazione, quiz, piano e simulazione
- `assets/data-*.js`: contenuti, quiz e domande orali per materia
- `assets/data-simulazioni.js`: composizione delle 4 simulazioni a tema (id dei quiz e delle domande orali)
- `assets/style.css`: stile
