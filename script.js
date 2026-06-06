// Cart helpers (global)
function getCart() {
  const uid = localStorage.getItem('uid') || 'guest';
  return JSON.parse(localStorage.getItem(`cart_${uid}`)) || [];
}
function saveCart(cart) {
  const uid = localStorage.getItem('uid') || 'guest';
  localStorage.setItem(`cart_${uid}`, JSON.stringify(cart));
}
function addToCart(product) {
  let cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if(existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });
  saveCart(cart);
  alert('Added to cart!');
}
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
  location.reload();
}
// Auth UI (runs after DOM)
document.addEventListener('DOMContentLoaded', () => {
  const userSpan = document.getElementById('userEmail');
  const logoutBtn = document.getElementById('logoutBtn');
  if(auth && userSpan) {
    auth.onAuthStateChanged(user => {
      if(user) {
        if(userSpan) userSpan.innerText = user.email;
        if(logoutBtn) logoutBtn.style.display = 'inline-block';
        localStorage.setItem('uid', user.uid);
      } else {
        if(userSpan) userSpan.innerText = 'Guest';
        if(logoutBtn) logoutBtn.style.display = 'none';
        localStorage.removeItem('uid');
      }
    });
  }
  if(logoutBtn) {
    logoutBtn.addEventListener('click', () => auth.signOut().then(() => window.location.href = 'login.html'));
  }
});