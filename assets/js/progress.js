// assets/js/progress.js
let allCourses = [];

document.addEventListener('DOMContentLoaded', async () => {
    const response = await fetch('data/courses.json');
    const data = await response.json();
    allCourses = data.courses;

    renderProgress();
});

function renderProgress() {
    const container = document.getElementById('progressContainer');
    const progressData = JSON.parse(localStorage.getItem('courseProgress')) || {};
    const enrolledCourses = allCourses.filter(course => progressData[course.id]);

    if (enrolledCourses.length === 0) {
        container.innerHTML = `
            <div class="alert alert-info text-center py-5">
                <h4>You haven't started any course yet</h4>
                <a href="catalogue.html" class="btn btn-primary mt-3">Browse Courses</a>
            </div>
        `;
        return;
    }

    let html = `<div class="row">`;

    enrolledCourses.forEach(course => {
        const completedLessons = progressData[course.id] ? 
            progressData[course.id].filter(Boolean).length : 0;
        
        const totalLessons = course.lessons.length;
        const progressPercent = Math.round((completedLessons / totalLessons) * 100);

        html += `
            <div class="col-lg-6 mb-4">
                <div class="card progress-card h-100 shadow-sm">
                    <div class="row g-0">
                        <div class="col-md-4">
                            <img src="${course.thumbnail}" class="img-fluid h-100" style="object-fit: cover;" alt="${course.title}">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h6 class="card-title fw-bold">${course.title}</h6>
                                <p class="text-muted small">by ${course.instructor}</p>
                                
                                <!-- Progress -->
                                <div class="mb-3">
                                    <div class="d-flex justify-content-between small mb-1">
                                        <span>Progress</span>
                                        <span><strong>${progressPercent}%</strong> (${completedLessons}/${totalLessons})</span>
                                    </div>
                                    <div class="progress" style="height: 10px;">
                                        <div class="progress-bar bg-success" style="width: ${progressPercent}%"></div>
                                    </div>
                                </div>

                                <a href="player.html?courseId=${course.id}&lessonId=1" 
                                   class="btn btn-primary btn-sm">
                                    <i class="fas fa-play"></i> Continue Learning
                                </a>
                                
                                <button onclick="resetProgress(${course.id})" 
                                        class="btn btn-outline-danger btn-sm ms-2">
                                    Reset
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Lessons Status -->
                    <div class="card-footer bg-light">
                        <small class="text-muted">Lessons Completed:</small>
                        <div class="lesson-list mt-2">
                            ${course.lessons.map((lesson, i) => `
                                <div class="d-flex justify-content-between small py-1 border-bottom">
                                    <span>${i+1}. ${lesson.title}</span>
                                    <span class="${progressData[course.id][i] ? 'text-success' : 'text-muted'}">
                                        ${progressData[course.id][i] ? '✓ Completed' : 'Not started'}
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    html += `</div>`;
    container.innerHTML = html;
}

function resetProgress(courseId) {
    if (confirm("Reset progress for this course?")) {
        let progress = JSON.parse(localStorage.getItem('courseProgress')) || {};
        delete progress[courseId];
        localStorage.setItem('courseProgress', JSON.stringify(progress));
        renderProgress();
    }
}