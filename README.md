# App definitiva

Prototipo visual de la nueva app de administración para Calzado Carola, preparada para crecer a varios negocios.

**Estado:** solo diseño. Se puede navegar entre pantallas, pero no hay conexión a ninguna base de datos y todos los datos son de ejemplo.

## Pantallas
Hoy · Pedidos · Inventario · Clientes · Más · Nueva nota (hoja inferior) · Acceso con Face ID (Más › Seguridad y sesiones).

## Estructura
```
index.html            Pantallas y navegación
css/app.css           Sistema de diseño (colores, tipografía, componentes, modo claro/oscuro)
js/app.js             Datos de ejemplo y cambio de pantalla
manifest.webmanifest  Instalación como app (PWA)
netlify.toml          Publicación y cabeceras de seguridad
```

## Verlo en local
Abre `index.html` en el navegador, o ejecuta `npx serve .` y entra a la dirección que muestre.
