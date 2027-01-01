const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const productCards = [...document.querySelectorAll('.product-card')];
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
const emptyState = document.getElementById('emptyState');
let cartItems = 0;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function filterProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  productCards.forEach(card => {
    const matches = card.dataset.name.includes(query) ||
      card.dataset.category.toLowerCase().includes(query) ||
      card.textContent.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  emptyState.hidden = visible !== 0;
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  filterProducts();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

searchInput.addEventListener('input', filterProducts);

document.querySelectorAll('.category-card').forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    let visible = 0;
    productCards.forEach(card => {
      const matches = card.dataset.category === category;
      card.hidden = !matches;
      if (matches) visible++;
    });
    searchInput.value = '';
    emptyState.hidden = visible !== 0;
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

document.getElementById('clearFilter').addEventListener('click', () => {
  searchInput.value = '';
  productCards.forEach(card => card.hidden = false);
  emptyState.hidden = true;
});

document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => {
    cartItems++;
    cartCount.textContent = cartItems;
    showToast(`${button.dataset.product} added to your cart`);
  });
});

document.getElementById('cartButton').addEventListener('click', () => {
  showToast(cartItems === 0
    ? 'Your cart is empty. Add a product to get started!'
    : `You have ${cartItems} item(s) in your cart.`);
});
