# BRZ CUP

Plataforma para inscripción y administración de torneos eSports. La versión **0.1.0** entrega la base técnica y una portada provisional que comprueba la disponibilidad de la API.

## Iniciar en local

Con [Node.js 24.24.0](https://nodejs.org/en/blog/release/v24.24.0), ejecuta desde la raíz:

```sh
npm install --global pnpm@10.34.11
pnpm install --frozen-lockfile
pnpm dev
```

- Web en <http://127.0.0.1:5173/>.
- API en <http://127.0.0.1:8787/api/health>.
- En Visual Studio Code, con `pnpm dev` en ejecución, selecciona **BRZ CUP · Vista local** en **Ejecutar y depurar** y pulsa **F5**.

Consulta la [guía de desarrollo](docs/development/DESARROLLO.md) para configurar el entorno y ejecutar las pruebas o la vista previa compilada. La [arquitectura](docs/architecture/ARQUITECTURA.md), el [informe de cierre](docs/phases/INFORME_FASE_01.md) y la [hoja de ruta](docs/phases/HOJA_DE_RUTA.md) documentan el alcance de cada fase.

## Marca y autoría

El [logo original](apps/web/public/branding/LOGO_BRZ.B.webp) corresponde a BRZ SPORT.

Software © 2027 ZAREK DEV · BRZ CUP
