// Datos del catálogo (puedes modificar nombres, precios y fotos)
const products = [
  {
    id: "cpu-r5-5600x",
    name: "AMD Ryzen 5 5600X",
    price: 749000, // en COP por ejemplo
    img: "https://exitocol.vtexassets.com/arquivos/ids/7109633/procesador-amd-ryzen-5-5600x.jpg?v=637517628895570000",
    desc: "Procesador 6 núcleos / 12 hilos ideal para gaming y productividad."
  },
  {
    id: "gpu-rtx-3060",
    name: "NVIDIA GeForce RTX 3060",
    price: 1450000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWsjHhlRsrmzvfBDouxSRKgJpH1LQc7L7KMA&s",
    desc: "Tarjeta gráfica con ray tracing y buen rendimiento por precio."
  },
  {
    id: "ram-16gb-3200",
    name: "RAM 16GB DDR4 3200MHz",
    price: 220000,
    img: "https://tauretcomputadores.com/images/products/Product_202501071504071993445747.3.webp",
    desc: "Kit 2x8GB para multitarea y juegos."
  },
  {
    id: "ssd-1tb-nvme",
    name: "SSD NVMe 1TB",
    price: 420000,
    img: "https://http2.mlstatic.com/D_NQ_NP_981576-MLA80020374161_102024-O.webp",
    desc: "Almacenamiento ultra rápido para sistemas y programas."
  },
  {
    id: "psu-650w",
    name: "Fuente 650W 80+ Bronze",
    price: 260000,
    img: "https://exitocol.vtexassets.com/arquivos/ids/15424364/fuente-de-poder-thermaltake-650w-smart-bx1-80-plus-bronze.jpg?v=638037983154030000",
    desc: "Eficiente y estable para configuraciones de gama media."
  },
  {
    id: "case-mid-tower",
    name: "Caja Mid Tower RGB",
    price: 180000,
    img: "https://tiendaakiba.com/wp-content/uploads/caja-atx-iceberg-crystal-cube-xl-mid-tower-negro-foto-1-800x800.webp",
    desc: "Diseño con buen flujo de aire y ventanas de vidrio."
  },
  // Dos productos nuevos agregados
  {
    id: "cooler-hyper-212",
    name: "Cooler Hyper 212 (Mejorado)",
    price: 95000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHrM6RWq0caAJrgcD0llYfr4tQDkvrvSRw7g&s",
    desc: "Disipador de aire con excelente relación precio/rendimiento."
  },
  {
    id: "fan-120mm-rgb",
    name: "Ventilador 120mm RGB (Pack 3)",
    price: 60000,
    img: "https://http2.mlstatic.com/D_NQ_NP_986896-MCO74840054273_032024-O.webp",
    desc: "Pack de 3 ventiladores RGB silenciosos."
  }
];

// Estado del carrito: { productId: { product, qty } }
let cart = {};

// Formateador de precio en COP (puedes cambiar a tu moneda)
const formatCurrency = (n) => {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(n);
};

