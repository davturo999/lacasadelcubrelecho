# La Casa del Cubrelecho

Landing page estática, responsive y lista para publicar con GitHub Pages.

## Vista previa local

1. Descarga o clona este repositorio.
2. Abre `index.html` en tu navegador. Para una experiencia más cercana a producción, usa la extensión **Live Server** de Visual Studio Code.

## Agregar o editar productos

Abre `js/products.js`. Cada producto es un objeto dentro del arreglo `productos`:

```js
{
  foto: "assets/images/products/mi-producto.jpg",
  nombre: "Nombre del producto",
  descripcion: "Descripción breve del producto.",
  valor: 129900,
  categoria: "Cubrelechos",
  etiqueta: "Nuevo"
}
```

- `foto`: ruta de la imagen. Guarda la imagen dentro de `assets/images/products/`.
- `nombre`: nombre que verá el cliente.
- `descripcion`: descripción corta.
- `valor`: precio en pesos colombianos como número, sin `$` ni puntos.
- `categoria`: `Cubrelechos`, `Edredones`, `Sábanas` o `Complementos`.
- `etiqueta`: texto opcional que aparece sobre la foto.

Copia un objeto completo, sepáralo del anterior con una coma y cambia sus valores. Si no quieres una etiqueta, puedes quitar la propiedad `etiqueta`.

## Cambiar WhatsApp

El número está configurado en `js/main.js` y en los enlaces de `index.html`. Para cambiarlo, usa el formato internacional sin `+`, espacios ni guiones. Para el número actual de Colombia: `573202274732`.

## Cambiar imágenes de muestra

Las imágenes SVG incluidas son ilustraciones provisionales para que la página funcione desde el primer momento. Puedes reemplazarlas por fotos JPG, PNG o WebP. Conserva las rutas o actualiza `foto` en `js/products.js`.

## Publicar gratis con GitHub Pages

1. Crea un repositorio en GitHub llamado `lacasadelcubrelecho`.
2. Sube el contenido de esta carpeta (no es necesario subir el ZIP).
3. En el repositorio entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub publique el sitio. La URL tendrá el formato `https://TU-USUARIO.github.io/lacasadelcubrelecho/`.

## Estructura

- `index.html`: contenido y estructura de la página.
- `css/styles.css`: colores, diseño responsive y animaciones.
- `js/products.js`: catálogo editable.
- `js/main.js`: filtros, menú, precios y efectos.
- `assets/images/`: imágenes de portada y productos.

No necesita servidor, base de datos ni proceso de compilación. Es HTML, CSS y JavaScript puro.