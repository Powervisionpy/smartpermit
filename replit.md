# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── tramix-landing/     # Tramix landing page (React + Vite, static)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `artifacts/tramix-landing` (`@workspace/tramix-landing`)

**Smartpermit** platform — landing page + app screens for AI-powered construction permit management targeting LATAM (Paraguay, Mexico, Colombia). Brand name: **Smartpermit** (renamed from Tramix).

- **Stack**: React + Vite + Tailwind CSS + shadcn/ui + Framer Motion + Lucide React + Wouter (routing) + Leaflet/react-leaflet (maps)
- **Type**: Static frontend only — no backend, no database
- **Design**: ClickUp-inspired SaaS style — white background (#FFFFFF) + purple accent (#7B68EE) + gradient text (purple→pink→blue) + dark buttons (#202020, rounded-[15px]), glassmorphism cards (backdrop-blur), Plus Jakarta Sans + Inter fonts, fade-in scroll animations via Framer Motion
- **All copy in Spanish**
- **Routes**:
  - `/login` — Login page (`src/pages/Login.tsx`): Split layout (left: brand panel with gradient + 3-step overview, right: login form). Email + password fields with icons, show/hide password toggle, "¿Olvidaste tu contraseña?" link, Google login button, link to registro. Submits → redirects to /dashboard.
  - `/registro` — Registration page (`src/pages/Registro.tsx`): Split layout (left: brand panel with gradient text + 3 feature items + testimonial card from Arq. Carlos Ramírez, right: registration form). Fields: nombre*, email*, tipo de usuario* (radio group: Arquitecto independiente/Estudio de arquitectura/Constructora/Gestor de trámites), teléfono, empresa, contraseña* (with strength meter), confirmar contraseña*. Terms checkbox required. Link to login.
  - `/` — Landing page (`src/pages/Landing.tsx`): Hero with video, Social Proof, Problem, "¿Por qué Smartpermit?" section, How It Works, Pricing, FAQ, CTA, Footer. "Iniciar sesión" → /login, "Empezar gratis" → /registro
  - `/dashboard` — Dashboard (`src/pages/Dashboard.tsx`): 4 metric cards (Proyectos activos, Aprobados este mes, Tasa de aprobación with progress bar, Proyectos completados). Table with 8-state system (Borrador, En preparación, Listo para presentar, Presentado, En trámite, Observado, Aprobado, Rechazado) and contextual action buttons. "Requieren acción" panel with actionable project items. "Alertas recientes" panel with 5 alert types (vencimiento, inactividad, sin_actualizar, slot, regulación).
  - `/nuevo-permiso` — New Permit wizard (`src/pages/NuevoPermiso.tsx`): 3-step wizard (Datos del proyecto → Documentos requeridos → Resumen del expediente). Step 1 has project type dropdown with emojis (5 types), tipo de obra radio buttons, "Uso actual del inmueble" radio-style cards (4 options: baldío/mantener/demoler parcial/demoler total), conditional rubro field for commercial, superficie chips (PCI warnings), "Número de padrón catastral" field with info tooltip, "Matrícula CAP del arquitecto responsable" with real-time AI validation chip (green vigente/red vencida), address autocomplete, conditional pisos visibility, Leaflet map. Step 2 has redesigned document flow: 6-state doc items (pending/uploading/analyzing/approved/warning/error) with individual upload+analysis, "Generar con IA" for Memoria descriptiva, "Pre-llenar formulario" SATI modal with editable fields, cross-analysis button (requires 2+ uploads) showing result panel, expandable "Cómo resolverlo" for warnings, "Reemplazar" for approved docs, unified doc list (base+additional). Step 3 renamed "Resumen del expediente": all project data (padrón, uso, matrícula CAP with —), AI recommendations panel, 3-level warnings (critical/pending/complete), download modal with checkboxes (checklist/memoria/SATI/zip), approval probability based on approved count, clarification note about manual municipal presentation.
  - `/proyecto/:id` — Project Documents (`src/pages/ProjectDocuments.tsx`): 5-section page: (1) Project header with name, municipality/type badges, circular score indicator (60%), semáforo status, "Analizar proyecto" and "Re-analizar" buttons. (2) Document checklist with 8 docs in 4 states (ok/warning/error/pending), upload/replace buttons with file input, expiration badges, error/warning notes. (3) AI analysis results with critical errors (red), warnings (amber), numbered priority recommendations, estimated remediation time. (4) Collapsible analysis history with score progression and resolved/new counts. (5) Fixed bottom action bar with "Descargar checklist PDF", "Descargar expediente completo", and "Compartir con cliente" (clipboard toast). Dashboard "Ver documentos" button navigates here for en_preparacion/observado permits.
  - `/servicios-basicos` — Servicios Básicos (`src/pages/ServiciosBasicos.tsx`): 3-step wizard for ANDE (electricity) and ESSAP (water) connection services. Step 1: titular, dirección, tipo de propiedad (Residencial/Comercial/Industrial), service selection checkboxes with pricing (Gs. 500.000 each), combined discount badge (Gs. 800.000, save Gs. 200.000). Step 2: dynamic document checklist per service (5 docs ANDE, 3 docs ESSAP) with upload toggles, info note about no municipal permit required. Step 3: full summary with services, pricing breakdown, organism costs (ESSAP Gs. 1.155.522), time estimates; confirm → toast → redirect to /seguimiento.
  - `/seguimiento` — Mis Trámites (`src/pages/Seguimiento.tsx`): Card-based layout with 3 summary metrics (Requieren atención, Listos para presentar, En preparación). Pill-style tabs (Activos/Historial). Each card shows a kind badge: blue "Permiso" for municipal permits, green "Servicio" for ANDE/ESSAP services. Activos: priority-sorted project cards with colored left border, contextual alert banners (orange for observado, green for listo), doc progress dots, creation dates, context-aware CTA buttons. Historial: cards with date ranges, "Ver detalle" and delete. Detail view: status-colored top bar, timeline with steps, observations panel for "Observado" with AI suggestions, approval modal with date/resolution, next actions panel, documents list.
  - `/configuracion` — Configuración (`src/pages/Configuracion.tsx`): 6-tab settings page (Mi Perfil, Empresa, Notificaciones, Seguridad, Plan y Facturación, Equipo). Left sidebar tab navigation. Mi Perfil: avatar, personal info form (nombre, matrícula CAP, email, teléfono, especialidad, municipio), save with toast. Empresa: datos del estudio (RUC, dirección), municipios habilitados as tag chips. Notificaciones: toggle matrix (Email/Push) for 4 notification types. Seguridad: password change form, active sessions list with close action. Plan: Premium plan card, billing history with download. Equipo: member list with roles, invite button.
- **Sidebar nav**: Dashboard, Nuevo Permiso, Servicios básicos, Mis Trámites, Configuración (5 items)
- **Shared layout**: `src/components/AppLayout.tsx` — sidebar navigation + top bar used by all app screens
- Served at root path `/`
- `pnpm --filter @workspace/tramix-landing run dev` — run the dev server

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
