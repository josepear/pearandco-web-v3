# Pear&co — Web corporativa

Web estática de **Pear&co** (comunicación global, digital y organización para empresas e instituciones). Sin WordPress, sin CMS y sin backend: HTML5, CSS y JavaScript puros listos para subir a cualquier hosting compartido.

## Preview

https://josepear.github.io/pearandco-web-v3/

## Dirección creativa

- **Tipografía display:** Anton.
- **Acentos serif:** Instrument Serif (cursiva).
- **Textos, etiquetas, listas y botones:** Inter (una sola familia con sus pesos).
- **Paleta:** papel cálido (`#f2ede3`), tinta (`#11110f`), naranja (`#ff4a1c`) y rosa (`#e91e63`).
- Cada pilar de servicios tiene su propia identidad cromática: comunicación en negro, transformación digital en naranja y creatividad en papel con acento rosa.
- Animación Lottie en el hero (`assets/lottie/hero-animation.json`) cargada con `lottie-player` desde CDN.
- Iconos SVG line-art propios embebidos como sprite en `index.html`.
- Animaciones de entrada al hacer scroll con Intersection Observer y respeto por `prefers-reduced-motion`.

## Estructura

```
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── lottie/
│   │   └── hero-animation.json
│   ├── svg/
│   │   ├── logo.svg
│   │   ├── logo-light.svg
│   │   ├── favicon.svg
│   │   └── icons/          # iconos individuales de servicios y redes
│   └── img/
│       ├── og-image.png    # 1200 × 630
│       ├── apple-touch-icon.png
│       └── pear-detail.jpg / .webp
├── robots.txt
├── sitemap.xml
├── .htaccess
└── README.md
```

## Clonar y probar en local

```bash
git clone https://github.com/josepear/pearandco-web-v3.git
cd pearandco-web-v3
python3 -m http.server 8080
```

Abre `http://localhost:8080`. No requiere compilación ni dependencias.

## Personalizar

### Contenido
Todo el texto editable está en `index.html`, organizado por secciones con comentarios (`HERO`, `SERVICIOS`, `CLIENTES`, `MANIFIESTO`, `CONTACTO`).

### Servicios
Cada servicio es una tarjeta `<li class="service-card">` dentro de su pilar. Para añadir o quitar uno, duplica el bloque y usa el icono correspondiente con `<use href="#i-nombre">`. Los símbolos SVG están al principio del `<body>`.

### Clientes
Ahora se muestran como placeholders tipográficos en dos marquesinas. Para sustituirlos por logotipos reales, cambia el contenido de cada `<li>` por `<img src="assets/img/clientes/nombre.svg" alt="Cliente" loading="lazy">`. Recuerda duplicar la lista para mantener el bucle continuo.

### Colores y tipografías
Las variables están al inicio de `css/styles.css` en `:root` (`--paper`, `--ink`, `--orange`, `--pink`, `--cream`, fuentes y medidas).

### Logo y favicon
- `assets/svg/logo.svg`: logo principal para fondo claro.
- `assets/svg/logo-light.svg`: versión clara para el footer.
- `assets/svg/favicon.svg`: favicon.
- `assets/img/apple-touch-icon.png`: icono para iOS.

### Lottie
Sustituye `assets/lottie/hero-animation.json` por tu propia animación exportada de LottieFiles (formato JSON). Si el reproductor no carga, la web elimina el bloque automáticamente.

### Imagen Open Graph
`assets/img/og-image.png` debe medir 1200 × 630 px. Se referencia con la URL absoluta `https://pearandco.es/assets/img/og-image.png` en los meta tags de `index.html`.

## Formulario de contacto (Formspree)

El formulario está preparado para [Formspree](https://formspree.io):

1. Crea una cuenta gratuita y un nuevo formulario.
2. Copia el endpoint (por ejemplo `https://formspree.io/f/abcdwxyz`).
3. En `index.html`, sustituye `action="https://formspree.io/f/TU_ID"` por tu endpoint.
4. Mientras siga `TU_ID`, el formulario funciona en modo demostración: valida los campos y genera un enlace `mailto:info@pearandco.es` con el mensaje precargado.

## Subir a hosting compartido por FTP

1. Conéctate con un cliente FTP/SFTP (FileZilla, Transmit, etc.) al directorio público del hosting (normalmente `public_html/`, `www/` o `htdocs/`).
2. Sube **todo el contenido** del repositorio, incluyendo `.htaccess` (activa "mostrar archivos ocultos" en el cliente FTP).
3. Comprueba que la raíz del dominio carga `index.html` y que los permisos son correctos (archivos `644`, carpetas `755`).
4. No subas `.git/`, `.DS_Store` ni archivos de revisión.
5. Si usas Cloudflare, mantén SSL en modo **Full** y verifica que el certificado del hosting esté activo.

El archivo `.htaccess` incluido activa compresión GZIP, caché de navegador, cabeceras de seguridad básicas y redirección a HTTPS.

## Publicar en GitHub Pages

1. Sube los cambios a la rama `main`.
2. En el repositorio: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. La web queda disponible en `https://josepear.github.io/pearandco-web-v3/`.

## Pendientes / placeholders

- Logotipos reales de clientes (actualmente nombres estilizados).
- Endpoint de Formspree.
- Enlace de Telegram (`https://t.me/pearandco`).
- Páginas legales: Política de privacidad, cookies, publicaciones, diversidad y respuesta activa (enlaces `#`).
- Manifiesto P&co ampliado (enlace interno a `#manifiesto`).

## Créditos

Un desarrollo de [DamnDog.tech](https://damndog.tech).
