# Spaceflight News

Applicazione web dedicata alle ultime notizie sui voli spaziali, sviluppata con **React**, **TypeScript**, **Redux**, **React Router** e **React Bootstrap**.

## Funzionalità principali

- **Home & Ricerca (`Home`)**:
  - Visualizza gli articoli più recenti recuperati dall'API (`limit=12`) e mostra il conteggio totale degli articoli disponibili.
  - Barra di ricerca testuale con invio tramite tasto `Invio` (`?search=...`) e pulsante rapido per cancellare la query (`×`).
  - Gestione degli stati di caricamento (`Spinner`) e di errore (`Alert`).
- **Card articolo (`ArticleCard`)**:
  - Griglia responsive (`xs={12}`, `md={6}`, `lg={4}`) con effetto hover.
  - Mostra immagine di copertina, titolo, fonte, data/ora formattata in italiano (`it-IT`) e anteprima del contenuto.
  - Pulsanti rapidi per aprire il dettaglio (**Leggi**) o aggiungere/rimuovere l'articolo dai preferiti (**Salva** / **Salvata**).
- **Dettaglio articolo (`ArticleDetail`)**:
  - Recupera dinamicamente il singolo articolo tramite parametro `:id`.
  - Mostra immagine a tutta larghezza, titolo, autore (con fallback sul nome del sito), fonte, data di pubblicazione e riassunto.
  - Include il link esterno per leggere l'articolo originale in una nuova scheda e il pulsante per salvare/rimuovere l'articolo.
- **Notizie salvate (`SavedArticles`)**:
  - Elenco degli articoli salvati nello stato globale Redux con contatore dinamico (`1 notizia` / `n notizie`).
  - Link diretto al dettaglio di ogni articolo e pulsante **Elimina** per rimuoverlo dalla lista.
- **Navbar dinamica (`MyNavbar`)**:
  - Barra di navigazione in tema scuro con contatore in tempo reale degli articoli salvati (`Salvate (n)`).

## Tecnologie utilizzate

- **React** + **TypeScript**
- **Redux** (`react-redux`) per la gestione globale degli articoli salvati (`savedSlice`)
- **React Router** per la navigazione client-side (`/`, `/article/:id`, `/saved`)
- **React Bootstrap** & **Bootstrap 5** per componenti UI e layout responsive
- **CSS3** personalizzato (`App.css`)

## Struttura del progetto

```text
src/
├── api.ts
├── components/
│   ├── common/
│   │   └── MyNavbar.tsx
│   ├── ArticleCard.tsx
│   ├── ArticleDetail.tsx
│   ├── Home.tsx
│   └── SavedArticles.tsx
├── redux/
│   ├── hooks.ts
│   ├── savedSlice.ts
│   └── store.ts
├── types/
│   └── news.ts
├── App.css
├── App.tsx
└── main.tsx
