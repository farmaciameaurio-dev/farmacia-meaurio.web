FARMACIA MEAURIO V3.1

Cambios sobre V3:
- Carrusel de obras sociales movido a una posicion superior.
- Se incorporaron logos visuales remotos para las coberturas confirmadas.
- WhatsApp siempre visible y accesos rapidos.
- Google Maps: boton Como llegar a Farmacia Meaurio.
- Se mantiene catalogo de 774 productos y carrito V2/V3.

IMPORTANTE SOBRE LOGOS:
Los logos se cargan desde URLs externas de referencia. Para produccion definitiva conviene reemplazarlos por assets oficiales autorizados alojados en el propio repositorio, evitando dependencia de hotlinks.

Visual in this file was generated with Microsoft Copilot.

FARMACIA MEAURIO - WEB PUBLICA V3

Base: V2, conservando catalogo de 774 productos, buscador, categorias, paginacion y carrito local.

NOVEDADES V3:
- Home moderna con hero animado de 3 campanas.
- Animaciones suaves y soporte prefers-reduced-motion.
- Bloque destacado de envios a La Cascada, Barrio Casablanca y Haras del Sol.
- Carrusel animado de obras sociales/prepagas confirmadas por Farmacia Meaurio.
- IOSFA reemplazado por OSFA (se muestra como antes IOSFA).
- PAMI enlaza a Ayuda PAMI.
- Datos de Farmacia Meaurio en Pilar.
- Mi Cuenta queda preparada como futura etapa Google/Apple/email.
- Carrito y catalogo V2 se mantienen, checkout sigue deshabilitado.

COBERTURAS MOSTRADAS:
OSDE, IOMA, PAMI, OSPE, Medife, Swiss Medical, Union Personal / Accord Salud, Sancor Salud, Medicus, Omint, Luis Pasteur, William Hope, Austral Salud, OSFA y Avalian.

IMAGENES GENERADAS:
Visual in this file was generated with Microsoft Copilot.

SIGUIENTE ETAPA:
Checkout invitado y endpoint publico de pedidos con PUBLIC_ORDERS_ENABLED=false hasta validacion.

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
