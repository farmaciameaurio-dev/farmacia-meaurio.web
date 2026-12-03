FARMACIA MEAURIO - CATALOGO COMPLETO (774 PRODUCTOS ACTIVOS)

products.json: catálogo para reemplazar el actual en GitHub. Conserva id, name, price, category para compatibilidad con la web existente; agrega barcode, image e imageStatus.
control_imagenes.csv: control de imágenes pendientes. No se han inventado ni descargado fotos.

CARGA DE IMAGENES:
1. Crear en el repositorio la carpeta assets/productos.
2. Subir cada foto propia o autorizada con el nombre SKU.jpg (o SKU.png).
3. En products.json, para ese producto completar image con assets/productos/SKU.jpg (o .png), y imageStatus con verificada.
4. Para que la web muestre las imágenes, subir catalogo-imagenes.js a la raíz y añadir <script src="catalogo-imagenes.js"></script> justo antes de </body>, después de los scripts existentes.

El script lee products.json, incorpora fotografías en tarjetas y muestra un indicador neutro cuando falten. No modifica precios ni pedidos.
ATENCION: Precios del Excel, sin sincronización SIFACO. Verificar permiso de imágenes y productos aptos para venta online.
