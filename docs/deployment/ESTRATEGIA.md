# Estrategia de alojamiento

Objetivo: S/ 0 de infraestructura inicial mientras el volumen y los términos de los planes gratuitos lo permitan. No constituye garantía de disponibilidad ilimitada.

- Cloudflare Workers: frontend estático y API, HTTPS y subdominio del proveedor si se acepta.
- Supabase Free: PostgreSQL, autenticación y Storage. Vigilar cuota de base de datos, almacenamiento, transferencia y pausas por inactividad. Comprobar disponibilidad antes de abrir cada torneo. Planificar respaldos manuales/propios y recuperación.
- Cloudflare Turnstile: protección antiabuso.
- GitHub: revisión pública temporal del código de la Fase 01 por solicitud del propietario. El cambio a privado queda sujeto a su indicación tras la revisión.
- WhatsApp: enlaces con números normalizados y texto prellenado; sin automatización de mensajes de pago.
- Dominio personalizado y ampliaciones de servicios requieren acuerdo; no activar facturación por defecto.
- Antes de la fase 10, revalidar los planes y términos vigentes, configurar observabilidad, backups, secretos y procedimiento de recuperación. No incluir datos ni credenciales reales en el repositorio.
