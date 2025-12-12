# CV - NextJS Projekt

Toto je převod původního React CV projektu do NextJS s TypeScript.

## Klíčové změny

- **Server-side rendering**: Data se načítají na serveru pomocí asynchronní `getData()` funkce
- **TypeScript**: Všechny komponenty mají správné typy
- **NextJS App Router**: Používá nový App Router místo React Router
- **Serverové komponenty**: Stránky jsou serverové komponenty, které fetchují data
- **Client komponenty**: Interaktivní části (modal, navigace) jsou označeny jako 'use client'

## Struktura

```
/app
  /profile - stránka s profilem
  /projects - seznam projektů
  /project/[projectID] - detail projektu
  page.tsx - hlavní CV stránka
  layout.tsx - root layout
/components - React komponenty (převedené na TypeScript)
/types - TypeScript typy pro data
/public - statické soubory (včetně profile.json)
```

## Spuštění

```bash
npm install
npm run dev
```

Otevřete [http://localhost:3000](http://localhost:3000) v prohlížeči.

## Data

Data se načítají z `/public/profile.json` souboru pomocí fetch API na serveru.
Každá stránka má vlastní asynchronní `getData()` funkci s TypeScript typem návratové hodnoty.
