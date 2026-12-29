# Walter Photography

Archivo fotográfico personal, estático y preparado para GitHub Pages.

## Características

- HTML, CSS y JavaScript sin frameworks ni dependencias.
- Diseño responsive con tema oscuro/claro.
- Galería dinámica alimentada por `metadata/photos.json`.
- Filtros por categoría, búsqueda y ficha de cada fotografía.
- Licencia y atribución visibles.
- No requiere backend.

## Publicar en GitHub Pages

1. Creá un repositorio público llamado `walter-photography` en GitHub.
2. Subí el contenido de esta carpeta a la raíz del repositorio.
3. Abrí **Settings → Pages**.
4. En **Build and deployment**, elegí **Deploy from a branch**.
5. Seleccioná la rama `main` y la carpeta `/ (root)`.
6. Guardá y esperá la publicación. La URL tendrá el formato `https://TU-USUARIO.github.io/walter-photography/`.

Si querés que la dirección sea `https://TU-USUARIO.github.io/`, el repositorio debe llamarse exactamente `TU-USUARIO.github.io`.

## Cómo agregar fotografías

1. Exportá una copia optimizada de tu fotografía, preferentemente WebP.
2. Guardala dentro de `assets/images/`. Usá nombres simples, por ejemplo `estacion-001.webp`.
3. Abrí `metadata/photos.json`.
4. Agregá un objeto dentro del array `photos`, siguiendo este ejemplo:

```json
{
  "id": "wp-0002",
  "title": "Estación al atardecer",
  "description": "Luz de última hora sobre la estructura de la estación.",
  "category": "architecture",
  "year": "2026",
  "image": "assets/images/estacion-001.webp",
  "thumbnail": "assets/images/estacion-001.webp",
  "alt": "Vista de una estación ferroviaria iluminada por el sol de la tarde",
  "location": "Buenos Aires, Argentina",
  "camera": "Moto G75 5G",
  "tags": ["estación", "arquitectura", "atardecer"],
  "license": "CC BY 4.0"
}
```

Categorías admitidas: `architecture`, `urban`, `nature`, `details`.

**Importante:** cada `id` debe ser único. El JSON debe ser válido: no agregues comas después del último elemento y usá comillas dobles.

El registro de ejemplo incluido en el archivo JSON es una plantilla: reemplazalo o eliminálo antes de publicar.

## Licencia de las fotografías

Las fotografías propias que publiques en este sitio se ofrecen bajo **Creative Commons Atribución 4.0 Internacional (CC BY 4.0)**, salvo que indiques expresamente otra licencia en su ficha.

Esto permite redistribución, modificaciones y uso comercial, con atribución. Consultá `license.html` y el texto legal oficial: https://creativecommons.org/licenses/by/4.0/legalcode.es

Publicá únicamente fotografías sobre las que tengas los derechos necesarios. La licencia de las fotografías no se aplica automáticamente a imágenes de terceros, marcas, retratos ni otros elementos protegidos.

## Privacidad y metadatos

Antes de publicar, revisá los metadatos EXIF. Eliminá coordenadas GPS, datos sensibles o información que no quieras hacer pública. La ubicación de cada ficha es opcional.

## Licencia del código

El código fuente de este sitio se ofrece bajo MIT; consultá `CODE-LICENSE`. Esta licencia es independiente de la licencia CC BY 4.0 de las fotografías.

## Autor

Walter — Walter Photography.
