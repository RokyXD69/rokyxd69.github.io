document.addEventListener('DOMContentLoaded', () => {
  const cartItems = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
  } catch (e) {
    console.error(e);
    cart = [];
  }

  function renderCart() {
    if (!cartItems) return;
    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartItems.innerHTML = `<p style="text-align:center; padding: 2rem; color: var(--gray);">Vaša košarica je prazna.</p>`;
      if (totalEl) totalEl.textContent = "Ukupno: 0 €";
      return;
    }

    cart.forEach((item, index) => {
      const qty = item.quantity || 1;
      const itemTotal = item.price * qty;
      total += itemTotal;

      const div = document.createElement('div');
      div.className = 'product';
      div.style.display = 'flex';
      div.style.alignItems = 'center';
      div.style.justifyContent = 'space-between';
      div.style.padding = '1rem';
      div.style.margin = '1rem 0';
      
      div.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
          <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
          <div>
            <h3>${item.name}</h3>
            <p>${item.price} € x ${qty}</p>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 1rem;">
          <span style="font-weight: bold;">${itemTotal} €</span>
          <button onclick="removeItem(${index})" style="width: auto; margin: 0; padding: 5px 10px; background: var(--accent);">Ukloni</button>
        </div>
      `;
      cartItems.appendChild(div);
    });

    if (totalEl) {
      totalEl.textContent = "Ukupno: " + total + " €";
    }
  }

  window.removeItem = function(index) {
    cart.splice(index, 1);
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
      if (typeof updateCartBadge === "function") updateCartBadge();
    } catch (e) {
      console.error(e);
    }
    renderCart();
  };

  renderCart();
});