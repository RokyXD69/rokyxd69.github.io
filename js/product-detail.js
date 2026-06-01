document.addEventListener('DOMContentLoaded', function() {
  const productId = localStorage.getItem("selectedProduct");
  const product = products.find(p => p.id == productId);
  
  if (product) {
    const productImg = document.getElementById("product-img");
    const productName = document.getElementById("product-name");
    const productPrice = document.getElementById("product-price");
    const productDesc = document.getElementById("product-description");
    const productSpecs = document.getElementById("product-specs");
    const addToCartBtn = document.getElementById("add-to-cart-btn");
    
    let currentPrice = product.price;
    if (typeof saleItems !== 'undefined') {
      const saleItem = saleItems.find(item => item.id == productId);
      if (saleItem) {
        currentPrice = saleItem.salePrice;
      }
    }

    if (productImg) {
      productImg.src = product.image;
      productImg.alt = product.name;
      productImg.loading = 'lazy';
    }
    if (productName) productName.textContent = product.name;
    if (productPrice) productPrice.textContent = currentPrice + " €";
    
    document.title = `${product.name} | MotorShop`;
    
    if (productDesc) {
      productDesc.textContent = product.description || getProductDescription(product);
    }
    
    if (productSpecs) {
      productSpecs.innerHTML = "";
      const specs = product.specs || getProductSpecs(product);
      specs.forEach(spec => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${spec.split(':')[0]}:</strong> ${spec.split(':').slice(1).join(':')}`;
        productSpecs.appendChild(li);
      });
    }
    
    if (addToCartBtn) {
      addToCartBtn.onclick = () => {
        try {
          let cart = JSON.parse(localStorage.getItem("cart")) || [];
          const existingItem = cart.find(item => item.id == product.id);
          if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
          } else {
            cart.push({
              id: product.id,
              name: product.name,
              price: currentPrice,
              image: product.image,
              quantity: 1
            });
          }
          localStorage.setItem("cart", JSON.stringify(cart));
          if (typeof updateCartBadge === "function") updateCartBadge();
          alert(`${product.name} dodan u košaricu!`);
        } catch (e) {
          console.error(e);
        }
      };
    }
  } else {
    const main = document.querySelector('main');
    if (main) {
      main.innerHTML = '<h1>Proizvod nije pronađen</h1><p>Preusmjeravanje na početnu stranicu...</p>';
    }
    setTimeout(() => {
      window.location.href = "index.html";
    }, 2000);
  }
});

function getProductDescription(product) {
  const descriptions = {
    "motor": `Vrhunski motocikl s iznimnim performansama, agresivnim dizajnom i najnovijom tehnologijom.`,
    "skuter": `Praktičan i ekonomičan skuter idealan za gradske vožnje.`,
    "dio": `Visokokvalitetan originalni dio za vaš motocikl.`,
    "oprema": `Premium oprema za vašu sigurnost i udobnost.`
  };
  return descriptions[product.category] || "Kvalitetan proizvod za vaše potrebe.";
}

function getProductSpecs(product) {
  const defaultSpecs = {
    "motor": ["Kategorija: Motor", `Cijena: ${product.price} €`, "Status: Na zalihi", "Dostava: 3-5 radnih dana", "Garancija: 2 godine"],
    "skuter": ["Kategorija: Skuter", `Cijena: ${product.price} €`, "Status: Na zalihi", "Registracija: Moguća", "Dostava: 3-5 radnih dana"],
    "dio": ["Kategorija: Dio", `Cijena: ${product.price} €`, "Status: Na zalihi", "Original: Da", "Dostava: 1-3 radna dana"],
    "oprema": ["Kategorija: Oprema", `Cijena: ${product.price} €`, "Status: Na zalihi", "Certifikat: ECE", "Dostava: 2-4 radna dana"]
  };
  return defaultSpecs[product.category] || [`Kategorija: ${product.category}`, `Cijena: ${product.price} €`, "Status: Na zalihi"];
}