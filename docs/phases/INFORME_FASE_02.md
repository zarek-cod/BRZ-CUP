# Cierre de la Fase 02 · BRZ CUP 0.2.0

## Entrega para revisión

La portada presenta el logo oficial de BRZ SPORT, la arena eSports, accesos a inscripción y consulta, requisitos, reglamento y contacto. Estado, cupos y fecha se muestran como pendientes de confirmación. El contador admite un instante futuro y muestra el estado «Fecha por anunciar» en esta entrega.

| Ruta           | Alcance                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| `/`            | Portada, información del torneo y estado real de la API en el pie de página.                             |
| `/inscripcion` | Cuatro etapas navegables con previsualización de campos y envío deshabilitado.                           |
| `/consulta`    | Vista de entrada y ayuda para el código de consulta.                                                     |
| `/reglamento`  | Lugar de publicación del reglamento y acceso a requisitos previstos.                                     |
| `/admin/login` | Vista de acceso administrativo pendiente de autenticación.                                               |
| `/admin`       | Layout administrativo, estadísticas sin datos, tabla, búsqueda, filtros y preferencias visuales locales. |
| Otras          | Página no encontrada con regreso al inicio.                                                              |

El [catálogo de componentes](../design/COMPONENTES.md) y la [arquitectura](../architecture/ARQUITECTURA.md) documentan los límites. El código para revisión está en la [rama de Fase 02](https://github.com/zarek-cod/BRZ-CUP/tree/fase-02/identidad-visual), a partir de `cf7a085`.

## Efectos y dependencias

- Canvas ambiental de partículas rojas, blancas y plateadas con densidad móvil reducida. Se carga bajo demanda y se desmonta cuando la portada queda fuera de vista o la pestaña está oculta.
- Diagonales, brillo metálico, iluminación roja, gradientes, entrada del logo, transiciones de rutas, aparición al desplazarse y microinteracciones mediante CSS. Los controles de apariencia respetan `prefers-reduced-motion`.
- Se evaluaron Motion **15.1.0** y tsParticles **4.6.0**. Las necesidades de esta fase quedan cubiertas con CSS, observadores y un canvas diferido que pesa **0.90 kB gzip**. [Motion LazyMotion](https://motion.dev/docs/react-lazy-motion) · [tsParticles Slim](https://particles.js.org/guide/bundles-slim).
- Nuevas dependencias directas: `lucide-react` **1.98.0** (ISC) para iconos, `@fontsource/barlow-condensed` **6.0.2** (OFL-1.1) para titulares y `@axe-core/playwright` **4.14.1** (MPL-2.0) para pruebas. Zod Mini utiliza la dependencia Zod **4.6.7** de la fase precedente.
- [Identidad visual, origen y prompt del fondo de arena](../design/IDENTIDAD_VISUAL.md). El logo oficial mantuvo el mismo SHA-256 que en la Fase 01.

## Tamaño de producción

Medido con Vite **8.4.6** y el mismo modo de compilación que la Fase 01. Los valores de JavaScript y CSS corresponden a los archivos iniciales, sin sumar las rutas diferidas.

| Recurso                 |        Fase 01 |                         Fase 02 |
| ----------------------- | -------------: | ------------------------------: |
| JavaScript inicial      |      338.56 kB |                       297.95 kB |
| JavaScript inicial gzip |      104.86 kB |                        95.50 kB |
| CSS inicial / gzip      | 5.60 / 1.90 kB |                 32.75 / 8.09 kB |
| Fuentes locales WOFF2   |              — |                22.38 + 23.68 kB |
| Fondo WebP responsivo   |              — | 18.33 kB móvil o 51.50 kB ancho |

El JavaScript inicial se redujo **40.61 kB** y **9.36 kB gzip**. Los estilos, la tipografía y la imagen añaden peso total de descarga. El navegador elige una variante del fondo y reutiliza los recursos almacenados al navegar.

## Comprobaciones

| Comando o comprobación                                                                             | Resultado local                                                                                                                              |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm typecheck`, `pnpm lint`, `pnpm format:check` | Instalación reproducible, compilación, tipos, lint y formato correctos.                                                                      |
| `pnpm test`                                                                                        | 16 aprobadas, incluidas las 14 pruebas unitarias e integración de Fase 01 y dos nuevas del contador.                                         |
| `pnpm test:e2e --workers=3`                                                                        | 70 aprobadas. Dos exclusiones previstas corresponden al escenario iPhone, que se ejecuta únicamente con WebKit.                              |
| Matriz responsive                                                                                  | Portada a 320, 360, 375, 390, 430, 768, 1024, 1280 y 1440 px. Siete vistas verificadas también a 320, 844 horizontal y 1440 px.              |
| Accesibilidad                                                                                      | Axe en las siete vistas por motor. Pruebas de navegación por teclado, restauración de foco en diálogo, zonas táctiles y movimiento reducido. |
| HTTP                                                                                               | Comprobación real por proxy en Chromium, WebKit y Firefox. También funciona sin `AbortSignal.any` ni `AbortSignal.timeout`.                  |

La base de 23 pruebas de Fase 01 conserva las 14 pruebas de contratos, configuración e integración. Las comprobaciones de navegador se adaptaron a la nueva portada y al pie con navegación, manteniendo cobertura del logo, crédito, ancho, tamaño táctil, estados de disponibilidad, recuperación y rutas.

En revisión se corrigieron la restauración del foco al cerrar el diálogo en WebKit, el selector de archivo en español y el ajuste de las acciones del hero en anchos intermedios. Un servidor Vite anterior retenía la hoja de estilos de la fase previa y se reinició. La revisión validó los artefactos compilados y la vista local actual.

Compatibilidad comprobada con los motores de Playwright en Windows, incluida la emulación de iPhone en horizontal con WebKit. Las comprobaciones móviles usaron emulación de navegador.

## Capturas reales

| Vista                                      | Captura                                                                  |
| ------------------------------------------ | ------------------------------------------------------------------------ |
| Portada de escritorio · Chrome, 1440 × 900 | [Abrir portada de escritorio](../design/capturas/portada-escritorio.jpg) |
| Portada móvil · WebKit, 390 × 844          | [Abrir portada móvil](../design/capturas/portada-movil.jpg)              |
| Inscripción móvil · WebKit, 390 × 844      | [Abrir inscripción móvil](../design/capturas/inscripcion-movil.jpg)      |
| Panel de escritorio · Chrome, 1440 × 900   | [Abrir panel de escritorio](../design/capturas/panel-escritorio.jpg)     |

Los tamaños de la tabla indican el viewport. Las imágenes registran la página completa.

## Vista previa y alcance pendiente

En la raíz, ejecuta `pnpm install --frozen-lockfile` y `pnpm dev`. En Visual Studio Code, selecciona **BRZ CUP · Vista local** en **Ejecutar y depurar** y pulsa **F5**. La web usa [127.0.0.1:5173](http://127.0.0.1:5173/). [Guía de ejecución y pruebas](../development/DESARROLLO.md).

El modelo de datos y el almacenamiento corresponden a la Fase 03. La autenticación, el envío de inscripciones, la consulta real y las operaciones administrativas siguen la [hoja de ruta](HOJA_DE_RUTA.md). Las fechas, la capacidad, el reglamento y el contacto requieren información del organizador.
