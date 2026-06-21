# Travia — Landing comercial

Landing page para presentar Travia comercialmente. Proyecto independiente de `travel-hub`.

## Versiones

| Versión | Stack | Uso |
|---------|-------|-----|
| **Next.js (V3)** | `app/` | Landing limpia alineada con la app — recomendada para desarrollo y despliegue moderno |
| **Estática + PHP** | `index.html`, `api/` | Hostinger con lista de espera PHP |

## Landing Next.js (V3)

```powershell
Set-Location "c:\PulseAutomations - Proyectos\travia-landing"
Copy-Item .env.example .env
npm install
npm run dev
```

Abre `http://localhost:3000`.

Variables en `.env`:

- `NEXT_PUBLIC_WAITLIST_*` — endpoints y contador de la lista de espera
- `NEXT_PUBLIC_CONTACT_EMAIL` — correo del enlace de contacto en el footer

Build de producción (export estático para Hostinger):

```powershell
npm run build
```

La landing compilada queda en `out/`. Sube su contenido a `public_html` junto con `api/` y `data/` (ver README sección despliegue).

## Contenido

- Propuesta de valor y público objetivo (agencias y agentes de viajes)
- Funciones principales del producto
- Flujo operativo de punta a punta
- Destacado del portal del viajero
- Sección de planes (Demo, Starter, Agency/Pro)
- **Lista de espera** con formulario y almacenamiento en servidor

## Requisitos

- HTML, CSS y JavaScript vanilla
- **PHP 7.4+** en el hosting (Hostinger lo incluye en planes compartidos)

## Vista local

El formulario de lista de espera necesita PHP. En local:

```powershell
Set-Location "c:\PulseAutomations - Proyectos\travia-landing"
php -S localhost:8080
```

Abre `http://localhost:8080`.

> Si solo abres `index.html` sin servidor PHP, el formulario no podrá guardar registros.

## Personalización

En `index.html`, atributos del `<body>`:

- `data-contact-email` — correo de contacto general
- `data-waitlist-endpoint` — ruta del endpoint (por defecto `api/waitlist.php`)
- `data-waitlist-stats-endpoint` — contador público (por defecto `api/stats.php`)
- `data-waitlist-base-count` — valor mostrado si falla la API (por defecto `9`)

En `api/config.php`:

- `notify_email` — correo donde recibes avisos de nuevos registros
- `mail_from` — remitente del aviso (idealmente un correo de tu dominio)
- `waitlist_base_count` — número base del contador (se suma a los registros reales)

## Lista de espera — cómo funciona

1. El visitante rellena el formulario en `#lista-espera`
2. `js/main.js` envía los datos por `POST` a `api/waitlist.php`
3. PHP valida, evita duplicados por correo y guarda en `data/waitlist.json`
4. El contador visible = `waitlist_base_count` (9) + registros reales
5. `api/stats.php` expone el contador para la landing
6. Opcionalmente envía un correo de aviso a `notify_email`
5. La carpeta `data/` está protegida con `.htaccess` (no accesible desde web)

### Ver los registros

Descarga `data/waitlist.json` desde el administrador de archivos de Hostinger o por FTP.

Cada entrada incluye: nombre, correo, agencia, tamaño de equipo, fecha y metadatos básicos.

### Despliegue en Hostinger

Sube **toda** la carpeta a `public_html` manteniendo la estructura:

```
public_html/
├── index.html
├── css/
├── js/
├── assets/
├── api/
│   ├── waitlist.php
│   └── config.php
└── data/
    └── .htaccess
```

Pasos:

1. Copia `api/config.example.php` → `api/config.php` si aún no existe
2. Edita `notify_email` y `mail_from` con correos de tu dominio
3. Asegúrate de que la carpeta `data/` tenga permisos de escritura (755 o 775)
4. Prueba el formulario en producción

### Alternativas sin PHP

Si prefieres no usar backend propio:

- **Formspree** — cambia `data-waitlist-endpoint` por tu URL de Formspree
- **Google Forms** — embed del formulario en la sección
- **Brevo / Mailchimp** — formulario conectado a email marketing

## Estructura

```
travia-landing/
├── index.html
├── css/styles.css
├── js/main.js
├── assets/travia-logo.png
├── api/
│   ├── waitlist.php
│   ├── waitlist-lib.php
│   ├── stats.php
│   ├── config.php
│   └── config.example.php
├── data/
│   ├── .htaccess
│   └── waitlist.json   (se crea al primer registro)
└── README.md
```
