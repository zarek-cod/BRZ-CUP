# DIRECTRICES PERMANENTES — BRZ CUP

## Proyecto

- Nombre del producto: BRZ CUP.
- Identidad del cliente: BRZ SPORT; utilizar el logo original, no reinterpretarlo ni reemplazarlo sin autorización.
- Autoría visible y discreta en el pie de página: Software © 2027 ZAREK DEV · BRZ CUP; separar la autoría del software de la titularidad de la marca.
- Objetivo: plataforma web profesional para inscripciones a torneos, gestión por un organizador y consulta de estado mediante código. Mantener el alcance descrito en docs/phases/HOJA_DE_RUTA.md.
- Priorizar costo de infraestructura inicial cero dentro de los límites reales de los planes gratuitos. No contratar servicios, activar facturación ni abrir un repositorio público sin autorización.

## Proceso obligatorio por fases

1. Revisar los archivos existentes, las instrucciones de la fase y la arquitectura antes de modificar.
2. Ejecutar únicamente la fase asignada. No introducir funcionalidades de fases futuras salvo contratos mínimos justificados.
3. Mantener las funcionalidades ya aprobadas y evitar reescrituras innecesarias.
4. Documentar decisiones relevantes, comandos ejecutados, archivos cambiados, resultados reales y pendientes.
5. Ejecutar las comprobaciones aplicables (compilación, tipos, lint y pruebas) antes de declarar una fase terminada; no inventar resultados.
6. Actualizar CHANGELOG.md solo con cambios realmente realizados. No afirmar que hay despliegue, login funcional ni persistencia real antes de verificarlo.

## Arquitectura y código

- Monorepo con apps/web, apps/api y packages/contracts y packages/config. TypeScript estricto, código mantenible, módulos por responsabilidad.
- Separar rutas, UI, servicios, validación, reglas de negocio, repositorios/adaptadores, configuración y efectos visuales cuando corresponda. Evitar archivos gigantes y dependencias circulares.
- El frontend no accede a secretos ni realiza controles administrativos definitivos. La API autoriza cada operación y valida todas las entradas.
- Mantener contratos compartidos reutilizables sin exponer detalles internos del servidor. Evitar abstraer prematuramente funcionalidades pequeñas.
- Nombrar archivos y módulos con convenciones coherentes. Mantener dependencias mínimas, justificadas y con licencias compatibles.
- Guardar las migraciones SQL versionadas y usar datos de prueba sintéticos exclusivamente en entornos de desarrollo.
- Los secretos deben mantenerse fuera del repositorio y de los bundles del navegador. No incluir valores reales en archivos de ejemplo.

## Diseño mobile-first

- Desarrollar primero para teléfonos. Verificar al menos anchos de 320, 360, 390, 430 y 768 px, además de escritorio de 1280 y 1440 px, sin desplazamiento horizontal involuntario.
- Botones y controles táctiles con objetivos de aproximadamente 44–48 px, formularios legibles (16 px o más en campos), navegación simple, foco visible, errores claros y teclados adecuados.
- Usar negro, rojo, plomo y blanco como identidad base. Mantener contraste legible; no depender solo del color para comunicar estados.
- Partículas y efectos detrás del contenido: sin capturar eventos de puntero, sin opacar textos ni controles. Reducir densidad en móviles y respetar prefers-reduced-motion.
- Prioridad: accesibilidad, legibilidad, rapidez y estabilidad visual. Evitar video de fondo pesado, efectos innecesarios y carga de recursos que no aporten al usuario.
- No generar ni reemplazar imágenes del cliente automáticamente. Conservar el original en branding.

## Seguridad y consistencia

- Sin registro público de administradores. Autenticación administrada y permisos de servidor por acción. Credenciales y contactos de participantes son privados.
- Validar los logos de equipos en cliente y servidor: formato PNG real, decodificación válida, límites de tamaño y dimensiones, nombres seguros y almacenamiento separado de los registros.
- Mantener IDs de jugador normalizados y únicos por torneo cuando la participación esté activa. Eliminar duplicados y evitar envíos repetidos.
- Fechas y cupos se comprueban en el servidor, usando la hora de la base de datos y transacciones o mecanismos atómicos. Horarios de administración con America/Lima, almacenados como instantes inequívocos.
- Código de consulta aleatorio criptográficamente seguro; mostrar únicamente información autorizada. No permitir que un código de consulta se use para editar.
- Rechazos con motivo obligatorio y trazabilidad. Las observaciones privadas del administrador no deben aparecer en la consulta pública.
- Operaciones destructivas con autorización, confirmación, opción de respaldo y limpieza segura de archivos. Evitar borrados de cuentas o recursos de otros torneos.
- Aplicar límites de solicitudes, protección antiabuso, políticas de acceso y pruebas de autorización.

## Entrega

No crear código fuera de la fase solicitada. Informar explícitamente cualquier limitación, dependencia no disponible o decisión no autorizada. No prometer disponibilidad ilimitada de planes gratuitos ni presentar datos de ejemplo como reales.
