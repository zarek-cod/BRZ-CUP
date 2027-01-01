# Desarrollo local

## Requisitos e instalación

- [Node.js 24.24.0](https://nodejs.org/en/blog/release/v24.24.0), fijado en `.node-version`. Se admite la rama 26 a partir de 26.13.0.
- pnpm 10.34.11, fijado en `package.json`. Instálalo una única vez con `npm install --global pnpm@10.34.11`.

Ejecuta `pnpm install --frozen-lockfile` desde la raíz. Si no puedes instalar pnpm globalmente, usa `npx --yes pnpm@10.34.11` como ejecutable (por ejemplo, `npx --yes pnpm@10.34.11 dev`).

## Ejecutar y previsualizar

| Comando        | Resultado                                                                                              |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| `pnpm dev`     | Web en `http://127.0.0.1:5173` y API en `http://127.0.0.1:8787/api/health`.                            |
| `pnpm build`   | Web compilada en `apps/web/dist` y API empaquetada en `apps/api/dist`.                                 |
| `pnpm preview` | Sirve los artefactos de `pnpm build` con la web en `http://127.0.0.1:4173` y la API en el puerto 8787. |

En Visual Studio Code, mantén `pnpm dev` activo y selecciona **BRZ CUP · Vista local** en **Ejecutar y depurar**. Pulsa **F5** para abrir el navegador integrado. También puedes abrir la URL local con **Browser: Open Integrated Browser** en la paleta de comandos. [Documentación del navegador integrado de Visual Studio Code](https://code.visualstudio.com/docs/debugtest/integrated-browser).

La API responde `{"ok":true,"data":{"status":"ok"}}` cuando está disponible. Este chequeo comprueba el proceso HTTP. La consulta rechaza parámetros y los errores usan `{ "ok": false, "error": { "code": "…", "message": "…" } }`.

## Entorno

Los valores por defecto permiten ejecutar la aplicación sin archivos `.env`.

| Variable       | Valores y alcance                                                                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `APP_ENV`      | `development`, `test` o `production`. El adaptador Node local usa `development` por defecto y el módulo Fetch usa `production` si no recibe un binding. |
| `BRZ_API_PORT` | Puerto entero entre 1 y 65535. El valor por defecto es `8787`. El servidor Node y el proxy de Vite deben usar el mismo puerto.                          |

Para cambiar `APP_ENV` en Node, copia `apps/api/.env.example` a `apps/api/.env`. Para cambiar el puerto de ambos procesos, define `BRZ_API_PORT` en la terminal antes de ejecutar los comandos desde la raíz. También puedes definirlo en ambos archivos `.env` de las aplicaciones a partir de los ejemplos. Playwright lee el puerto del entorno de la terminal. Vite lee `BRZ_API_PORT` en su configuración de servidor y el navegador solo solicita la ruta relativa `/api/health`.

El artefacto Fetch se ubica en `apps/api/dist/index.js` y el adaptador local en `apps/api/dist/node.js`. La configuración futura de infraestructura debe compartir origen entre los activos web y `/api/*`, con fallback al `index.html` para las rutas SPA.

## Verificaciones

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium webkit firefox
pnpm test:e2e
pnpm audit --audit-level moderate
```

Playwright inicia los dos servidores de vista previa. Detén `pnpm dev` antes de las pruebas o ejecuta Playwright con otro puerto de API, por ejemplo `$env:BRZ_API_PORT = '8790'` en PowerShell. GitHub Actions instala los tres navegadores y sus dependencias de Linux.

Usa `pnpm test:e2e --project=webkit` para ejecutar solo WebKit. Con Chrome instalado, puedes usar `$env:BRZ_TEST_BROWSER = 'chrome'` en PowerShell para probar con el Chrome del sistema dentro del proyecto Chromium.
