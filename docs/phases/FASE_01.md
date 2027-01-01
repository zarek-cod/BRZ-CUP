# Prompt para Codex — Fase 01 · BRZ CUP 0.1.0

Trabaja sobre la carpeta BRZ-CUP existente. Lee íntegramente AGENTS.md, README.md, docs/architecture/ARQUITECTURA.md, docs/design/IDENTIDAD_VISUAL.md, docs/security/REQUISITOS.md, docs/deployment/ESTRATEGIA.md y docs/phases/HOJA_DE_RUTA.md.

## Objetivo exclusivo

Implementar los fundamentos técnicos de BRZ CUP 0.1.0 sin adelantarte al diseño final, las inscripciones, el login ni la integración de servicios de producción. La estructura y el logo original ya están preparados; no reemplazarlos ni duplicarlos.

## Tareas

1. Inspecciona la estructura actual. Conserva sus límites modulares y documenta cualquier ajuste necesario.
2. Configura el monorepo y un gestor de paquetes compatible, fijando versiones estables verificadas de Node y dependencias. Configura TypeScript estricto, React + Vite en apps/web y Hono en apps/api; prepara contratos compartidos. No elijas versiones obsoletas ni te inventes versiones.
3. Define comandos de desarrollo, build, typecheck, lint y pruebas; crea configuración mínima y reproducible, .gitignore y ejemplos de entorno sin secretos.
4. Prepara una base mínima compilable de frontend y API para verificar infraestructura local. Distingue claramente cualquier pantalla o dato provisional de la implementación final.
5. Añade pruebas automatizadas mínimas para el entorno, incluyendo ejecución local del API, validación de los contratos y comprobaciones básicas del frontend.
6. Configura integración continua reproducible en .github/workflows, sin despliegue automático ni credenciales reales. No publiques el repositorio por tu cuenta.
7. Mantén archivos y módulos pequeños y responsabilidades claras. No instales todavía bibliotecas de animación si no son necesarias para esta fase.
8. No crear cuentas, habilitar servicios de pago, desplegar, ni introducir credenciales reales de Supabase o Cloudflare sin autorización.
9. Ejecuta las verificaciones reales y documenta los resultados. Si alguna falla, corrige lo que corresponda o declara el bloqueo con precisión. Actualiza README.md y CHANGELOG.md con hechos verificados.

## Entrega

Informe de Fase 01: versión, árbol actualizado, decisiones técnicas y justificación, comandos para desarrollar en local, pruebas ejecutadas con resultados reales y riesgos pendientes. Detente al completar la fase y solicita revisión antes de comenzar la Fase 02.
