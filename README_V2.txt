FARMACIA MEAURIO - WEB PUBLICA V2

Incluye Home, catalogo dinamico, 774 productos activos, buscador, filtro por categoria, ordenamiento, paginacion y carrito local.

IMPORTANTE:
- Pedidos publicos NO habilitados en V2.
- El carrito usa localStorage y el boton de checkout permanece deshabilitado.
- Precios provenientes del catalogo actual, sin sincronizacion SIFACO.
- Imagenes: solo usar fotos propias o autorizadas. Mientras imageStatus != verificada se muestra Fotografia pendiente.
- assets/productos queda preparado para futuras imagenes SKU.jpg / SKU.png.

PRUEBA LOCAL:
Servir esta carpeta con un servidor HTTP. Por ejemplo: python -m http.server 8000
Abrir http://localhost:8000/catalogo.html

SIGUIENTE ETAPA:
Checkout invitado y POST /api/public/orders, inicialmente bajo PUBLIC_ORDERS_ENABLED=false.
