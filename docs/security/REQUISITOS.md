# Requisitos de seguridad y privacidad

- El panel de organizador debe requerir autenticación real y autorización por solicitud. No permitir registro público de administradores. Evitar reducir protección a una URL oculta o una comprobación cliente.
- Usar servicio de identidad administrado y políticas de acceso; claves con privilegios solo en servidor. No filtrar secretos, JWT o códigos de consulta en logs.
- Limitar intentos de login y consulta, verificar Turnstile en servidor, gestionar errores y datos personales con minimización.
- Mostrar públicamente solo lo necesario. WhatsApp, contacto alternativo e información privada se restringen al organizador. El motivo de rechazo visible debe diferenciarse de notas internas.
- Validar entradas en cliente y API. Los IDs de jugador deben normalizarse. Usar restricciones y operaciones atómicas para duplicados, capacidad y consistencia.
- Para PNG: validar firma y formato por decodificación segura, rechazar archivos no válidos o excesivos, limitar dimensiones y píxeles, crear nombres de objetos independientes de entrada del usuario, evitar contenido activo y servir imágenes con tipo correcto; no aceptar otros formatos renombrados.
- Guardar los archivos fuera de tablas de datos operativos. Resolver subidas incompletas y objetos huérfanos; las operaciones masivas deben ser reanudables e idempotentes.
- Proteger exportaciones de datos: solo administradores autorizados, prevenir inyecciones de fórmulas en hojas de cálculo y evitar URLs públicas de respaldo.
- Borrado masivo: especificar alcance, confirmar autenticación y frase, ofrecer respaldo de datos, registrar resultado y fallos sin retener datos personales innecesarios. Conservar cuenta del administrador y configuración general salvo solicitud específica. Respetar retención de copias del proveedor.
- Pruebas: intentos sin sesión, permisos insuficientes, manipulación de IDs/códigos, registros simultáneos en último cupo, reenvíos, PNG inválidos, rechazo sin motivo, aislamiento entre torneos y limpieza incompleta.
