const saleItems = [
  {
    id: 1,
    name: "Yamaha YZF-R1",
    originalPrice: 18000,
    salePrice: 15999,
    discount: 11,
    category: "motor",
    image: "images/2026_YZF-R1_DPBMC_AUS_STU_001_750x600.jpg",
    description: "Yamaha R1 je vrhunski sportski motocikl s iznimnim performansama, agresivnim dizajnom i tehnologijom preuzetom iz MotoGP-a."
  },
  {
    id: 4,
    name: "Kaciga AGV",
    originalPrice: 600,
    salePrice: 499,
    discount: 17,
    category: "oprema",
    image: "images/oprema/8200124-1902-r3_s-r10-helmet_abdb0829-511c-483a-9bed-4a82ab5a855a-1.webp",
    description: "Premium integralna kaciga s naprednom tehnologijom za maksimalnu sigurnost i udobnost."
  },
  {
    id: 9,
    name: "Pirelli Diablo Rosso IV",
    originalPrice: 280,
    salePrice: 229,
    discount: 18,
    category: "dio",
    image: "images/djelovi/pirelli_moto_diablo_rosso_4_base_992x992.png",
    description: "Visokokvalitetne sportske gume za suho i vlažno vrijeme."
  },
  {
    id: 8,
    name: "Honda PCX 125",
    originalPrice: 3200,
    salePrice: 2899,
    discount: 9,
    category: "skuter",
    image: "images/25YM_PCX_04.jpg",
    description: "Moderan i praktičan skuter s ekonomičnom potrošnjom i ugodnom vožnjom."
  }
];

function renderSalesSection() {
  const salesContainer = document.getElementById("sales");
  if (!salesContainer) return;

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 7);
  const formattedDate = endDate.toLocaleDateString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  let salesHTML = `
    <div class="sales-section">
      <h2>🔥 AKCIJA - PRIPREMA ZA SEZONU! 🔥</h2>
      <p>Ne propustite priliku - ograničene količine po promotivnim cijenama!</p>
      <div class="sales-countdown">⏰ Akcija traje do ${formattedDate}</div>
      <div class="sales-products-grid">
  `;

  saleItems.forEach(item => {
    salesHTML += `
      <div class="sales-product-card">
        <div class="sale-badge">-${item.discount}%</div>
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="sales-product-info">
          <h3>${item.name}</h3>
          <p>
            <span class="original-price">${item.originalPrice} €</span>
            <span class="sale-price">${item.salePrice} €</span>
          </p>
          <p style="font-size: 0.85rem; color: #64748b; margin-bottom: 1rem;">${item.description.substring(0, 80)}...</p>
          <button class="add-sale-to-cart" data-id="${item.id}">
            🛒 Dodaj u košaricu
          </button>
        </div>
      </div>
    `;
  });

  salesHTML += `</div></div>`;
  salesContainer.innerHTML = salesHTML;
}

function updateProductsWithSalePrices() {
  if (typeof products !== 'undefined') {
    products.forEach(product => {
      const saleItem = saleItems.find(item => item.id === product.id);
      if (saleItem) {
        product.price = saleItem.salePrice;
        product.onSale = true;
        product.originalPrice = saleItem.originalPrice;
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', function() {
  renderSalesSection();
  updateProductsWithSalePrices();
});