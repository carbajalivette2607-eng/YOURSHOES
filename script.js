// CONFIGURACIÓN DE YOURSHOES

const NOMBRE_TIENDA = 'YOURSHOES';

// Conserva aquí tu número de WhatsApp.
// Formato: 51 + 9 dígitos, sin espacios.
const WHATSAPP = '51966582205';

// PRODUCTOS
const productos = [
  {
    id: 'blanca',
    nombre: 'Sandalia Oruga Blanca',
    imagen: 'imagenes/blanca.png',
    precio: 34.90
  },
  {
    id: 'azul',
    nombre: 'Sandalia Oruga Jeans',
    imagen: 'imagenes/azul.png',
    precio: 34.90
  },
  {
    id: 'rosa',
    nombre: 'Sandalia Oruga Rosa Bebé',
    imagen: 'imagenes/rosa.png',
    precio: 34.90
  }
];

// CARRITO
const carrito = {};

const soles = n => 'S/' + n.toFixed(2);

const catalogo = document.querySelector('#productos');

// MOSTRAR PRODUCTOS
productos.forEach(p => {

  const card = document.createElement('article');

  card.className = 'card';

  card.innerHTML = `
    <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">

    <div class="cardbody">
      <h3>${p.nombre}</h3>
      <p>${soles(p.precio)}</p>
      <button type="button">Agregar al carrito</button>
    </div>
  `;

  card.querySelector('button').addEventListener('click', () => {

    carrito[p.id] = (carrito[p.id] || 0) + 1;

    actualizar();

    document.querySelector('#carrito').scrollIntoView({
      behavior: 'smooth'
    });

  });

  catalogo.append(card);

});

// ACTUALIZAR CARRITO
function actualizar() {

  const items = document.querySelector('#items');

  items.replaceChildren();

  let subtotal = 0;
  let cantidad = 0;

  productos.forEach(p => {

    const n = carrito[p.id] || 0;

    if (!n) return;

    subtotal += n * p.precio;
    cantidad += n;

    const row = document.createElement('div');
    row.className = 'cartrow';

    const desc = document.createElement('span');

    desc.textContent =
      `${p.nombre} × ${n} · ${soles(n * p.precio)}`;

    const controls = document.createElement('div');

    const minus = document.createElement('button');
    minus.type = 'button';
    minus.textContent = '−';

    minus.addEventListener('click', () => {
      carrito[p.id]--;
      actualizar();
    });

    const plus = document.createElement('button');
    plus.type = 'button';
    plus.textContent = '+';

    plus.addEventListener('click', () => {
      carrito[p.id]++;
      actualizar();
    });

    controls.append(minus, plus);

    row.append(desc, controls);

    items.append(row);

  });

  if (!cantidad) {
    items.textContent = 'Tu carrito está vacío.';
  }

  document.querySelector('#cantidad').textContent = cantidad;

  document.querySelector('#total').textContent = soles(subtotal);

}

// ENVIAR PEDIDO POR WHATSAPP
document.querySelector('#pedir').addEventListener('click', () => {

  const aviso = document.querySelector('#aviso');

  const elegidos = productos.filter(p => carrito[p.id] > 0);

  // VALIDAR CARRITO
  if (!elegidos.length) {
    aviso.textContent = 'Primero agrega un producto al carrito.';
    return;
  }

  // VALIDAR WHATSAPP
  if (!/^51\d{9}$/.test(WHATSAPP)) {
    aviso.textContent = 'Configura tu número de WhatsApp.';
    return;
  }

  // OBTENER DATOS DE ENTREGA
  const distrito = document.querySelector('#distrito').value;

  const direccion = document.querySelector('#direccion').value.trim();

  const referencia = document.querySelector('#referencia').value.trim();

  // VALIDAR DISTRITO
  if (!distrito) {
    aviso.textContent = 'Selecciona tu distrito de entrega.';
    return;
  }

  // VALIDAR DIRECCIÓN
  if (!direccion) {
    aviso.textContent = 'Escribe tu dirección de entrega.';
    return;
  }

  // CALCULAR SUBTOTAL
  const subtotal = elegidos.reduce(
    (s, p) => s + p.precio * carrito[p.id],
    0
  );

  const cantidadPares = elegidos.reduce(
    (s, p) => s + carrito[p.id],
    0
  );

  // PROMOCIÓN PENDIENTE DE VERIFICACIÓN
  const promocion = cantidadPares >= 2
    ? 'Compra de 2 pares o más: consultar delivery gratis hasta 5 km.'
    : 'Compra de 1 par: consultar delivery gratis hasta 3 km.';

  // MENSAJE DE WHATSAPP
  const mensaje = `¡Hola! Quiero realizar un pedido en ${NOMBRE_TIENDA}.

🛍️ MI PEDIDO:
${elegidos.map(p =>
  `• ${p.nombre} x${carrito[p.id]}: ${soles(p.precio * carrito[p.id])}`
).join('\n')}

📍 Distrito: ${distrito}
🏠 Dirección: ${direccion}
📌 Referencia: ${referencia || 'Sin referencia'}

🩴 Cantidad de pares: ${cantidadPares}
💰 Subtotal: ${soles(subtotal)}

🎁 PROMOCIÓN:
${promocion}

🚚 Delivery: pendiente de cotización.

¿Podrían confirmarme la disponibilidad, el costo final y cómo pagar por Yape? Porfavo, para evitar un error al enviar su pedido es preferible compartir su ubicación...`;

  // ABRIR WHATSAPP
  window.open(
    'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(mensaje),
    '_blank',
    'noopener,noreferrer'
  );

  aviso.textContent =
    'Pedido preparado para enviar por WhatsApp.';

});

// INICIAR CARRITO
actualizar();