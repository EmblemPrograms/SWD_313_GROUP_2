// =============================================
// MAIN.JS - Global JavaScript for Udemy Clone
// Final Version
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('%cUdemy Clone loaded successfully! ✅', 'color: #a435f0; font-weight: bold;');

    // Update Cart Count on all pages
    updateCartCount();

    // Search Functionality (Global)
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    window.location.href = `catalogue.html?search=${encodeURIComponent(query)}`;
                }
            }
        });
    }

    // Fake User Login Simulation
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            
            if (!isLoggedIn) {
                const name = prompt("Enter your name (Demo):", "Emblem");
                if (name) {
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userName', name);
                    alert(`Welcome, ${name}! You are now logged in.`);
                    updateUIAfterLogin(name);
                }
            } else {
                if (confirm("Logout?")) {
                    localStorage.removeItem('isLoggedIn');
                    localStorage.removeItem('userName');
                    alert("You have been logged out.");
                    location.reload();
                }
            }
        });
    }

    // Check if user is already logged in
    const savedName = localStorage.getItem('userName');
    if (savedName) {
        updateUIAfterLogin(savedName);
    }
});

// ====================== HELPER FUNCTIONS ======================

// Update Cart Count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElements = document.querySelectorAll('#cartCount');
    
    cartCountElements.forEach(el => {
        if (el) el.textContent = cart.length;
    });
}

// Format Price (Nigerian Naira)
function formatPrice(price) {
    return `₦${price.toLocaleString()}`;
}

// Update UI After Login
function updateUIAfterLogin(name) {
    const loginIcons = document.querySelectorAll('#loginBtn');
    loginIcons.forEach(icon => {
        if (icon) {
            icon.innerHTML = `
                <i class="fas fa-user-circle fa-2x"></i>
                <small style="display:block; font-size:0.8rem;">${name}</small>
            `;
        }
    });
}

// Show Toast Notification
function showToast(message, type = 'success') {
    const toastHTML = `
        <div class="toast align-items-center text-white bg-${type} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    const toastContainer = document.createElement('div');
    toastContainer.style.position = 'fixed';
    toastContainer.style.top = '20px';
    toastContainer.style.right = '20px';
    toastContainer.style.zIndex = '9999';
    toastContainer.innerHTML = toastHTML;
    document.body.appendChild(toastContainer);

    const toast = new bootstrap.Toast(toastContainer.querySelector('.toast'));
    toast.show();

    setTimeout(() => toastContainer.remove(), 4000);
}

// Make functions globally available
window.updateCartCount = updateCartCount;
window.formatPrice = formatPrice;
window.showToast = showToast;