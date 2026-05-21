export const getCart = () => {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

export const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

export const addToCart = (dish) => {
  const cart = getCart();

  const existing = cart.find((item) => item._id === dish._id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      _id: dish._id,
      name: dish.dishName,
      price: dish.price,
      quantity: 1,
    });
  }

  saveCart(cart);
  return cart;
};

export const updateQuantity = (id, amount) => {
  const cart = getCart();
  const updated = cart.map((item) =>
    item._id === id
      ? { ...item, quantity: Math.max(1, item.quantity + amount) }
      : item
  );

  saveCart(updated);
  return updated;
};

export const removeFromCart = (id) => {
  const cart = getCart();

  const updated = cart.filter((item) => item._id !== id);

  saveCart(updated);
  return updated;
};

export const clearCart = () => {
  localStorage.removeItem("cart");
};
