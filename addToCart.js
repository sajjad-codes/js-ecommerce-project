import { showToast } from "./showToast";
import { updateCartValue } from "./updateCartValue";

// -----------------------------------------------------
// to add the data into localStorage (USER BASED)
// --------------------------------------------------------
export const addToCart = (event, id, stock) => {

  // ✅ USER CHECK
  let user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    alert("Please login first!");
    return;
  }

  let cartKey = `cart_${user.email}`;

  // ✅ GET USER CART
  let arrLocalStorageProduct =
    JSON.parse(localStorage.getItem(cartKey)) || [];

  const currentProdElem = document.querySelector(`#card${id}`);
  if (!currentProdElem) return;

  let quantity =
    currentProdElem.querySelector(".productQuantity").innerText;

  let price =
    currentProdElem.querySelector(".productPrice").innerText;

  price = price.replace("₹", "");

  quantity = Number(quantity);
  price = Number(price);

  // ✅ CHECK EXISTING PRODUCT
  let existingProd = arrLocalStorageProduct.find(
    (curProd) => curProd.id === Number(id)
  );

  if (existingProd) {
    // 👉 update quantity instead of blocking
    existingProd.quantity += quantity;
    existingProd.price = existingProd.quantity * price;

    // update array
    arrLocalStorageProduct = arrLocalStorageProduct.map((curProd) =>
      curProd.id === id ? existingProd : curProd
    );

    localStorage.setItem(cartKey, JSON.stringify(arrLocalStorageProduct));

    updateCartValue(arrLocalStorageProduct);
    showToast("add", id);
    return;
  }

  // ✅ NEW PRODUCT ADD
 let newProduct = {
  id: Number(id),
  quantity,
  price: quantity * price,
};

  arrLocalStorageProduct.push(newProduct);

  // ✅ SAVE
  localStorage.setItem(cartKey, JSON.stringify(arrLocalStorageProduct));

  // ✅ UPDATE UI
  updateCartValue(arrLocalStorageProduct);

  // ✅ TOAST
  showToast("add", id);
};