// Renderiza productos en la grid
const productsGrid = document.getElementById('productsGrid');
function renderProducts(){
  productsGrid.innerHTML = '';
  products.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="title">${p.name}</div>
      <div class="desc">${p.desc}</div>
      <div class="price">${formatCurrency(p.price)}</div>
      <div class="actions">
        <button class="btn btn-primary add-btn" data-id="${p.id}">Añadir al carrito</button>
        <button class="btn btn-ghost info-btn" data-id="${p.id}">Ver</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// Carrito: Añadir producto (agrupa iguales, incrementa qty)
function addToCart(productId, qty = 1) {
  const prod = products.find(p => p.id === productId);
  if(!prod) return;
  if(cart[productId]){
    cart[productId].qty += qty;
  } else {
    cart[productId] = { product: prod, qty: qty };
  }
  updateCartUI();
  animateCartCount();
}

// Elimina un producto del carrito (o decrementa)
function changeQty(productId, delta) {
  if(!cart[productId]) return;
  cart[productId].qty += delta;
  if(cart[productId].qty <= 0) delete cart[productId];
  updateCartUI();
}

// Vaciar carrito con mensaje
function emptyCart() {
  const confirmMsg = confirm("¿Seguro que deseas vaciar el carrito? Esta acción no se puede deshacer.");
  if(!confirmMsg) return;
  cart = {};
  updateCartUI();
  alert("Carrito vaciado. ¡Listo!");
}

// Finalizar compra: alerta resumen personalizado
function checkout() {
  const items = Object.values(cart);
  if(items.length === 0){
    alert("Tu carrito está vacío. Agrega productos para finalizar la compra.");
    return;
  }
  // Resumen
  let total = 0;
  let summary = "Resumen de compra:\n\n";
  items.forEach(i=>{
    summary += `${i.product.name} x${i.qty} — ${formatCurrency(i.product.price * i.qty)}\n`;
    total += i.product.price * i.qty;
  });
  summary += `\nTotal: ${formatCurrency(total)}\n\n`;
  summary += "Gracias por comprar en la Tienda de julian duarte.\n¿Deseas confirmar la compra?";
  const ok = confirm(summary);
  if(ok){
    // Simula proceso
    cart = {};
    updateCartUI();
    alert("¡Compra confirmada! Pronto nos contactaremos para los detalles de envío.");
  } else {
    alert("Compra cancelada. Puedes seguir comprando.");
  }
}

// UI: actualizar carrito y contador
const cartCountEl = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');

function updateCartUI() {
  // Agrupar y calcular
  const items = Object.values(cart);
  // Conteo total de unidades
  const totalUnits = items.reduce((s,i)=>s + i.qty, 0);
  cartCountEl.textContent = totalUnits;

  // Render items
  cartItemsEl.innerHTML = '';
  if(items.length === 0){
    cartItemsEl.innerHTML = `<div style="color:var(--muted);padding:12px">El carrito está vacío. Agrega productos desde el catálogo.</div>`;
    cartTotalEl.textContent = formatCurrency(0);
    return;
  }

  let total = 0;
  items.forEach(i=>{
    const it = document.createElement('div');
    it.className = 'cart-item';
    it.innerHTML = `
      <img src="${i.product.img}" alt="${i.product.name}">
      <div class="meta">
        <div class="name">${i.product.name}</div>
        <div class="small">${formatCurrency(i.product.price)} · Subtotal: <strong>${formatCurrency(i.product.price * i.qty)}</strong></div>
      </div>
      <div class="qty-controls">
        <button class="dec" data-id="${i.product.id}">−</button>
        <div style="min-width:28px;text-align:center;font-weight:800">${i.qty}</div>
        <button class="inc" data-id="${i.product.id}">＋</button>
      </div>
    `;
    cartItemsEl.appendChild(it);
    total += i.product.price * i.qty;
  });

  cartTotalEl.textContent = formatCurrency(total);

  // Attach events to inc/dec
  cartItemsEl.querySelectorAll('.inc').forEach(b=>{
    b.onclick = () => changeQty(b.dataset.id, 1);
  });
  cartItemsEl.querySelectorAll('.dec').forEach(b=>{
    b.onclick = () => changeQty(b.dataset.id, -1);
  });
}

// Animación ligera al añadir
function animateCartCount(){
  cartCountEl.animate([
    { transform: 'scale(1)' },
    { transform: 'scale(1.25)' },
    { transform: 'scale(1)' }
  ], { duration: 300 });
}

// Abrir/cerrar carrito (sidebar)
const cartSidebar = document.getElementById('cartSidebar');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');

openCartBtn.addEventListener('click', () => {
  const expanded = openCartBtn.getAttribute('aria-expanded') === 'true';
  openCartBtn.setAttribute('aria-expanded', String(!expanded));
  cartSidebar.style.transform = 'translateX(0)';
  cartSidebar.setAttribute('aria-hidden','false');
});
closeCartBtn.addEventListener('click', () => {
  cartSidebar.style.transform = '';
  cartSidebar.setAttribute('aria-hidden','true');
});

// Botones principales
document.addEventListener('click', (e) => {
  if(e.target.matches('.add-btn')){
    const id = e.target.dataset.id;
    addToCart(id, 1);
  } else if(e.target.matches('.info-btn')){
    const id = e.target.dataset.id;
    const p = products.find(x => x.id === id);
    if(p) alert(`${p.name}\n\n${p.desc}\nPrecio: ${formatCurrency(p.price)}`);
  }
});

document.getElementById('emptyCartBtn').addEventListener('click', emptyCart);
document.getElementById('checkoutBtn').addEventListener('click', checkout);

// Inicializar
renderProducts();
updateCartUI();
document.getElementById('year').textContent = new Date().getFullYear();
