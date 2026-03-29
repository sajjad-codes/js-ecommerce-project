import { getCartProductFromLS } from "./getCartProducts";
import { updateCartProductTotal } from "./updateCartProductTotal";

export const incrementDecrement = (event, id, stock, price) => {
  const currentCardElement = document.querySelector(`#card${id}`);
  if (!currentCardElement) return;

  const productQuantity = currentCardElement.querySelector(".productQuantity");
  const productPrice = currentCardElement.querySelector(".productPrice");

  let quantity = 1;
  let localStoragePrice = 0;

  // ✅ USER BASED CART KEY
  let user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    alert("Please login first!");
    return;
  }

  let cartKey = `cart_${user.email}`;

  // ✅ GET DATA FROM USER CART
  let localCartProducts = JSON.parse(localStorage.getItem(cartKey)) || [];

  let existingProd = localCartProducts.find((curProd) => curProd.id === Number(id));

  if (existingProd) {
    quantity = existingProd.quantity;
    localStoragePrice = existingProd.price;
  } else {
    localStoragePrice = price;
  }

  // ✅ Increment
  if (event.target.classList.contains("cartIncrement")) {
    if (quantity < stock) {
      quantity += 1;
    } else {
      quantity = stock;
    }
  }

  // ✅ Decrement
  if (event.target.classList.contains("cartDecrement")) {
    if (quantity > 1) {
      quantity -= 1;
    }
  }

  // ✅ Update price
  localStoragePrice = Number((price * quantity).toFixed(2));

  let updatedCart = { id, quantity, price: localStoragePrice };

  // ✅ Update array
  updatedCart = localCartProducts.map((curProd) =>
    curProd.id === id ? updatedCart : curProd
  );

  // ✅ SAVE IN USER CART
  localStorage.setItem(cartKey, JSON.stringify(updatedCart));

  // ✅ UI update
  productQuantity.innerText = quantity;
  productPrice.innerText = `₹${localStoragePrice}`;

  // ✅ TOTAL UPDATE
  updateCartProductTotal();
};