document.addEventListener("DOMContentLoaded", () => {
  const cartItemsList = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");
  const clearButton = document.getElementById("clear-cart");
  let total = 0;

  document.querySelectorAll("button[data-name]").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = parseFloat(button.dataset.price);

      const li = document.createElement("li");
      li.textContent = `${name} - ₹${price}`;
      cartItemsList.appendChild(li);

      total += price;
      totalElement.textContent = `Total Bill: ₹${total}`;
    });
  });

  clearButton.addEventListener("click", () => {
    cartItemsList.innerHTML = "";
    total = 0;
    totalElement.textContent = "Total Bill: ₹0";
  });
});
