# Gluten por dentro

App 3D educativa que muestra qué le pasa al cuerpo de una persona celíaca cuando come gluten, paso a paso y con estudios citados.

**Es educativa, no es consejo médico.** Los tiempos son aproximados y no reemplaza la consulta con un médico.

## Probarla

Es un sitio estático, sin compilación:

```bash
python3 -m http.server 8000
```

Después abrí http://localhost:8000. Con doble clic en `index.html` no anda, porque el modelo se carga con `fetch`.

## Archivos

- `index.html`: la página y los metadatos.
- `js/app.js`: los textos, las fuentes, la línea de tiempo y el 3D.
- `js/about.js`: la ventana "Sobre mí y contacto".
- `js/tour.js`: el mini tutorial de la primera vez.
- `js/analytics.js`: Google Analytics por Tag Manager, solo en el sitio publicado.
- `css/style.css`: los estilos.
- `body-model.json`: el modelo anatómico (glTF binario en base64).
- `_headers`: las cabeceras de seguridad, para Netlify.

## Antes de publicar

- El formulario de contacto lo recibe Netlify Forms: hay que activar la detección de formularios en el sitio de Netlify. En otro hosting, o en local, no envía.
- La dirección del sitio (`https://gluten.gustavguez.com/`) está en `index.html`, `robots.txt` y `sitemap.xml`. Si cambia, hay que cambiarla en los tres.
- Si se actualiza Three.js, hay que recalcular los `integrity` de `index.html`, y cambiar la versión en la política de seguridad de `index.html` y `_headers`.

## Créditos

Modelo anatómico: BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Ver [LICENCIAS.md](LICENCIAS.md).

Hecho por [Gustavo Rodríguez](https://gustavguez.com).
