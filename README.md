# Nicolás Andrade — Perfil profesional

Landing bilingüe (ES/EN) de control de proyectos. Stack: React 19, TanStack Start, Tailwind v4. Se despliega en Vercel.

**Sitio:** el deploy de Vercel conectado a esta rama `main`.

## Contenido

Todo el texto, métricas, experiencia, skills y contacto vive en un solo archivo:

- [`src/lib/profile.ts`](src/lib/profile.ts)

Edita ahí y vuelve a desplegar. El retrato y la imagen de compartir están en `public/hero.jpg` y `public/og.jpg`.

## Páginas

| Ruta | Qué es |
| --- | --- |
| `/` | Landing |
| `/cv` | CV para imprimir o guardar en PDF |

## Desarrollo

```bash
npm install
npm run dev
```

```bash
npm run typecheck
npm run build
```

Requiere Node 22.

## Editar

- **Textos e idioma:** `src/lib/profile.ts`
- **Layout y secciones:** `src/components/site/landing.tsx`
- **Tipografía y color:** `src/styles.css`
- **SEO / fonts:** `src/routes/__root.tsx`

El interruptor ES/EN guarda la preferencia en el navegador.

## Deploy

Vercel toma `main` y corre `npm run build` (Vite + Nitro, preset Vercel). No uses GitHub Pages: este repo ya no es un sitio estático.

## Licencia

Uso personal del perfil de Nicolás Andrade Socías.
