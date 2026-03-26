# Guía de Integración de Checkout COD para IA

Este documento explica cómo integrar este sistema de Checkout contra entrega (COD) en cualquier tienda o landing page HTML utilizando Inteligencia Artificial.

## 📁 Estructura de Archivos
- `index.html`: Contiene la estructura visual del checkout.
- `style.css`: Estilos premium y responsivos.
- `script.js`: Lógica de precios, cantidades y redirección a WhatsApp.
- `imagens/`: Carpeta con todos los assets visuales necesarios.

## 🚀 Pasos para la IA de Integración

Cuando pidas a una IA que integre este checkout, copia y pega estas instrucciones:

1. **Localizar el Botón de Compra**: Encuentra el botón actual de "Comprar" o "Añadir al Carrito" en la página de destino.
2. **Inyectar el Checkout**: Reemplaza la acción de ese botón para que abra el contenedor `.checkout-wrapper` definido en este `index.html`.
3. **Mapear Datos del Producto**:
   - Actualiza el texto de `.product-title` con el nombre del producto de la tienda.
   - Actualiza la imagen en `.product-img-wrapper img` con la URL de la imagen del producto actual.
   - Configura la variable `UNIT_PRICE` en `script.js` con el valor real del producto.
4. **Configurar WhatsApp**: Asegúrate de cambiar la constante `WHATSAPP_NUMBER` en `script.js` al número del dueño de la tienda.
5. **Estilos**: Asegúrate de incluir `style.css` y la fuente "Inter" de Google Fonts en el `<head>` de la página de destino.

## 🛠 Variables a Personalizar en `script.js`
- `UNIT_PRICE`: Precio unitario del producto (ej: `165000`). Se actualiza por cada producto nuevo.
- `WHATSAPP_NUMBER`: **FIJO** (`559192470496`). Este es tu número de atención y no cambia entre productos.

## 🔄 Dinámica de Productos Diferentes
Este checkout está diseñado para ser **polivalente**. Para cada producto nuevo que lances en tu sitio:
1. La IA solo debe cambiar el **Título**, la **Imagen** y el **Precio** en el HTML/JS.
2. El destino siempre será tu WhatsApp configurado.
3. El mensaje llegará con el nombre del producto específico que el cliente esté comprando en ese momento.

## 📱 Notas de Diseño
- El diseño es **mobile-first**. En pantallas pequeñas se comporta como una App.
- Usa **FontAwesome 6** para los iconos. Asegúrate de tener el link del CDN en el HTML principal.

---
*Este backup fue creado para facilitar el testeo rápido de múltiples productos.*
