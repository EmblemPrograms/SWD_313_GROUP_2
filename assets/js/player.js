// assets/js/player.js
let currentCourse = null;
let currentLessonIndex = 0;

document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('courseId'));
    let lessonId = parseInt(urlParams.get('lessonId')) || 1;

    if (!courseId) {
        alert("No course selected");
        window.location.href = "catalogue.html";
        return;
    }

    const response = await fetch('data/courses.json');
    const data = await response.json();
    currentCourse = data.courses.find(c => c.id === courseId);

    if (!currentCourse) {
        alert("Course not found");
        return;
    }

    // Dynamic back button
    document.getElementById('backToCourseBtn').href = `course-details.html?id=${courseId}`;

    document.getElementById('courseTitle').textContent = currentCourse.title;

    const lessonIndex = currentCourse.lessons.findIndex(l => l.id === lessonId);
    loadLesson(lessonIndex >= 0 ? lessonIndex : 0);
    renderPlaylist();
});

function loadLesson(index) {
    currentLessonIndex = index;
    const lesson = currentCourse.lessons[index];
    
    const video = document.getElementById('videoPlayer');
    video.src = lesson.videoUrl;
    video.load();

    video.play().catch(() => {
        console.log("User needs to click play");
    });

    document.getElementById('currentLessonTitle').textContent = `${index + 1}. ${lesson.title}`;

    document.querySelectorAll('#playlist .list-group-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
    });
}

function renderPlaylist() {
    const container = document.getElementById('playlist');
    let completed = 0;

    let html = currentCourse.lessons.map((lesson, index) => {
        if (lesson.isCompleted) completed++;
        return `
            <a href="#" onclick="loadLesson(${index}); return false;" 
               class="list-group-item list-group-item-action d-flex align-items-center gap-3 ${index === currentLessonIndex ? 'active' : ''}">
                <div class="lesson-number bg-secondary text-white">${index + 1}</div>
                <div class="flex-grow-1">
                    <div>${lesson.title}</div>
                    <small class="text-muted">${lesson.duration}</small>
                </div>
                ${lesson.isCompleted ? '<i class="fas fa-check-circle text-success"></i>' : ''}
            </a>`;
    }).join('');

    container.innerHTML = html;
    document.getElementById('progressInfo').textContent = `${completed} of ${currentCourse.lessons.length} completed`;
}

function toggleComplete() {
    const lesson = currentCourse.lessons[currentLessonIndex];
    lesson.isCompleted = !lesson.isCompleted;
    saveProgress();
    renderPlaylist();
}

function saveProgress() {
    let progress = JSON.parse(localStorage.getItem('courseProgress')) || {};
    progress[currentCourse.id] = currentCourse.lessons.map(l => l.isCompleted);
    localStorage.setItem('courseProgress', JSON.stringify(progress));
}