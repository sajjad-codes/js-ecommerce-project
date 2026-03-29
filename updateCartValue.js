const cartValue = document.querySelector("#cartValue");

export const updateCartValue = (cartProducts) => {
  if (!cartValue) return; // ✅ safety

  cartValue.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> ${cartProducts.length}`;
};