# Cheli Studio

Portfolio de **Cheli**, diseñador y desarrollador web en Barcelona. Webs que nacen de la marca: identidad, motion y código, diseñadas y construidas de principio a fin.

**Web en directo:** https://cheli-studio.vercel.app/

## Qué hay

| Sección | Qué cuenta |
|---|---|
| Hero | «Brands you can scroll through», con un «hola» de cristal en 3D y el fondo fluido en WebGL |
| About | Retrato con la firma que se dibuja |
| Web design | Rejilla de webs de marca y un índice con más proyectos |
| Development | Apps y juguetes interactivos que se pueden abrir |
| How I work | Cuatro reglas de trabajo |
| Contacto | La firma de Cheli en cristal 3D y pegatinas de marcas propias (Unta'l, Ongumi) que caen |

## Piezas propias

- **Formas 3D** en `public/shapes/` y `public/img/cheli.svg`: SVG planos que `WebGLBackground.tsx` extruye con bisel y pinta con el material de cristal.
  - `hola.svg` sale de TikTok Sans con `scripts/3d/palabra-a-svg.swift` (CoreText, sin dependencias):
    ```bash
    swift scripts/3d/palabra-a-svg.swift public/fonts/TikTokSans.woff2 hola 900 public/shapes/hola.svg
    ```
  - `cursor.svg` está dibujado a mano; `cheli.svg` es la firma.
- **Pegatinas** en `public/sticker_img/`: rasterizadas desde los SVG de marca de Unta'l y Ongumi.
- **Miniaturas** en `public/work/cheli/`: generadas con `scripts/thumbnails.mjs`.

## Ejecutarla

Necesita Node.js 22.12 o posterior (`nvm use`).

```bash
npm ci
npm run dev
```

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run check:assets` | Comprueba que existe cada archivo de `public/` que cita el código |
| `npm run build` | Tipos y web estática en `dist/` |
| `npm run verify` | Recursos + build; lo ejecuta GitHub Actions |
| `npm run preview` | Sirve la compilación |

Stack: React 19, TypeScript, Vite, Three.js con React Three Fiber, Lenis. Despliegue en Vercel (`sergicd`).

Fuentes: TikTok Sans, Geist Mono y Departure Mono, todas con licencia SIL Open Font License.
