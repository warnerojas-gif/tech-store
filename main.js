// Inicializar carrito desde localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Agregar producto
function agregarProducto(nombre, precio, img) {
  const item = carrito.find(p => p.nombre === nombre);
  if (item) {
    item.cantidad++;
  } else {
    carrito.push({ nombre, precio, img, cantidad: 1 });
  }

  // Guardar en localStorage
  localStorage.setItem('carrito', JSON.stringify(carrito));

  // Notificar
  showToast(`${nombre} agregado al carrito`);
}

// Eliminar producto
function eliminarProducto(nombre) {
  carrito = carrito.filter(p => p.nombre !== nombre);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  renderCarrito();
}

// Renderizar carrito
function renderCarrito() {
  const cont = document.getElementById('carrito');
  if (!cont) return;

  // Recuperar siempre del localStorage
  carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  cont.innerHTML = '';
  if (carrito.length === 0) {
    cont.innerHTML = "<p>Tu carrito está vacío.</p>";
    return;
  }

  let subtotal = 0;
  carrito.forEach(p => {
    subtotal += p.precio * p.cantidad;
    cont.innerHTML += `
      <div class='carrito-item'>
        <img src='${p.img}' width='40'/>
        ${p.nombre} x${p.cantidad} - $${p.precio * p.cantidad}
        <button onclick="eliminarProducto('${p.nombre}')">❌</button>
      </div>`;
  });

  const iva = subtotal * 0.19;
  const total = subtotal + iva;

  cont.innerHTML += `
    <h3>Subtotal: $${subtotal}</h3>
    <h3>IVA (19%): $${iva.toFixed(2)}</h3>
    <h2>Total: $${total.toFixed(2)}</h2>`;
}

// Al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  renderCarrito();
});

// Toast (mensaje flotante)
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.style.display = 'block';
  t.textContent = msg;
  setTimeout(() => t.style.display = 'none', 2000);
}

function finalizarCompra() {
  // Verificar que haya productos
  carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  if (carrito.length === 0) {
    showToast("Tu carrito está vacío ❌");
    return;
  }

  // Limpiar carrito después de pagar
  localStorage.removeItem('carrito');

  // Redirigir a la página de confirmación
  window.location.href = "confirmacion.html";
}

// Guardar pedido en historial
function guardarPedido() {
  const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];

  const nuevoPedido = {
    id: Date.now(),
    fecha: new Date().toLocaleString(),
    items: carrito,
    estado: "Pendiente"
  };

  pedidos.push(nuevoPedido);
  localStorage.setItem('pedidos', JSON.stringify(pedidos));
}

// Finalizar compra y guardar pedido
function finalizarCompra() {
  carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  if (carrito.length === 0) {
    showToast("Tu carrito está vacío ❌");
    return;
  }

  // Guardar en historial de pedidos
  guardarPedido();

  // Vaciar carrito
  localStorage.removeItem('carrito');

  // Redirigir a confirmación
  window.location.href = "confirmacion.html";
}

// Renderizar pedidos en admin.html
function renderPedidos() {
  const cont = document.getElementById('pedidos');
  if (!cont) return;

  const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
  if (pedidos.length === 0) {
    cont.innerHTML = "<p>No hay pedidos registrados.</p>";
    return;
  }

  cont.innerHTML = "";
  pedidos.forEach(p => {
    cont.innerHTML += `
      <div class="pedido-card">
        <h3>Pedido #${p.id}</h3>
        <p><b>Fecha:</b> ${p.fecha}</p>
        <p><b>Estado:</b> 
          <select onchange="cambiarEstado(${p.id}, this.value)">
            <option ${p.estado==="Pendiente"?"selected":""}>Pendiente</option>
            <option ${p.estado==="En proceso"?"selected":""}>En proceso</option>
            <option ${p.estado==="Enviado"?"selected":""}>Enviado</option>
            <option ${p.estado==="Entregado"?"selected":""}>Entregado</option>
          </select>
        </p>
        <ul>
          ${p.items.map(i => `<li>${i.nombre} x${i.cantidad}</li>`).join("")}
        </ul>
      </div>
    `;
  });
}

// Cambiar estado de un pedido
function cambiarEstado(id, nuevoEstado) {
  const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
  const pedido = pedidos.find(p => p.id === id);
  if (pedido) {
    pedido.estado = nuevoEstado;
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    renderPedidos();
  }
}

// Renderizar automáticamente en admin.html
document.addEventListener('DOMContentLoaded', () => {
  renderCarrito();
  renderPedidos();
});


