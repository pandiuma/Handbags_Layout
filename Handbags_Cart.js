let cart = [
    { id: 1, name: "Blue Leather Bag", price: 960, qty: 1, img: "Images/Cart1.jpg" },
    { id: 2, name: "Brown Leather Bag", price: 1120, qty: 1, img: "Images/Cart2.jpg" },
    { id: 3, name: "Black Leather Bag", price: 960, qty: 3, img: "Images/Cart3.jpg" },
    { id: 4, name: "Pink Leather Bag", price: 1250, qty: 1, img: "Images/Cart4.jpg" }
];
function renderCart() {
    const container = document.getElementById("cartItemsContainer");
    container.innerHTML = "";

    cart.forEach(item => {
        container.innerHTML += `
      <div class="d-flex align-items-center border-bottom pb-3 mb-3">
        
        <img src="${item.img}" width="80" class="me-3 rounded">

        <div class="flex-grow-1">
          <h6 class="mb-1">${item.name}</h6>
          <strong class="text-dark">$${item.price.toFixed(2)}</strong>

          <div class="d-flex align-items-center mt-2">
           <button class="btn btn-light btn-sm" onclick="updateQty(${item.id}, -1)">−</button>
            <span class="mx-3 fw-bold">${item.qty}</span>
            <button class="btn btn-light btn-sm" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>

        <button class="btn btn-sm btn-outline-danger ms-3" onclick="removeItem(${item.id})">
          🗑
        </button>

      </div>
    `;
    });

    updateTotal();
}
function updateQty(id, change) {
    const item = cart.find(x => x.id === id);
    if (!item) return;

    item.qty += change;

    if (item.qty < 1) item.qty = 1;

    renderCart();
}

function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    renderCart();
}
function updateTotal() {
    let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    document.getElementById("cartTotal").textContent = "$" + total.toLocaleString();
    let savings = 1500;
    document.getElementById("cartSavings").textContent =
        total > 0 ? `You Save $${savings.toLocaleString()} on this Order.` : "";
}
renderCart();

document.querySelector("#openCheckout").addEventListener("click", function () {
    const cartModal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
    cartModal.hide();

    setTimeout(() => {
        new bootstrap.Modal(document.getElementById('checkoutModal')).show();
    }, 300);
});

document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
    radio.addEventListener('change', function () {
        const cardSection = document.getElementById('cardDetails');
        if (this.value === 'card') {
            cardSection.classList.remove('d-none');
        } else {
            cardSection.classList.add('d-none');
        }
    });
});
function applyDiscount() {
    let code = document.getElementById("discountCode").value;
    let msg = document.getElementById("discountMsg");

    if (code === "LUXE10") {
        msg.innerHTML = "Discount Applied: 10% OFF!";
    } else if (code.trim() === "") {
        msg.innerHTML = "Please enter a code.";
    } else {
        msg.innerHTML = "Invalid Code.";
    }
}

function processPayment() {
    alert("Processing Payment...");
}