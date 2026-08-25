// Toggle Mobile Navigation Drawer
function toggleMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('show');
}

// Open/Close Generic Modals
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

// Smooth Navigation Scrolling
function scrollToId(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Product Action Handlers
function openProductDetail(productName) {
  alert(`Opening dashboard for ${productName}...`);
}

// Newsletter Subscription Handler
function handleSubscribe(event) {
  event.preventDefault();
  const emailInput = document.getElementById('newsletterEmail').value;
  alert(`Thank you for subscribing with: ${emailInput}`);
  document.getElementById('newsletterEmail').value = '';
}

// User Authentication Handler
function handleAuthSubmit(event) {
  event.preventDefault();
  alert('Successfully signed in! Redirecting to your dashboard...');
  closeModal('journeyModal');
}

// Close Modal when clicking outside the modal box
window.onclick = function(event) {
  if (event.target.classList.contains('modal-overlay')) {
    event.target.style.display = 'none';
  }
};