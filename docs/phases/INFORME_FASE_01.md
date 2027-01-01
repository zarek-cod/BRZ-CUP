# Cierre de la Fase 01 · BRZ CUP 0.1.0

## Alcance y archivos

El monorepo se ejecuta desde la raíz. La portada provisional conserva el logo de BRZ SPORT y muestra la disponibilidad real de la API. `/admin` queda reservado con una pantalla informativa. La fase prepara las bases para los servicios y el diseño de las próximas entregas.

| Ubicación                                                                | Entregable                                                                                                     |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `apps/web/`                                                              | Entradas React/Vite, rutas, layouts, estilos Tailwind, feedback y cliente de disponibilidad.                   |
| `apps/api/`                                                              | App Fetch Hono, adaptador Node, ruta `GET /api/health`, validación de entorno, cabeceras, errores y registros. |
| `packages/contracts/`, `packages/config/`                                | Esquemas y tipos de API, opciones estrictas de TypeScript, reglas ESLint y puertos locales.                    |
| `tests/`, `vitest.config.ts`, `playwright.config.ts`                     | Pruebas de contratos, integración HTTP y comprobaciones de navegador.                                          |
| `.github/workflows/ci.yml`, `.vscode/launch.json`                        | Verificación continua y configuración de vista local.                                                          |
| `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `.node-version` | Scripts de raíz y dependencias fijadas.                                                                        |
| `README.md`, `CHANGELOG.md`, `docs/`                                     | Instrucciones, notas de versión, arquitectura y alcance.                                                       |

La estructura reservada de `supabase/` se mantiene para migraciones y funciones futuras.

## Decisiones técnicas

- Node.js **24.24.0** es la versión LTS fijada y probada. pnpm **10.34.11** mantiene un catálogo único y enlaces entre paquetes. pnpm 12.31.0 falló al abrir el bloqueo del almacén en el entorno restringido de Windows. [Versiones de Node.js](https://nodejs.org/en/about/previous-releases).
- TypeScript **6.0.3** cumple el rango verificado de typescript-eslint **8.79.0**. ESLint **10.17.0** y Prettier **3.10.3** cubren lint y formato. Las versiones directas y el árbol transitivo están fijados en `pnpm-workspace.yaml` y `pnpm-lock.yaml`.
- El frontend usa React **19.3.1**, React Router **8.5.5**, Vite **8.4.6** y Tailwind CSS **4.3.5**. Vite reenvía las peticiones `/api` al backend local mediante proxy de mismo origen.
- La API usa Hono **5.0.7**, su adaptador Node **2.2.0** y Zod **4.6.7**. Rolldown **1.6.0**, usado también por Vite, genera las dos entradas de la API. Se eligió tras un error de lectura de directorios padre de esbuild en el entorno restringido. El módulo Fetch sigue el modelo de entrada de Hono para Workers. [Hono para Cloudflare Workers](https://hono.dev/docs/getting-started/cloudflare-workers).
- Las pruebas usan Vitest **5.1.2** y Playwright **1.66.1**. Los ejemplos de configuración incluyen solo el nombre del entorno y un puerto local. Se conserva el logo original byte por byte.

## Verificación local

| Comprobación                                       | Resultado                                                                                                                                                                            |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm install --frozen-lockfile`                   | Instalación con el lockfile reproducible.                                                                                                                                            |
| `pnpm typecheck`, `pnpm lint`, `pnpm format:check` | Verificación de tipos, lint y formato completados.                                                                                                                                   |
| `pnpm build`                                       | Frontend estático y dos entradas ESM de la API generadas.                                                                                                                            |
| `pnpm test`                                        | 14 pruebas de contratos, configuración y API aprobadas.                                                                                                                              |
| `pnpm test:e2e` con Chrome                         | 9 pruebas aprobadas. Portada sin desbordamiento horizontal en 320, 360, 390, 430, 768, 1280 y 1440 px, control de 44 px, logo visible, consulta real a la API, recuperación y rutas. |
| `GET /api/health`                                  | HTTP 200 tanto en Node local con proxy como al invocar el módulo Fetch compilado.                                                                                                    |
| `pnpm audit --audit-level moderate`                | El registro no reportó vulnerabilidades conocidas en la revisión.                                                                                                                    |
| Revisión Git                                       | Revisión de los archivos del commit inicial en busca de credenciales y archivos de entorno privados.                                                                                 |

Se hicieron explícitos los tipos web requeridos por Zod y los imports `.ts` en TypeScript. En Windows, Playwright completó las aserciones en el sandbox, pero quedó esperando al finalizar los servidores. La repetición fuera del sandbox terminó con código 0.

## Próxima fase

Fase 02 puede partir de las rutas, layouts, estilos y componentes de esta entrega para construir el sistema visual y sus efectos. Supabase, el entorno real de Workers, la autenticación, las inscripciones y el despliegue se verifican en las fases correspondientes. [Guía de ejecución y pruebas](../development/DESARROLLO.md).
