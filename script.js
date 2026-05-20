(function () {
  const CART_KEY = 'stride_cart_v1';

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function formatMoney(n) {
    const num = Number(n);
    return '$' + (Number.isFinite(num) ? num.toFixed(2) : '0.00');
  }

  function getProductDataFromCard(card) {
    const id = card.getAttribute('data-product-id') || '';
    const name = (card.querySelector('h3')?.textContent || '').trim();
    const priceText = (card.querySelector('.product-price')?.textContent || '').trim();
    const price = Number(priceText.replace(/[^0-9.]/g, ''));
    const img = card.querySelector('img.product-image')?.src || '';
    return { id, name, price, img };
  }

  function addToCart(product) {
    if (!product || !product.id) return;
    const cart = loadCart();
    const existing = cart[product.id];
    if (existing) {
      existing.qty += 1;
    } else {
      cart[product.id] = { ...product, qty: 1 };
    }
    saveCart(cart);
  }

  function computeTotals(cart) {
    const items = Object.values(cart);
    const subtotal = items.reduce((sum, it) => sum + (Number(it.price) || 0) * (it.qty || 0), 0);
    // Simple estimate: free shipping over $150, else $10
    const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 10;
    return {
      subtotal,
      shipping,
      total: subtotal + shipping,
      itemCount: items.reduce((sum, it) => sum + (it.qty || 0), 0)
    };
  }

  function renderCartFromStorage() {
    const cart = loadCart();
    const emptyEl = document.getElementById('cart-empty');
    const itemsEl = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal');
    const shippingEl = document.getElementById('cart-shipping');
    const totalEl = document.getElementById('cart-total');

    if (!itemsEl) return; // Not on cart page

    const { subtotal, shipping, total } = computeTotals(cart);

    subtotalEl && (subtotalEl.textContent = formatMoney(subtotal));
    shippingEl && (shippingEl.textContent = formatMoney(shipping));
    totalEl && (totalEl.textContent = formatMoney(total));

    const items = Object.values(cart);
    if (!items.length) {
      emptyEl && (emptyEl.style.display = 'block');
      itemsEl.innerHTML = '';
      return;
    }

    emptyEl && (emptyEl.style.display = 'none');

    itemsEl.innerHTML = items
      .map((it) => {
        return `
          <div class="cart-item" data-cart-item-id="${it.id}">
            <img class="cart-item-image" src="${it.img || ''}" alt="${it.name || 'Product'}" />
            <div class="cart-item-meta">
              <h4 class="cart-item-title">${it.name || ''}</h4>
              <div class="cart-item-price">${formatMoney(it.price)}</div>
              <div class="cart-item-qty">
                <button class="qty-btn" data-action="dec" type="button">-</button>
                <span class="qty-value">${it.qty || 1}</span>
                <button class="qty-btn" data-action="inc" type="button">+</button>
              </div>
            </div>
            <div class="cart-item-actions">
              <div class="cart-item-total">${formatMoney((Number(it.price) || 0) * (it.qty || 0))}</div>
              <button class="remove-item" type="button" data-action="remove">Remove</button>
            </div>
          </div>
        `;
      })
      .join('');

    itemsEl.addEventListener('click', (e) => {
      const target = e.target;
      const row = target.closest('.cart-item');
      if (!row) return;

      const id = row.getAttribute('data-cart-item-id');
      const actionBtn = target.closest('button');
      const action = actionBtn?.getAttribute('data-action');

      if (!id) return;

      const cartNow = loadCart();
      const item = cartNow[id];
      if (!item) return;

      if (action === 'dec') {
        item.qty = (item.qty || 1) - 1;
        if (item.qty <= 0) delete cartNow[id];
      } else if (action === 'inc') {
        item.qty = (item.qty || 1) + 1;
      } else if (action === 'remove') {
        delete cartNow[id];
      }

      saveCart(cartNow);
      renderCartFromStorage();
    });

    const clearBtn = document.querySelector('.cart-clear');
    clearBtn &&
      (clearBtn.onclick = () => {
        localStorage.removeItem(CART_KEY);
        renderCartFromStorage();
      });
  }

  function initShopAddToCart() {
    const shop = document.getElementById('shop-grid');
    if (!shop) return;

    shop.addEventListener('click', (e) => {
      const btn = e.target.closest('.add-to-cart');
      if (!btn) return;

      const card = btn.closest('.product-card');
      if (!card) return;

      const product = getProductDataFromCard(card);
      addToCart(product);

      // Provide a tiny feedback without redirect
      btn.textContent = 'Added!';
      setTimeout(() => {
        btn.textContent = 'Add to Cart';
      }, 900);
    });
  }

  window.renderCartFromStorage = renderCartFromStorage;

  document.addEventListener('DOMContentLoaded', () => {
    initShopAddToCart();
    // cart.html calls renderCartFromStorage via inline script
    // but index.html should still work even if renderCartFromStorage is not needed.
  });
})();

