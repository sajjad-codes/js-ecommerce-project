import { getCartProductFromLS } from "./getCartProducts";
import { showToast } from "./showToast";
import { updateCartProductTotal } from "./updateCartProductTotal";
import { updateCartValue } from "./updateCartValue";

export const removeProdFromCart = (id) => {

  // ✅ USER CHECK
  let user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    alert("Please login first!");
    return;
  }

  let cartKey = `cart_${user.email}`;

  // ✅ GET USER CART
  let cartProducts = JSON.parse(localStorage.getItem(cartKey)) || [];

  // ✅ REMOVE PRODUCT
  cartProducts = cartProducts.filter((curProd) => curProd.id !== id);

  // ✅ SAVE BACK TO USER CART
  localStorage.setItem(cartKey, JSON.stringify(cartProducts));

  // ✅ REMOVE FROM UI
  let removeDiv = document.getElementById(`card${id}`);
  if (removeDiv) {
    removeDiv.remove();

    showToast("delete", id);
  }

  // ✅ UPDATE TOTAL
  updateCartProductTotal();

  // ✅ UPDATE CART COUNT
  updateCartValue(cartProducts);
};