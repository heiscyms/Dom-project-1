// 1. Select all buttons and elements
const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const trashButtons = document.querySelectorAll(".fa-trash-alt");
const heartButtons = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");

// 2. Function to calculate and update the total price
function updateTotal() {
  let total = 0;
  // Grab all remaining cards currently in the DOM
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const unitPrice = parseFloat(card.querySelector(".unit-price").textContent);
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  totalDisplay.textContent = total;
}

// 3. Adjust Quantity: "+" Button
plusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // Navigate to the sibling <span> with class "quantity"
    const quantitySpan = this.parentElement.querySelector(".quantity");
    let currentQty = parseInt(quantitySpan.textContent);
    quantitySpan.textContent = currentQty + 1;

    updateTotal();
  });
});

// 4. Adjust Quantity: "-" Button
minusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.parentElement.querySelector(".quantity");
    let currentQty = parseInt(quantitySpan.textContent);

    // Prevent negative quantities
    if (currentQty > 0) {
      quantitySpan.textContent = currentQty - 1;
      updateTotal();
    }
  });
});

// 5. Delete Item from Cart
trashButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // .closest(".card") finds the parent product card and removes it
    const card = this.closest(".card");
    card.remove();

    // Recalculate total after removal
    updateTotal();
  });
});

// 6. Like Item (Toggle Heart Color)
heartButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // Toggles the "liked" CSS class on and off
    this.classList.toggle("liked");
  });
});