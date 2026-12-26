# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, engineering leads and potential clients reviewing Leiver Lazo's work, mostly from Spain and Latin America (Spanish-first, with an English option). They arrive from a CV, GitHub or a referral and want to judge in under a minute whether he can own a product end to end.

## Product Purpose

A personal portfolio that presents Leiver Lazo as a full-stack developer from El Oro, Ecuador who builds complete systems, from database and API to web and mobile clients. Success means the visitor opens a project repository or writes an email.

## Positioning

Four real end-to-end systems shipped by one developer, led by DentixSafe (a multi-tenant dental clinic SaaS with SRI billing, previously Velmac), followed by EUDR shrimp-export traceability (Pristino), a university IT incident and asset platform (UniFix TI) and a three-client pet adoption ecosystem (PetCare). Breadth across TypeScript, NestJS, Next.js, Angular, Ionic, React Native, Flutter, PostgreSQL and MongoDB, deployed on AWS Amplify and Vercel, plus a stated ability to adopt new stacks quickly.

## Operating Context

Visitors scan on desktop and mobile, in light or dark environments, and often switch language. The page is read in one scroll: identity and proof, about, featured projects with source/demo links, stack, additional repositories, and contact.

## Capabilities and Constraints

- Single-page Next.js 16 App Router site with Tailwind CSS v4, Motion and Phosphor icons.
- Spanish / English toggle persisted in localStorage; language defaults from browser locale.
- Light / dark theme persisted in localStorage; theme applied before paint.
- Sections: Hero, About, Featured projects, Skills, Also on GitHub, Scientific publication, Contact, Footer.
- Scientific article listed with DOI: "Ciencia de Datos e Inteligencia de Negocios para Visualización y Pronóstico de la Productividad y Comercialización del Sector Cacaotero Ecuatoriano", Revista Veritas de Difusão Científica 7(2), 283–307 (2026), https://doi.org/10.61616/rvdc.v7i2.1551; co-authored by Leiver Anibal Lazo Chica.
- Featured order: DentixSafe, Pristino, UniFix TI, PetCare. Project facts and live demo links are sourced from `lib/site-config.ts`; covers live in `public/projects/`.
- DentixSafe's source repository is private; its card exposes the live demo at https://dentixsafe.com and a "private source" label instead of a broken repository link.
- Copy lives in `lib/translations.ts`; public repository count is stated as 10.

## Brand Commitments

- Name: Leiver Lazo. Handle: Leiverl. Location: El Oro, Ecuador.
- Bilingual Spanish/English presentation.
- No fabricated testimonials, metrics, employers or project dates.

## Evidence on Hand

- `lib/site-config.ts`: projects, stack, links, email, GitHub, LinkedIn.
- `public/projects/`: `dentixsafe.webp` plus `dentixsafe-ficha.webp`, `dentixsafe-odontograma.webp`, `dentixsafe-facturas.webp`, `pristino.png`, `unifix.webp`, `petcare.webp`.
- Live demos verified on 2026-12-26: dentixsafe.com, pristino-dashboard.amplify.app, unifix-ti.amplify.app, petcare-web.amplify.app, facturacion-frontend-azure.vercel.app.
- `lib/translations.ts`: bilingual product copy.
- No portrait photo, no real testimonials, no project dates or client logos on file.

## Product Principles

- Lead with real, verifiable work rather than decoration or claims.
- Make every project easy to inspect: what it is, how it is built, where the code lives.
- Keep both languages and both themes at equal quality.
- Respect the visitor's attention: fast, readable, keyboard-friendly, reduced-motion safe.

## Accessibility & Inclusion

- Visible keyboard focus, semantic landmarks and headings, descriptive link labels, reduced-motion support, WCAG AA contrast in both themes.
- Inferred from repository conventions; not separately confirmed by the owner.
