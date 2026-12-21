# AFSLG · Sitio web (Asociación Fondo Social La Granja)

Sitio estático listo para Vercel. No necesita compilación: se sube la carpeta tal cual.

## Estructura

```
/                     Páginas (cada archivo es una URL pública)
  index.html          Portada (copia de Home.dc.html)
  404.html            Página de error
  *.dc.html           Noticias, Proyectos, Convocatorias, Documentos, Nosotros, Contacto, Buzón y legales,
                      más las páginas de detalle (Noticia, Proyecto, Convocatoria, Comunicado)
componentes/          Bloques reutilizables (navbar, footer, tarjetas, grillas, formularios…).
                      Cada componente trae su marcado, sus estilos y su lógica en un solo archivo .dc.html
css/global.css        Estilos globales comunes a todas las páginas
js/
  support.js          Motor que arma las páginas a partir de los componentes (no editar)
  site.js             Comportamiento general: animaciones de entrada, transiciones, precarga, menú
  pdf-modal.js        Visor de PDF en ventana
  form-tools.js       Utilidades de formularios
  confetti.js         Animación de confirmación de envío
datos/contenido.js    TODO el contenido editable: proyectos, noticias, comunicados y convocatorias
assets/               Imágenes (WebP), íconos, documentos y PDF de convocatorias
vercel.json           Rutas cortas, 404 y caché
```

## Cómo actualizar el contenido

Todo se edita en `datos/contenido.js`; listados, filtros, años, contadores y buscador se actualizan solos.

- **Proyecto:** textos, cifras y fotos (`portada` y `fotos`, en `assets/fotos/proyectos/<n>-<slug>/`).
- **Noticia:** se marca con `noticia: true` en su proyecto. `tituloCorto` y `bajada` se muestran en tarjetas y en la cabecera; `noticiaFecha` vacía = noticia sin fecha.
- **Comunicado:** en `D.comunicados`; `publicado: false` lo oculta sin borrarlo.
- **Convocatoria:** en el bloque de convocatorias; `status`: `abierta`, `en-evaluacion`, `finalizada` o `adjudicada`. Los PDF van en `assets/convocatorias/<año>/<slug>/`. Si hay convocatorias abiertas, el menú muestra el contador solo.

## Rutas

`/inicio`, `/noticias`, `/convocatorias`, `/proyectos`, `/documentos`, `/nosotros`, `/contacto`, `/buzon`, `/privacidad`, `/terminos`, `/antisoborno`.
Detalles: `/proyecto?p=<slug>`, `/noticia?n=<slug>`, `/convocatoria?c=<slug>`.

## Pendiente para desarrollo

- Formularios de Contacto y Buzón: todo debe llegar a la mesa de partes (**mesadepartes@afslg.org**). Hoy validan y muestran la confirmación, pero no envían.
- Sección de Instagram del Inicio: conectar al feed de @fs.lagranja.
- Términos y condiciones: falta el texto legal definitivo (la página no está enlazada).
