# Arquitectura — BRZ CUP

## Implementación de la Fase 02

- La portada es la entrada pública. Inscripción, consulta, reglamento, página no encontrada y el área administrativa se importan bajo demanda. `PublicLayout` y `AdminLayout` reutilizan `PageShell` y vinculan el foco al contenido y a las secciones navegables.
- Los componentes de formularios, controles, accesibilidad y estados viven en `apps/web/src/components`. `features` contiene la composición por área y `styles` define tokens y estilos por responsabilidad. [Catálogo de componentes](../design/COMPONENTES.md).
- El ambiente de la portada se compone en `effects/ambient`, `effects/particles`, `effects/glow` y `effects/transitions`. El contexto `VisualPreferences` gobierna el nivel efectivo y guarda una preferencia del navegador. El entorno del sistema tiene prioridad sobre el modo de animación completo.
- Las vistas de registro, consulta y acceso muestran controles deshabilitados. El panel usa filtros de demostración sobre una tabla vacía y ajustes visuales de alcance local. El backend sigue exponiendo el endpoint de disponibilidad de la Fase 01.
- El cliente de disponibilidad combina una señal de cancelación externa y un temporizador mediante `AbortController`. Zod Mini conserva la forma de los contratos públicos y reduce el JavaScript de entrada.

## Implementación de la Fase 01

- `apps/web` contiene la SPA React, Vite y Tailwind CSS. El sitio público obtiene el estado de la API mediante un servicio HTTP con validación de respuesta, tiempo límite y cancelación.
- `apps/api` contiene Hono. `src/index.ts` exporta la aplicación Fetch y `src/infrastructure/node.ts` la inicia en loopback para desarrollo y vista previa. Rolldown genera un módulo ESM por entrada. La configuración de Cloudflare queda para el despliegue autorizado.
- `packages/contracts` reúne los esquemas Zod, tipos y rutas públicas reutilizados por el navegador, el servidor y las pruebas. `packages/config` centraliza TypeScript, ESLint y la configuración local de puertos.
- El tráfico web usa `/api/health` en el mismo origen. Vite lo reenvía al servidor local en desarrollo y vista previa. La infraestructura futura resolverá `/api/*` antes del fallback de la SPA.
- La API valida su entorno, devuelve errores JSON consistentes y aplica cabeceras HTTP de seguridad. Los registros incluyen evento, estado y duración, con códigos genéricos para fallos.
- GitHub Actions comprueba formato, lint, tipos, pruebas y compilación. Las decisiones de herramientas y los límites de esta versión figuran en el [informe de fase](../phases/INFORME_FASE_01.md).

## Decisiones para fases posteriores

- Persistencia: Supabase PostgreSQL.
- Autenticación administrativa: Supabase Auth; cuentas autorizadas por el organizador, sin registro público.
- Archivos: Supabase Storage con políticas adecuadas; logos de participantes separados de los datos relacionales.
- Protección antiabuso: Turnstile y límites de solicitudes en endpoints sensibles.
- Alojamiento: activos estáticos y API en Cloudflare Workers. Usar configuración reproducible cuando llegue la fase correspondiente.

## Fronteras de módulo

| Área                  | Responsabilidad                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------ |
| apps/web              | Interfaz, rutas públicas y admin, accesibilidad, formularios y consumo de API.             |
| apps/web/src/features | Funciones agrupadas por dominio.                                                           |
| apps/web/src/effects  | Partículas, iluminación, transiciones y efectos; independientes de la lógica de negocio.   |
| apps/api              | Autorización, validación, reglas de negocio, acceso y mutaciones de datos.                 |
| apps/api/src/modules  | Módulos por dominio con separación interna proporcional a su complejidad.                  |
| packages/contracts    | Contratos públicos seguros y validaciones compartidas.                                     |
| packages/config       | Configuración de desarrollo reutilizable, sin secretos.                                    |
| supabase              | Migraciones, funciones transaccionales y datos sintéticos de prueba cuando se implementen. |
| tests                 | Pruebas transversales; podrán coexistir pruebas unitarias próximas a sus módulos.          |

## Entidades de datos previstas

admin_profiles, tournaments, registrations, teams, players, team_contacts, registration_status_history, audit_logs, site_settings.

La fase de datos decidirá cardinalidades, restricciones y nombres definitivos documentadamente; evitar duplicar información en tablas innecesarias.

## Reglas de consistencia

- Cada inscripción pertenece a un torneo con fecha de inicio y cierre, límite de equipos y reglas de composición.
- Cuatro titulares (L1–L4) y dos suplentes como configuración inicial; determinar antes de implementar si los suplentes son obligatorios según el organizador.
- La fecha se valida en el backend. El administrador usa la hora de Perú (America/Lima); guardar instantes inequívocos.
- Las inscripciones pendientes reservan cupos dentro del máximo; los rechazados o retirados los liberan. La lista de espera no consume cupo. Si se habilita una caducidad, deberá ser visible y configurable.
- Verificar atomicidad en la base de datos para el último cupo, duplicados y reintentos. No confiar en un recuento realizado únicamente en el frontend.
- Estados de inscripción: pendiente, aprobada, rechazada, requiere corrección; contemplar retirada/lista de espera cuando se habiliten. Rechazar exige comentario destinado al capitán.
- Código de consulta de alta entropía; almacenar su hash si se adopta un esquema de token secreto. Limitar intentos de consulta; el resultado no podrá exponer teléfonos ni observaciones internas.
- Mantener registros y objetos de Storage coordinados con una limpieza reanudable; no dar por eliminado un objeto si su borrado falló.

## Evolución

No incluir inicialmente resultados, llaves, pagos, integraciones Discord o retransmisiones. Las fronteras y contratos permitirán agregarlos en fases posteriores.
