import { getCartSummary, updateCart } from './cart.js';
import { products } from './products.js';

const productList = document.querySelector('#product-list');
const cartItems = document.querySelector('#cart-items');
const emptyMessage = document.querySelector('#cart-empty');
const cartTotal = document.querySelector('#cart-total');
const cartCount = document.querySelector('#cart-count');
const cartStatus = document.querySelector('#cart-status');
const currency = new Intl.NumberFormat('ru-KZ', {
  style: 'currency',
  currency: 'KZT',
  maximumFractionDigits: 0,
});
let cart = new Map();

function renderCart() {
  const { items, quantity, total } = getCartSummary(cart, products);

  cartCount.textContent = quantity;
  cartTotal.textContent = currency.format(total);
  emptyMessage.hidden = items.length > 0;
  cartItems.innerHTML = items.map(({ product, quantity, subtotal }) => `
    <li class="cart-row">
      <div class="row-label"><strong>${product.name}</strong><span>${currency.format(subtotal)}</span></div>
      <div class="row-controls">
        <button type="button" data-id="${product.id}" data-action="decrease" aria-label="Убавить: ${product.name}">−</button>
        <span aria-label="Количество">${quantity}</span>
        <button type="button" data-id="${product.id}" data-action="increase" aria-label="Добавить: ${product.name}">+</button>
      </div>
      <button type="button" class="remove" data-id="${product.id}" data-action="remove" aria-label="Удалить: ${product.name}">Удалить</button>
    </li>
  `).join('');
}

function handleCartClick(event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const { id, action } = button.dataset;
  const currentQuantity = cart.get(id) ?? 0;
  const change = { add: 1, increase: 1, decrease: -1, remove: -currentQuantity }[action];
  cart = updateCart(cart, id, change);
  renderCart();

  const product = products.find(({ id: productId }) => productId === id);
  cartStatus.textContent = `${product.name}, в корзине: ${cart.get(id) ?? 0}. Итого: ${cartTotal.textContent}.`;

  if (action !== 'add') {
    const nextFocus = cartItems.querySelector(`[data-id="${id}"][data-action="${action}"]`)
      ?? cartItems.querySelector('button')
      ?? productList.querySelector(`[data-id="${id}"]`);
    nextFocus.focus();
  }
}

productList.innerHTML = products.map((product) => `
  <article class="card">
    <div class="product-art ${product.color}" aria-hidden="true">
      <div class="pack"><div class="pack-label"><span>помол.</span><small>${product.name}</small></div></div>
    </div>
    <div class="card-body">
      <p class="origin">${product.origin} · 250 г</p>
      <h3>${product.name}</h3>
      <p class="notes">${product.notes}</p>
      <div class="card-bottom">
        <strong>${currency.format(product.price)}</strong>
        <button type="button" class="add" data-id="${product.id}" data-action="add" aria-label="В корзину: ${product.name}">В корзину</button>
      </div>
    </div>
  </article>
`).join('');

productList.addEventListener('click', handleCartClick);
cartItems.addEventListener('click', handleCartClick);
renderCart();
