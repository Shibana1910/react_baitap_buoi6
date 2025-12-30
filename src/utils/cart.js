export const getCart = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};

export const addToCart = (id) => {
  const cart = getCart();
  cart.push(id.toString());
  localStorage.setItem("cart", JSON.stringify(cart));
};

export const removeFromCart = (id) => {
  const cart = getCart();
  const newCart = cart.filter(itemId => itemId !== id.toString());
  localStorage.setItem("cart", JSON.stringify(newCart));
};

export const getCartCount = () => {
  return getCart().length;
};
