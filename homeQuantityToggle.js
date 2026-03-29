export const homeQuantityToggle = (event, id, stock) => {
  const currentCardElement = document.querySelector(`#card${id}`);

  if (!currentCardElement) return; // ✅ safety

  const productQuantity = currentCardElement.querySelector(".productQuantity");

  let quantity =
    parseInt(productQuantity.getAttribute("data-quantity")) || 1;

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

  // ✅ Update UI
  productQuantity.innerText = quantity;
  productQuantity.setAttribute("data-quantity", quantity.toString());

  return quantity;
};