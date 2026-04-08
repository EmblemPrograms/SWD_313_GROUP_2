// assets/js/catalogue.js
let allCourses = [];

document.addEventListener('DOMContentLoaded', async () => {
    const response = await fetch('data/courses.json');
    const data = await response.json();
    allCourses = data.courses;

    renderCourses(allCourses);

    // Search
    document.getElementById('searchInput').addEventListener('input', filterCourses);
    
    // Filters
    document.querySelectorAll('.filter-category, .filter-level').forEach(el => {
        el.addEventListener('change', filterCourses);
    });

    // Sort
    document.getElementById('sortSelect').addEventListener('change', filterCourses);

    // Clear filters
    document.getElementById('clearFilters').addEventListener('click', () => {
        document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
        document.getElementById('searchInput').value = '';
        renderCourses(allCourses);
    });
});

function renderCourses(courses) {
    const container = document.getElementById('courseGrid');
    container.innerHTML = courses.map(course => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card course-card h-100 shadow-sm">
                <img src="${course.thumbnail}" class="card-img-top" alt="${course.title}" style="height: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title">${course.title}</h6>
                    <p class="text-muted small mb-2">${course.instructor}</p>
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <span class="rating"><i class="fas fa-star"></i> ${course.rating}</span>
                        <span class="fw-bold">₦${course.price.toLocaleString()}</span>
                    </div>
                    <a href="course-details.html?id=${course.id}" 
                       class="btn btn-primary mt-auto">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
}

function filterCourses() {
    let filtered = allCourses;

    // Search
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(course => 
            course.title.toLowerCase().includes(searchTerm) ||
            course.instructor.toLowerCase().includes(searchTerm)
        );
    }

    // Category Filter
    const selectedCategories = Array.from(document.querySelectorAll('.filter-category:checked'))
                                 .map(el => el.value);
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(course => selectedCategories.includes(course.category));
    }

    // Level Filter
    const selectedLevels = Array.from(document.querySelectorAll('.filter-level:checked'))
                              .map(el => el.value);
    if (selectedLevels.length > 0) {
        filtered = filtered.filter(course => selectedLevels.includes(course.level));
    }

    // Sort
    const sortType = document.getElementById('sortSelect').value;
    if (sortType === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sortType === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (sortType === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    renderCourses(filtered);
}