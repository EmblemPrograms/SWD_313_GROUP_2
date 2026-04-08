// assets/js/course-details.js
document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('id'));

    if (!courseId) {
        document.getElementById('courseContainer').innerHTML = `<div class="alert alert-danger">Course not found.</div>`;
        return;
    }

    const response = await fetch('data/courses.json');
    const data = await response.json();
    const course = data.courses.find(c => c.id === courseId);

    if (!course) {
        document.getElementById('courseContainer').innerHTML = `<div class="alert alert-danger">Course not found.</div>`;
        return;
    }

    // Render full page
    document.getElementById('courseContainer').innerHTML = `
        <div class="row">
            <!-- Main Content -->
            <div class="col-lg-8">
                <div class="course-hero mb-4">
                    <div class="container">
                        <h1 class="display-5 fw-bold">${course.title}</h1>
                        <p class="lead">${course.description}</p>
                        <div class="d-flex gap-3 mt-3">
                            <span class="badge bg-warning text-dark fs-6">${course.level}</span>
                            <span><i class="fas fa-clock"></i> ${course.duration}</span>
                            <span><i class="fas fa-users"></i> ${course.students.toLocaleString()} students</span>
                        </div>
                    </div>
                </div>

                <!-- What you'll learn -->
                <div class="card mb-4">
                    <div class="card-body">
                        <h4 class="fw-bold">What you'll learn</h4>
                        <div class="row g-2">
                            ${course.whatYouWillLearn.map(item => `
                                <div class="col-md-6"><i class="fas fa-check text-success me-2"></i>${item}</div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- Course Playlist Navigation -->
                <div class="card mb-4">
                    <div class="card-header fw-bold">
                        <i class="fas fa-list"></i> Course Content (${course.lessons.length} lessons)
                    </div>
                    <div class="list-group list-group-flush">
                        ${course.lessons.map(lesson => `
                            <a href="player.html?courseId=${course.id}&lessonId=${lesson.id}" 
                               class="list-group-item list-group-item-action lesson-item d-flex justify-content-between align-items-center">
                                <div>
                                    <i class="fas fa-play-circle me-3"></i>
                                    ${lesson.title}
                                </div>
                                <span class="text-muted">${lesson.duration}</span>
                            </a>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Sidebar -->
            <div class="col-lg-4">
                <div class="card shadow sticky-top" style="top: 20px;">
                    <img src="${course.thumbnail}" class="card-img-top" alt="${course.title}">
                    <div class="card-body">
                        <h3 class="fw-bold text-primary mb-3">₦${course.price.toLocaleString()}</h3>

                        <!-- Action Buttons -->
                        <button onclick="addToCart(${course.id})" class="btn btn-success btn-lg w-100 mb-3">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>

                        <button onclick="toggleWishlist(${course.id}, this)" 
                                class="btn btn-outline-danger btn-lg w-100 mb-3 wishlist-btn">
                            <i class="fas fa-heart"></i> Add to Wishlist
                        </button>

                        <a href="player.html?courseId=${course.id}&lessonId=1" 
                           class="btn btn-primary btn-lg w-100">
                            <i class="fas fa-play"></i> Start Course
                        </a>

                        <hr>
                        <div class="small">
                            <div class="d-flex justify-content-between mb-1"><span>Instructor</span><strong>${course.instructor}</strong></div>
                            <div class="d-flex justify-content-between"><span>Rating</span><strong class="text-warning">${course.rating} ★</strong></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    updateCartCount();
});

// Global Functions
function addToCart(courseId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart.includes(courseId)) {
        cart.push(courseId);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert("Course added to cart successfully!");
        updateCartCount();
    } else {
        alert("Course is already in your cart.");
    }
}

function toggleWishlist(courseId, btn) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    if (wishlist.includes(courseId)) {
        wishlist = wishlist.filter(id => id !== courseId);
        btn.classList.remove('active');
        alert("Removed from wishlist");
    } else {
        wishlist.push(courseId);
        btn.classList.add('active');
        alert("Added to wishlist");
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countEl = document.getElementById('cartCount');
    if (countEl) countEl.textContent = cart.length;
}