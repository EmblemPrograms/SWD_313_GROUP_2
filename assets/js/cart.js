// assets/js/cart.js
let allCourses = [];

document.addEventListener('DOMContentLoaded', async () => {
    // Load all courses
    const response = await fetch('data/courses.json');
    const data = await response.json();
    allCourses = data.courses;

    renderCart();
});

function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cartItems');

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="alert alert-info text-center py-5">
                <h4>Your cart is empty</h4>
                <a href="catalogue.html" class="btn btn-primary mt-3">Browse Courses</a>
            </div>
        `;
        updateSummary(0);
        return;
    }

    let html = '';
    let subtotal = 0;

    cart.forEach(courseId => {
        const course = allCourses.find(c => c.id === courseId);
        if (!course) return;

        subtotal += course.price;

        html += `
            <div class="card cart-item mb-3">
                <div class="row g-0">
                    <div class="col-md-3">
                        <img src="${course.thumbnail}" class="img-fluid rounded-start h-100" style="object-fit: cover;" alt="${course.title}">
                    </div>
                    <div class="col-md-9">
                        <div class="card-body">
                            <div class="d-flex justify-content-between">
                                <div>
                                    <h6 class="card-title">${course.title}</h6>
                                    <p class="text-muted small">by ${course.instructor}</p>
                                </div>
                                <div class="text-end">
                                    <h5 class="text-primary">₦${course.price.toLocaleString()}</h5>
                                    <span onclick="removeFromCart(${course.id})" class="remove-btn">
                                        <i class="fas fa-trash"></i> Remove
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    updateSummary(subtotal);
}

function updateSummary(subtotal) {
    document.getElementById('subtotal').textContent = `₦${subtotal.toLocaleString()}`;
    document.getElementById('totalPrice').textContent = `₦${subtotal.toLocaleString()}`;
}

function removeFromCart(courseId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(id => id !== courseId);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    renderCart();
    alert("Course removed from cart.");
}

function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) return;
    
    alert("🎉 Checkout successful! (This is a demo - Payment simulation)");
    localStorage.removeItem('cart');
    renderCart();
}