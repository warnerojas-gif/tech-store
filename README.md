# ⚡ TechStore - Proyecto Integrador (Estilo Gamer)

TechStore es una **tienda en línea estilo gamer/futurista** desarrollada como proyecto integrador académico.  
La plataforma está construida con **HTML, CSS y JavaScript puro**, utilizando **localStorage** para simular la persistencia de datos (carrito, usuarios y pedidos).  

---

## 🚀 Funcionalidades principales

### 🛍️ Catálogo de productos
- Navegación por **categorías**: Teclados, Mouse, Audio, Wearables, Gadgets.
- Cada producto incluye: **imagen, nombre, precio y botón de compra**.
- Animaciones y efectos visuales estilo **neón gamer**.

### 🛒 Carrito de compras
- Agregar productos desde catálogo o inicio.
- Persistencia con **localStorage** (no se pierde al cambiar de página).
- Cálculo automático de **subtotal, IVA (19%) y total**.
- Eliminar productos individualmente.
- Botón **Finalizar compra** → redirige a página de confirmación.

### 💳 Métodos de pago (simulados)
- Tarjeta de crédito 💳
- Transferencia bancaria 🏦
- Pago contraentrega 💵  
Cada método cuenta con **animación glow neón** y selección interactiva.

### ✅ Confirmación de pedido
- Animación de check ✅ con efecto pulse.
- Mensaje de éxito y agradecimiento.
- Botones para volver al inicio o seguir comprando.

### 👤 Usuarios
- Registro con correo electrónico y contraseña.
- Inicio de sesión.
- Recuperación de contraseña (simulada).
- Validación básica.

### 🛠️ Panel de administración
- Visualización de **historial de pedidos**.
- Cada pedido incluye: fecha, productos comprados y estado.
- Posibilidad de actualizar estado: `Pendiente`, `En proceso`, `Enviado`, `Entregado`.
- Estados y pedidos almacenados en **localStorage**.

### 📑 Políticas
- Página de **Privacidad**.
- Página de **Tratamiento de datos**.
- Textos resumidos y claros.

---

## 🖥️ Flujo de usuario

1. El usuario entra a **index.html** → mensaje de bienvenida y acceso al catálogo.
2. Explora productos en **catalogo.html** y los agrega al carrito.
3. Consulta su carrito en **carrito.html**, selecciona método de pago y finaliza compra.
4. Al pagar, es redirigido a **confirmacion.html** con animación de éxito.
5. El pedido queda guardado en el **historial de admin.html** para gestión.

---

