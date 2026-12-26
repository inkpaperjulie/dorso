# Dorso

La tua libreria: scansiona il codice a barre dei libri, segui le letture e guarda il tuo anno crescere.

I libri restano nel browser di chi usa la pagina. Per non perderli: Diario, Backup e impostazioni, Scarica backup.

## File

- `index.html`: tutta l'app
- `sw.js`, `manifest.webmanifest`, icone: installazione sulla schermata Home e uso senza rete
- `zxing.min.js`: lettore di codici a barre, [@zxing/library](https://github.com/zxing-js/library) 0.21.3

Dati e copertine: [Open Library](https://openlibrary.org) e, Google Books. Le copertine di Google passano da images.weserv.nl.
Un'eventuale chiave di Google si inserisce dall'app e non va mai scritta in questi file.
