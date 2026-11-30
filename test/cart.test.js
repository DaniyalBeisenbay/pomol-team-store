import assert from 'node:assert/strict';
import test from 'node:test';
import { getCartSummary, updateCart } from '../src/cart.js';
import { products } from '../src/products.js';

test('adding the same product increases its quantity and preserves the original cart', () => {
  const cart = new Map([['ethiopia', 1]]);
  const updated = updateCart(cart, 'ethiopia', 1);

  assert.equal(updated.get('ethiopia'), 2);
  assert.equal(cart.get('ethiopia'), 1);
});

test('subtracting the full quantity deletes the product', () => {
  const cart = new Map([['ethiopia', 2]]);
  const updated = updateCart(cart, 'ethiopia', -2);

  assert.equal(updated.has('ethiopia'), false);
});

test('summary adds the subtotals and quantities of all selected products', () => {
  const cart = new Map([['ethiopia', 2], ['brazil', 1]]);
  const summary = getCartSummary(cart, products);

  assert.equal(summary.total, 13_700);
  assert.equal(summary.quantity, 3);
  assert.deepEqual(summary.items.map(({ subtotal }) => subtotal), [9800, 3900]);
});
