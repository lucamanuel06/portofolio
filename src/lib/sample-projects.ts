import type { Project } from "@/lib/supabase";

// Openbare projectteksten van de site, voor omgevingen zonder database (SAMPLE_PROJECTS=1)
export const sampleProjects: Project[] = [
  {
    id: "11",
    name: "CocktailYourBar API",
    description: `## CocktailYourBar API

**CocktailYourBar API** is de backend van *Cocktail Your Bar*. De API verzorgt authenticatie, data-opslag en alle business logic rondom cocktails, ingrediënten en de persoonlijke bar-inventory per gebruiker.

Op basis van de ingrediënten die je in huis hebt berekent de API welke cocktails je kunt maken en welke ingrediënten nog ontbreken.

### Highlights
- **JWT authentication** (Bearer token) voor protected routes
- CRUD voor **ingredients** en **cocktails**
- **Bar inventory** per user (incl. bulk replace)
- **Can-make** endpoints: welke cocktails zijn maakbaar + welke ingrediënten ontbreken
- Swagger docs beschikbaar op \`GET /docs\`

### Tech stack
- NestJS, TypeScript
- Prisma ORM, PostgreSQL
- Passport-JWT, bcrypt
- Swagger / OpenAPI
- Docker / Coolify
`,
  },
  {
    id: "7",
    name: "Cocktail Your Bar",
    website: "https://cocktailyourbar.com",
    description: `## Cocktail Your Bar — Cocktailyourbar.com

**Cocktail Your Bar** is een webapp waarmee gebruikers cocktails kunnen ontdekken en een persoonlijke “My Bar” inventory kunnen bijhouden. Op basis van ingrediënten die je in huis hebt laat de app zien welke cocktails je direct kunt maken.

### Highlights
- Cocktail catalogus + detailpagina’s
- **My Bar**: ingrediënten toevoegen/verwijderen, zoeken en filteren op categorie
- “**Cocktails you can make**” op basis van je inventory
- Auth flows: **register** en **login**
- Admin dashboard voor cocktails, ingrediënten, gebruikers en homepage-content

### Tech stack
- **Next.js 15** (App Router) + **TypeScript**
- **React 19**
- **Tailwind CSS v4**
- API-integratie voor data + admin acties
- i18n-structuur via een eigen \`I18nProvider\`
`,
  },
];
