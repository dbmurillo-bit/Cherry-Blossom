//============== NOMBRE: DIANA BERENICE MURILLO VILLASEÑOR ==============//
//========== ASIGNATURA: PROGRAMACIÓN Y DISEÑO DE APLICACIONES ==========//

//Este archivo contiene el código de Javascript del proyecto Cherry Bloom
//que es un desarrollo web para una pastelería con temática floral y 
// florería boutique.


// Primero vamos a darle movimiento al carousel

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

// Clasificador de Productos

const menucherryblossom = [
    {
      id: 1,
      nombre: "Cherry Blossom Cake",
      categoria: "pasteles",
      image:"img/cake1.jpg",
      etiqueta: "Clásico",
      descripcion: "Pastel artesanal con betún rosa, delicados detalles florales y decoración romántica. Ideal para celebraciones especiales.",
      precio: 650
    },
    {
      id: 2,
      nombre: "Secret Garden Cake",
      categoria: "pasteles",
      image:"img/cake2.jpg",
      etiqueta: "Signature",
      descripcion: "Pastel con decoración orgánica inspirada en un jardín.",
      precio: 650
    },
    {
      id: 3,
      nombre: "Wildflower Cake",
      categoria: "pasteles",
      etiqueta: "Especial",
      image:"img/cake3.jpg",
      descripcion: "Pastel de acabado natural con flores silvestres comestibles.",
      precio: 650
    },
    {
      id: 4,
      nombre: "Pink Cake",
      categoria: "pasteles",
      etiqueta: "Especial",
      image: "img/cake4.jpg",
      descripcion: "Pastel rectangular cubierto con betún blanco y diversas flores rosadas",
      precio: 800
    },
    {
      id: 5,
      nombre: "Daisy Dream Cake",
      categoria: "pasteles",
      etiqueta: "Favorito",
      image: "img/cake5.jpg",
      descripcion: "Pastel blanco con pequeñas margaritas decorativas, acompañado con lirios y claveles.",
      precio: 750    },
    {
      id: 6,
      nombre: "Cherry Cloud Cake",
      categoria: "pasteles",
      etiqueta: "Especial",
      image: "img/cake6.jpg",
      descripcion: "Pastel blanco con detalles rosas y cerezas frescas.",
      precio: 750
    },
    {
      id: 7,
      nombre: "Honey Bloom",
      categoria: "flores",
      etiqueta: "Especial",
      image: "img/ramo1.jpg",
      descripcion: "Girasoles y flores delicadas.",
      precio: 550
    },
    {
      id: 8,
      nombre: "Pink Confetti",
      categoria: "flores",
      etiqueta: "Especial",
      image: "img/ramo2.jpg",
      descripcion: "Mezcla de flores en tonos rosas.",
      precio: 600
    },
    {
      id: 9,
      nombre: "Garden Affair",
      categoria: "flores",
      etiqueta: "Único",
      image: "img/ramo3.jpg",
      descripcion: "Composición orgánica y natural",
      precio: 450
    },
    {
      id: 10,
      nombre: "Blush Étoile",
      categoria: "flores",
      etiqueta: "Coqueto",
      image: "img/ramo4.jpg",
      descripcion: "Flores rosas y tonos suaves.",
      precio: 450
    },
   {
      id: 11,
      nombre: "Fleur Royale",
      categoria: "flores",
      etiqueta: "Elegante",
      image: "img/ramo5.jpg",
      descripcion: "Un ramo elegante y abundante.",
      precio: 550
    }, 
    {
      id: 12,
      nombre: "Golden Hour",
      categoria: "flores",
      etiqueta: "Colorido",
      image: "img/ramo6.jpg",
      descripcion: "Tonos cálidos y dorados.",
      precio: 750
    }, 
    {
      id: 13,
      nombre: "Brownie Blossom",
      categoria: "extras",
      etiqueta: "Favorito",
      image: "img/extra1.jpg",
      descripcion: "Brownie de chocolate decorado con flores comestibles.",
      precio: 75
    }, 
    {
      id: 14,
      nombre: "Rosé Swirl Cake",
      categoria: "extras",
      etiqueta: "Favorito",
      image: "img/extra2.jpg",
      descripcion: "Cinnamon roll cake con decoración rosa.",
      precio: 120
    }, 
    {
      id: 15,
      nombre: "Floral Brownie",
      categoria: "extras",
      etiqueta: "Floral",
      image: "img/extra3.jpg",
      descripcion: "Brownie con decoración de flores de betún.",
      precio: 75
    }, 
    {
      id: 16,
      nombre: "Rosé Garden",
      categoria: "extras",
      etiqueta: "Floral",
      image: "img/extra4.jpg",
      descripcion: "Cupcake con pequeñas rosas de betún.",
      precio: 80
    }, 
    {
      id: 17,
      nombre: "Daisy Dream Cupcake",
      categoria: "extras",
      etiqueta: "Especial",
      image: "img/extra5.jpg",
      descripcion: "Cupcake decorado con margaritas de crema.",
      precio: 75
    }, 
    {
      id: 18,
      nombre: "Vainilla Fleur",
      categoria: "extras",
      etiqueta: "Signature",
      image: "img/extra6.jpg",
      descripcion: "Macarons de vainilla con decoración floral.",
      precio: 60
    }, 
  ];

  // filtro para los productos

const gridProductos = document.getElementById("cherryblossom-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? menucherryblossom
      : menucherryblossom.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/cake1.jpg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = menucherryblossom.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/cake1.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    alert(`¡Gracias por tu pedido en Cherry Blossom! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Año dinámico en el footer
const anioSpan = document.getElementById("anio");
if (anioSpan) {
  anioSpan.textContent = new Date().getFullYear();
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);