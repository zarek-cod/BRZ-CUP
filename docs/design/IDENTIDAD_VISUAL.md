# Identidad visual — BRZ CUP

## Marca

Nombre web: BRZ CUP. Recurso visual original: apps/web/public/branding/LOGO_BRZ.B.webp (WEBP de 2048 × 1116 con transparencia, proporcionado por el cliente). No modificar su contenido, deformarlo ni sustituirlo. Utilizar contain y un contenedor proporcional; proteger contraste sobre fondos negros o plomo oscuro.

Crédito discreto en footer: Software © 2027 ZAREK DEV · BRZ CUP.

## Paleta

| Token      | Color   | Uso                                                          |
| ---------- | ------- | ------------------------------------------------------------ |
| Primary    | #ED263D | Acentos, acción principal e indicadores seleccionados        |
| Background | #0A0A0C | Fondo principal                                              |
| Surface    | #202127 | Tarjetas y paneles                                           |
| Metal      | #92939D | Detalles metálicos y texto secundario donde supere contraste |
| Text       | #F5F5F7 | Texto principal                                              |
| Deep red   | #860F20 | Gradientes y efectos ambientales                             |

Se pueden incorporar matices auxiliares accesibles para éxito, advertencia y error. Verificar contraste real de texto, estados y botones; no usar exclusivamente rojo para leyendas pequeñas.

## Experiencia pública eSports premium

- En 0.2.0, la composición de escritorio contrapone el titular inclinado y el logo oficial sobre la arena. En móvil, la marca se apila sobre el titular, los accesos ocupan todo el ancho y las inscripciones, los cupos y el contador quedan agrupados debajo.
- Barlow Condensed se sirve localmente en dos estilos latinos. Los textos de lectura y los formularios usan la tipografía del sistema.
- Primer pantallazo móvil: logo, BRZ CUP, estado actual, cupos y acceso a inscripción o consulta.
- Identidad enérgica: líneas diagonales, sutil textura metálica, rojo ambiental, composición con aire y jerarquía clara.
- Partículas pequeñas rojas/plateadas/blancas al fondo, opacidad reducida; sin superponerlas al contenido.
- Formulario por etapas, vista previa PNG, progreso claro, validación contextual, confirmación con código copiable y botón de consulta.
- No añadir carteles o etiquetas decorativas innecesarias, texto falso de competición, datos simulados en producción ni controles sin función.
- Usar tipografía deportiva solo en titulares; fuente sans legible para cuerpo, formularios y administración.

## Ambiente visual de la portada

El escenario ficticio se generó con ImageGen integrado y se convirtió a WebP en [820 px](../../apps/web/public/images/arena-820.webp) y [1600 px](../../apps/web/public/images/arena-1600.webp). El logo oficial se superpone como recurso independiente y conserva su archivo original.

<details>
<summary>Prompt del fondo de arena</summary>

> Use case: photorealistic-natural. Asset type: dark cinematic widescreen background for an eSports tournament hero. Create a fictional empty modern eSports arena during a rehearsal, photographed editorially at low eye level, across the floor. Blackened steel rigging and layered diagonal structural beams, an angular main stage and floor-level LED strips on the right half; strong but tasteful saturated scarlet #ED263D light cutting through stage haze on the right, dim reflected pewter and faint red highlights, solid charcoal shadows. Left third and corners should be nearly black with mostly negative space for large white website type. Right half center should have enough dark quiet space to overlay a separate official white logo in HTML. Dramatic but believable live-event environment, rich blacks, professional limited grayscale and scarlet palette, no magenta, no other colors. Wide landscape composition edge to edge. No logos, no signage, no writing, no people, no watermark, no interface, no sport-specific branding. Depict a neutral fictional arena, not any existing venue.

</details>

## Panel administrativo

- Layout móvil con menú accesible y secciones compactas; escritorio con navegación lateral.
- Tarjetas con estadísticas, listas de equipos buscables, filtros accesibles, ficha detallada y acciones de aprobación/rechazo.
- Tablas densas deben transformarse en tarjetas o vistas adaptadas en celular; proporcionar acceso a todas las acciones.
- Modales de confirmación con foco controlado y mensajes claros. Usar acción destructiva de forma visualmente separada.
- Efectos mucho más contenidos que en la página pública.

## Requisitos mobile-first

- Verificar 320/360/390/430/768/1280/1440 px; ningún overflow horizontal involuntario ni elementos solapados.
- Espaciado suficiente para dedos, objetivos táctiles de 44–48 px, campos legibles, teclado apropiado y botones accesibles.
- Rendimiento: animaciones GPU-friendly, sin recalcular layout en cada frame; limitar partículas en pantallas pequeñas, pausar efectos que no estén visibles, respetar prefers-reduced-motion.
- No obstaculizar interacción: decoración detrás, pointer-events desactivados en capas visuales, sin flashes intensos; contrastes suficientes y foco visible.
- Diseñar para redes móviles lentas, carga progresiva y estados de error y recuperación.

[Portada móvil](capturas/portada-movil.jpg) · [Portada de escritorio](capturas/portada-escritorio.jpg) · [Inscripción móvil](capturas/inscripcion-movil.jpg) · [Panel de escritorio](capturas/panel-escritorio.jpg)
