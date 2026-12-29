# Hornos de teja · La Palma — app de campo

App web (un solo HTML, funciona sin cobertura) para el inventario de hornos de teja de La Palma: punto GPS en REGCAN95 UTM 28N (EPSG:4083), municipio y código automáticos, fotos, orientación con brújula y exportación a CSV + ZIP de fotos.

Los datos se guardan solo en el móvil (IndexedDB); no se envían a ningún servidor.

Límites municipales: capa *Municipios_población* de La Palma, simplificada.

## Publicar una versión nueva

Cambiar el número de versión en `index.html` (`APP_VERSION`) y en `sw.js` (`VERSION`), con el mismo valor. Al abrir la app con conexión, aparecerá el aviso «Hay una versión nueva» y el botón Actualizar.
