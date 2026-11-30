export function updateCart(cart, productId, change) {
  const result = new Map(cart);
  const quantity = (result.get(productId) ?? 0) + change;

  if (quantity > 0) {
    result.set(productId, quantity);
  } else {
    result.delete(productId);
  }

  return result;
}

export function getCartSummary(cart, products) {
  const items = [];
  let quantity = 0;
  let total = 0;

  for (const product of products) {
    const productQuantity = cart.get(product.id) ?? 0;
    if (productQuantity <= 0) continue;

    const subtotal = product.price * productQuantity;
    items.push({ product, quantity: productQuantity, subtotal });
    quantity += productQuantity;
    total += subtotal;
  }

  return { items, quantity, total };
}
