# Hoja de ruta BRZ CUP

Cada fase requiere revisión y pruebas reales, sin avanzar automáticamente a la siguiente.

| Fase | Versión objetivo | Entregable y criterio de cierre |
|---|---|---|
| 01 | 0.1.0 | Fundamentos del monorepo, TypeScript estricto, herramientas, documentación, check de tipos, lint, compilación y pruebas base. |
| 02 | 0.2.0 | Sistema visual BRZ CUP, logo, rutas/base de UI y efectos modulares mobile-first; revisión en múltiples anchos. |
| 03 | 0.3.0 | Modelo PostgreSQL, migraciones, políticas, almacenamiento y reglas atómicas de cupos/duplicados; pruebas de datos. |
| 04 | 0.4.0 | Login administrativo, roles, sesiones, recuperación y verificación de endpoints protegidos; sin registro público. |
| 05 | 0.5.0 | Formulario real en etapas: datos de equipo, logo PNG, 4 titulares, hasta 2 suplentes (según regla), contacto y consentimiento; verificaciones de fecha/cupo y reintentos. |
| 06 | 0.6.0 | Código criptográficamente seguro de consulta; estados y motivos, rechazo que exige comentario, correcciones y protección contra enumeración. |
| 07 | 0.7.0 | Dashboard real, torneos, cupos, fechas, aprobación/rechazo, edición autorizada, filtros, WhatsApp, ajustes visuales. |
| 08 | 0.8.0 | Exportación Excel, respaldos y limpieza controlada de registros/logos, confirmación destructiva, pruebas de recuperación y reintentos. |
| 09 | 0.9.0 | Auditoría, concurrencia último cupo, autorización, entradas inválidas y maliciosas, E2E móvil/escritorio, rendimiento/accesibilidad. |
| 10 | 1.0.0 | Publicación autorizada, credenciales/configuración seguras, HTTPS, pruebas reales de producción, manual y cierre. |

## Alcance funcional inicial

- Página pública responsive con información de torneo, orientación, requisitos, inscripciones y seguimiento por código.
- Organizador puede programar apertura/cierre (fecha y hora), configurar máximo de equipos, pausar, cerrar o reabrir según las reglas del torneo.
- Equipo registra nombre, TAG, logo PNG, capitán, WhatsApp con código de país, contacto alternativo opcional y L1–L4 con dos suplentes configurables. Nick e ID de cada jugador.
- El logo participante es PNG real y válido; tamaño inicial máximo 1 MB, dimensiones acotadas y optimización conservando formato/transparencia. Rechazar otros formatos incluso si se renombra la extensión.
- El envío válido entrega código único de consulta. El administrador revisa; cuando rechaza, el comentario visible al capitán es obligatorio. Requiere corrección es un estado adicional con flujo controlado.
- El organizador consulta todos los inscritos, modifica datos con trazabilidad, filtra, contacta vía enlace de WhatsApp y exporta.
- Pendientes ocupan cupos, rechazados/retirados liberan cupos; lista de espera opcional sin contar plazas de inscripción.
- Se pueden limpiar rechazados, reiniciar un torneo, eliminar torneo y limpiar logos huérfanos o borrar los datos de torneos conservando cuenta y configuración general. Prevención de pérdida accidental y registro mínimo sin conservar datos personales eliminados.
- No mostrar teléfonos ni IDs privados a visitantes no autorizados.
- Footer discreto ZAREK DEV.

## Revisión de cada fase

Registrar alcance implementado, versión real, archivos clave, pruebas ejecutadas con resultados, limitaciones, decisiones y siguiente tarea. No presentar código de prueba como producción. No desplegar ni contratar servicios antes de solicitar autorización cuando corresponda.
