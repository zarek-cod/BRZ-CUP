# Componentes de BRZ CUP

Los tokens CSS de color, tipografía, espacios, bordes, sombras, tiempos y elevación están en `apps/web/src/styles/tokens.css`. Las capas de página y los estados respetan los mismos objetivos táctiles de 44 a 48 px. Los controles usan elementos HTML nativos para navegación y foco.

| Ubicación en `apps/web/src`        | Componentes y uso                                                                                                                                                                                           |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `components/ui`                    | `Button` y `ButtonLink` con variantes primaria, secundaria, discreta y destructiva. `Card`, `Badge` por tono, `BrandLogo`, `BrandLink`, `PageHeading`, `ProgressBar`, `Countdown`, `DataTable` y `Tooltip`. |
| `components/forms`                 | `TextField`, `SelectField` y `FileField` comparten etiquetas y textos de ayuda asociados. En la inscripción, la consulta y el login, los campos expresan la indisponibilidad mediante `disabled`.           |
| `components/dialogs`               | `Modal` y `ConfirmDialog` usan `dialog` nativo, cierre con Escape y foco explícito de retorno si el flujo lo requiere. En esta fase el diálogo restablece la preferencia local de efectos.                  |
| `components/feedback`              | `Alert`, `Toast`, `EmptyState`, `LoadingIndicator`, `PageSkeleton` y `AppErrorBoundary`. `ApiAvailability` conserva el chequeo y recuperación HTTP de la Fase 01.                                           |
| `components/navigation`, `layouts` | Menú desplegable con `details`, navegación principal, navegación administrativa, enlace de salto, pie y layouts independientes.                                                                             |

## Integración en pantalla

- `Countdown` recibe un instante en milisegundos o `null`. Muestra días, horas, minutos y segundos y detiene el temporizador al llegar a cero. La portada informa «Fecha por anunciar» hasta que se confirme un instante.
- `RegistrationSteps` permite recorrer equipo y logo, jugadores, contacto y revisión. Los componentes de entrada se reutilizarán cuando se habilite la inscripción.
- `TeamsPreview` documenta el patrón de estadísticas, tabla, búsqueda, filtros y estados vacíos. Los filtros de esta fase cambian la presentación de la vista vacía.
- `VisualPreferences` permite movimiento completo, reducido o desactivado. El usuario puede reducirlo desde el sitio público o elegir un nivel en el panel. El ajuste del sistema prevalece sobre el nivel completo.

## Efectos

| Módulo                                       | Comportamiento                                                                                                                                                                                                                                  |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `effects/ambient` y `effects/glow`           | Fondo responsivo, iluminación, gradientes móviles, diagonales y destellos metálicos estáticos o animados según el modo.                                                                                                                         |
| `effects/particles`                          | Canvas diferido en reposo, 15 partículas en móvil y 42 en pantallas anchas. La configuración limita la frecuencia a 28 cuadros por segundo y la relación de píxeles a 1.5. El canvas se desmonta al salir del encuadre o pasar a segundo plano. |
| `effects/transitions` y `styles/effects.css` | Entrada del logo, apariencia suave de secciones, cambio de rutas, esqueletos, indicadores de carga y microinteracciones. El contenido permanece visible sin APIs de observación o animación.                                                    |

Las APIs visuales reciben mejoras progresivas. Con Canvas indisponible se mantiene el fondo, con `IntersectionObserver` indisponible se omiten las animaciones que requieren visibilidad y con `requestIdleCallback` indisponible la carga diferida usa temporizador. Los niveles reducido y desactivado omiten el movimiento ambiental.
