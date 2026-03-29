import { getCartProductFromLS } from "./getCartProducts";

export const updateCartProductTotal = () => {
  const productSubTotal = document.querySelector(".productSubTotal");
  const productFinalTotal = document.querySelector(".productFinalTotal");

  let localCartProducts = getCartProductFromLS();

  let totalProductPrice = localCartProducts.reduce((accum, curElem) => {
    let productPrice = Number(curElem.price) || 0;
    return accum + productPrice;
  }, 0);

  // ✅ safety check (important)
  if (productSubTotal) {
    productSubTotal.textContent = `₹${totalProductPrice}`;
  }

  if (productFinalTotal) {
    productFinalTotal.textContent = `₹${totalProductPrice + 50}`;
  }
};