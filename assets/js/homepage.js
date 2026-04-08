// assets/js/homepage.js
document.addEventListener('DOMContentLoaded', async () => {
    const response = await fetch('data/courses.json');
    const data = await response.json();
    const courses = data.courses;

    // Render Featured Courses
    const container = document.getElementById('featuredCourses');
    container.innerHTML = courses.map(course => `
        <div class="col-md-4 col-lg-3 mb-4">
            <div class="card course-card h-100 shadow-sm">
                <img src="${course.thumbnail}" class="card-img-top" alt="${course.title}" style="height: 180px; object-fit: cover;">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title">${course.title}</h6>
                    <p class="text-muted small">${course.instructor}</p>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="rating"><i class="fas fa-star"></i> ${course.rating}</span>
                            <span class="fw-bold">₦${course.price.toLocaleString()}</span>
                        </div>
                        <a href="course-details.html?id=${course.id}" 
                           class="btn btn-primary w-100 mt-3">View Course</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Simple Categories
    const categoriesHTML = `
        <div class="col-md-3"><div class="category-card bg-primary">Web Development</div></div>
        <div class="col-md-3"><div class="category-card bg-success">Data Science</div></div>
        <div class="col-md-3"><div class="category-card bg-info">Digital Marketing</div></div>
        <div class="col-md-3"><div class="category-card bg-warning">Design</div></div>
    `;
    document.getElementById('categories').innerHTML = categoriesHTML;
});