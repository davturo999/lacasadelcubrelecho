const WHATSAPP_NUMBER = "573202274732";
const productGrid = document.getElementById("productGrid");
const categoryFilters = document.getElementById("categoryFilters");

const formatPrice = value => new Intl.NumberFormat("es-CO", {
  style: "currency", currency: "COP", maximumFractionDigits: 0
}).format(value);

function renderProducts(category = "Todos") {
  const visibleProducts = category === "Todos"
    ? productos
    : productos.filter(product => product.categoria === category);

  productGrid.innerHTML = visibleProducts.map((product, index) => {
    const message = `Hola, estoy interesado(a) en ${product.nombre}. ¿Me pueden dar más información?`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    return `
      <article class="product-card" style="animation-delay:${index * 90}ms">
        <div class="product-photo">
          <img src="${product.foto}" alt="${product.nombre}" loading="lazy">
          ${product.etiqueta ? `<span class="product-tag">${product.etiqueta}</span>` : ""}
        </div>
        <div class="product-info">
          <h3>${product.nombre}</h3>
          <p>${product.descripcion}</p>
          <div class="product-bottom">
            <span class="product-price">${formatPrice(product.valor)}</span>
            <a class="product-buy" href="${whatsappUrl}" target="_blank" rel="noopener">Consultar ↗</a>
          </div>
        </div>
      </article>`;
  }).join("");

  if (!visibleProducts.length) {
    productGrid.innerHTML = '<p>No hay productos en esta categoría por ahora.</p>';
  }
}

categoryFilters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  categoryFilters.querySelectorAll(".filter-chip").forEach(chip => chip.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.category);
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  menuToggle.textContent = isOpen ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

// Animaciones de entrada al hacer scroll. Respeta la preferencia de movimiento reducido.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
}

document.getElementById("currentYear").textContent = new Date().getFullYear();
renderProducts();