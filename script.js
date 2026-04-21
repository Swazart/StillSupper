// ─── CART STATE ───
const CART_KEY = 'stillsupper_cart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadges();
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(c => c.id === item.id);
  if (!existing) {
    cart.push(item);
    saveCart(cart);
    showToast(`${item.name} added to cart`);
  } else {
    showToast(`${item.name} already in cart`);
  }
}

function removeFromCart(id) {
  const cart = getCart().filter(c => c.id !== id);
  saveCart(cart);
}

function updateCartBadges() {
  const count = getCart().length;
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ─── TOAST ───
function showToast(msg) {
  const existing = document.querySelector('.ss-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'ss-toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:32px; left:50%; transform:translateX(-50%);
    background:#1A1A2E; color:#fff; padding:12px 28px; border-radius:8px;
    font-family:'Lato',sans-serif; font-size:14px; font-weight:700;
    box-shadow:0 4px 20px rgba(0,0,0,0.25); z-index:9999;
    border-left:4px solid #C0963C;
    animation: slideUp 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

// ─── NAV HAMBURGER ───
function initNav() {
  const hamburger = document.querySelector('.nav-hamburger');
  const links = document.querySelector('.nav-links');
  if (hamburger && links) {
    hamburger.addEventListener('click', () => links.classList.toggle('open'));
  }
  updateCartBadges();
}

// ─── PEOPLE SELECTOR ───
function initPeopleSelector() {
  const btns = document.querySelectorAll('.people-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updatePricing(parseInt(btn.dataset.count));
    });
  });
}

function updatePricing(count) {
  const basePrice = 32;
  const total = basePrice * count;
  const el = document.getElementById('total-price');
  if (el) el.textContent = `$${total}`;
}

// ─── BEVERAGE TOGGLE ───
function initBeverageToggle() {
  const addBev = document.getElementById('add-beverage-btn');
  if (addBev) {
    addBev.addEventListener('click', () => {
      const box = document.getElementById('beverage-added');
      if (box) {
        box.style.display = 'flex';
        addBev.textContent = '✓ Beverage Added';
        addBev.style.background = '#1A1A2E';
        addBev.style.color = '#C0963C';
        addBev.style.borderColor = '#1A1A2E';
      }
    });
  }
}

// ─── TESTIMONIAL CAROUSEL ───
function initCarousel() {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!cards.length) return;
  let current = 0;

  function show(i) {
    cards.forEach((c, idx) => c.style.display = idx === i ? 'block' : 'none');
    dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
    current = i;
  }

  dots.forEach((d, i) => d.addEventListener('click', () => show(i)));

  // Auto-advance
  setInterval(() => show((current + 1) % cards.length), 4500);
  show(0);
}

// ─── CHECKOUT FORM VALIDATION ───
function initForms() {
  document.querySelectorAll('form[data-validate]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const inputs = form.querySelectorAll('[required]');
      let valid = true;
      inputs.forEach(inp => {
        inp.style.borderColor = '';
        if (!inp.value.trim()) {
          inp.style.borderColor = '#e05c5c';
          valid = false;
        }
      });
      if (valid) {
        const next = form.dataset.next;
        if (next) window.location.href = next;
      }
    });
  });
}

// ─── NEWSLETTER ───
function initNewsletter() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input && input.value.trim()) {
        showToast('You\'re on the list! 🌍');
        input.value = '';
      }
    });
  });
}

// ─── PEOPLE COUNT FOR CART ───
function initCartPage() {
  const cart = getCart();
  renderCartItems(cart);
  renderOrderSummary(cart);
}

function renderCartItems(cart) {
  const container = document.getElementById('cart-items');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <p style="font-family:'Playfair Display',serif;font-size:24px;color:#888;margin-bottom:20px;">Your cart is empty</p>
        <a href="menu.html" class="btn-primary">Explore Countries</a>
      </div>`;
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="experience-card">
      <div class="experience-header">
        <span style="font-size:18px;">${item.flag}</span>
        <h3>${item.name} Experience</h3>
        <button onclick="removeFromCart('${item.id}'); initCartPage();"
          style="margin-left:auto;background:none;border:none;color:rgba(255,255,255,0.5);font-size:18px;cursor:pointer;">✕</button>
      </div>
      <div class="experience-body">
        <img class="experience-dish-img" src="https://picsum.photos/seed/${item.id}dish/200/160" alt="${item.name} dish">
        <div class="experience-courses">
          <div class="course-item"><div class="course-item-label">Starter</div><div class="course-item-name">${item.starter}</div></div>
          <div class="course-item"><div class="course-item-label">Main Course</div><div class="course-item-name">${item.main}</div></div>
          <div class="course-item"><div class="course-item-label">Dessert</div><div class="course-item-name">${item.dessert}</div></div>
          <div class="course-item"><div class="course-item-label">Beverage</div>
            ${item.beverage ? `<div class="course-item-beverage">+ ${item.beverage}</div>` : `<div style="font-size:14px;color:#888;">None added</div>`}
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:#1A1A2E;">$${item.price}</div>
          <div style="font-size:13px;color:#888;">per person</div>
          <div style="margin-top:12px;display:flex;align-items:center;gap:8px;">
            <button onclick="changeQty('${item.id}',-1)" style="width:28px;height:28px;border-radius:50%;border:1.5px solid #ccc;background:white;font-size:16px;cursor:pointer;">−</button>
            <span id="qty-${item.id}" style="font-weight:700;">${item.qty || 1}</span>
            <button onclick="changeQty('${item.id}',1)" style="width:28px;height:28px;border-radius:50%;border:1.5px solid #ccc;background:white;font-size:16px;cursor:pointer;">+</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(c => c.id === id);
  if (item) {
    item.qty = Math.max(1, (item.qty || 1) + delta);
    saveCart(cart);
    renderCartItems(cart);
    renderOrderSummary(cart);
  }
}

function renderOrderSummary(cart) {
  const container = document.getElementById('order-summary-lines');
  if (!container) return;
  const subtotal = cart.reduce((s, i) => s + (i.price * (i.qty || 1)), 0);
  const delivery = subtotal > 0 ? 0 : 0;
  const total = subtotal + delivery;
  container.innerHTML = `
    ${cart.map(i => `<div class="order-line"><span>${i.name} Experience × ${i.qty||1}</span><span>$${i.price * (i.qty||1)}</span></div>`).join('')}
    <div class="order-line"><span>Delivery</span><span style="color:#C0963C;">Free</span></div>
    <div class="order-line-total"><span>Total</span><span>$${total}</span></div>
  `;
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initPeopleSelector();
  initBeverageToggle();
  initCarousel();
  initForms();
  initNewsletter();
  if (document.getElementById('cart-items')) initCartPage();
});

// CSS animation for toast
const style = document.createElement('style');
style.textContent = `@keyframes slideUp { from { opacity:0; transform:translateX(-50%) translateY(16px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }`;
document.head.appendChild(style);
