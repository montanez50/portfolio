# Portfolio · Pedro Montañez

Landing personal · Ingeniero de Sistemas · Full Stack & Automatización.

🌐 **Live:** _por deployar_

---

## Stack

- **Astro 5** · SSG
- **Tailwind CSS** · estilos
- **astro-icon** (simple-icons + lucide) · íconos
- **TypeScript** · tipado estricto

---

## Desarrollo local

```bash
pnpm install      # instalar dependencias
pnpm dev          # dev server en http://localhost:4321
pnpm build        # build de producción
pnpm preview      # preview del build
```

---

## Estructura

```
src/
├── layouts/
│   └── Layout.astro            # head, meta, fonts, OG
├── components/
│   ├── Nav.astro               # navegación fija + mobile menu
│   ├── Hero.astro              # hero principal con terminal en desktop
│   ├── Terminal.astro          # terminal estilo macOS
│   ├── SectionLabel.astro      # label de sección reusable
│   ├── Servicios.astro         # grid 2x2 de servicios
│   ├── Proyectos.astro         # 6 proyectos principales
│   ├── SideProjects.astro      # 4 side projects
│   ├── Stack.astro             # grid de logos de tecnologías
│   └── Footer.astro            # CTA contacto + footer
├── data/
│   ├── servicios.ts            # servicios ofrecidos
│   ├── proyectos.ts            # proyectos principales
│   ├── sideProjects.ts         # side projects
│   ├── stack.ts                # stack técnico
│   └── social.ts               # links sociales y contacto
└── pages/
    └── index.astro             # composición de la landing
```

---

## Personalización

- **Editar proyectos:** `src/data/proyectos.ts`
- **Editar side projects:** `src/data/sideProjects.ts`
- **Editar stack técnico:** `src/data/stack.ts`
- **Editar servicios:** `src/data/servicios.ts`
- **Editar contactos:** `src/data/social.ts`
- **Editar terminal del hero:** `src/components/Terminal.astro` (array `lines`)
- **Editar colores y tipografía:** `tailwind.config.mjs`

---

## Deploy en Cloudflare Pages

1. Push del repo a GitHub
2. Ir a [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages**
3. **Create application** → **Pages** → **Connect to Git**
4. Seleccionar este repo
5. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `pnpm build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (default)
   - **Node version:** 20 o superior (variable de entorno `NODE_VERSION=20`)
6. **Save and Deploy**

Cloudflare detecta automáticamente el framework y construye en ~1 min.

### Dominio personalizado (opcional)

Después del primer deploy:

1. **Custom domains** en el proyecto de Pages
2. Add custom domain → ingresá el dominio (ej. `pedromontanez.dev`)
3. Cloudflare te indica los DNS records a crear (si el dominio no está en Cloudflare)
4. SSL automático con Let's Encrypt
