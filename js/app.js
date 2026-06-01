document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById("product-list");
  const buttons = document.querySelectorAll(".filters button");
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menu-btn");
  const searchInput = document.getElementById("searchInput");
  const salesContainer = document.getElementById("sales");

  menuBtn.onclick = () => nav.classList.toggle("active");

  window.openProduct = function(id) {
    localStorage.setItem("selectedProduct", id);
    window.location.href = "product.html";
  };

  function addToCart(id, isSale = false) {
    try {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let product;
      if (isSale) {
        const saleItem = saleItems.find(s => s.id === id);
        if (saleItem) {
          product = {
            id: saleItem.id,
            name: saleItem.name,
            price: saleItem.salePrice,
            image: saleItem.image
          };
        }
      } else {
        product = products.find(p => p.id === id);
      }
      if (product) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Dodano u košaricu!");
      }
    } catch (e) {
      console.error('Error adding to cart:', e);
      alert('Greška pri dodavanju u košaricu.');
    }
  }

  function renderProducts(items) {
    const fragment = document.createDocumentFragment();
    items.forEach(p => {
      const div = document.createElement('div');
      div.className = 'product';
      div.innerHTML = `
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <h3>${p.name}</h3>
        <p>${p.price} €</p>
        <button class="add-to-cart-btn" data-id="${p.id}">Dodaj u košaricu</button>
        <button class="details-btn" data-id="${p.id}">Detalji</button>
      `;
      fragment.appendChild(div);
    });
    list.innerHTML = '';
    list.appendChild(fragment);
  }

  // Event delegation for product list
  list.addEventListener('click', (e) => {
    const target = e.target;
    if (target.classList.contains('add-to-cart-btn')) {
      const id = Number(target.dataset.id);
      addToCart(id);
    } else if (target.classList.contains('details-btn')) {
      const id = Number(target.dataset.id);
      openProduct(id);
    }
  });

  // Event delegation for sales
  if (salesContainer) {
    salesContainer.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-sale-to-cart')) {
        const id = Number(e.target.dataset.id);
        addToCart(id, true);
      }
    });
  }

  buttons.forEach(btn => {
    btn.onclick = () => {
      const cat = btn.dataset.category;
      if (cat === "all") renderProducts(products);
      else renderProducts(products.filter(p => p.category === cat));
    };
  });

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(query)
    );
    renderProducts(filtered);
  });

  renderProducts(products);
  renderSalesSection();
});



