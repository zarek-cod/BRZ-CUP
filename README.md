# BRZ CUP

Plataforma para inscripción y administración de torneos eSports. **BRZ CUP 0.2.0** incorpora la identidad visual de BRZ SPORT, la portada mobile-first, la vista previa de inscripción en cuatro etapas, consulta, reglamento y panel del organizador.

[Captura móvil](docs/design/capturas/portada-movil.jpg) · [Captura de escritorio](docs/design/capturas/portada-escritorio.jpg) · [Informe de la Fase 02](docs/phases/INFORME_FASE_02.md)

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

Consulta la [guía de desarrollo](docs/development/DESARROLLO.md), la [arquitectura](docs/architecture/ARQUITECTURA.md), el [sistema de componentes](docs/design/COMPONENTES.md) y la [hoja de ruta](docs/phases/HOJA_DE_RUTA.md).

Las fichas del torneo reflejan el estado actual de información pendiente. Los formularios de inscripción, consulta y acceso administrativo son vistas previas que mantienen los campos y el envío deshabilitados.

## Marca y autoría

El [logo original](apps/web/public/branding/LOGO_BRZ.B.webp) corresponde a BRZ SPORT.

Software © 2027 ZAREK DEV · BRZ CUP
