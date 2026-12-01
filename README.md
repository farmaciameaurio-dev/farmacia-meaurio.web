# Farmacia Meaurio - versión inicial

Sitio estático para Render. Incluye catálogo de productos activos del Excel entregado, filtros, búsqueda, carrito y envío de pedido preparado por WhatsApp.

## Publicación
1. Extraer este ZIP y subir `index.html`, `products.json` y la carpeta `assets` al repositorio GitHub `farmacia-meaurio.web` (en la raíz).
2. En Render crear **Static Site**, conectar ese repositorio, dejar **Build Command** vacío y **Publish Directory** como `.`.
3. Probar la URL temporal de Render antes de conectar `meaurio.com`.

## Antes de hacer pública la tienda
- Verificar `WHATSAPP_NUMBER` en `index.html`. El valor actual es provisional.
- Revisar precios y catálogo: provienen de una exportación y NO se actualizan automáticamente.
- No hay consulta de stock, ni fotos individuales de productos.
- La compra web y las cuentas de usuario aparecen deshabilitadas a propósito: requieren backend, autenticación y base de datos. No se almacenan pedidos ni datos personales en esta versión.
- Revisar qué categorías/productos pueden publicarse y venderse online, recetas, publicidad y políticas aplicables.
- Configurar zonas y costos de envío más adelante.
