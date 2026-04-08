// assets/js/team.js
const teamMembers = [
    {
        name: "Developer Olajide Fawwas Ayomide",
        title: "Full Stack Developer",
        image: "assets/images/emblem.jpeg",
        MatricNumber: "SW20240113314",
        social: { twitter: "#", linkedin: "#", youtube: "#" }
    },
    {
        name: "Developer Ogunfusika Israel Tomiwa",
        title: "Data Scientist & AI Specialist",
        image: "assets/images/Isreal.jpeg",
        MatricNumber: "SW20240111690",
        social: { twitter: "#", linkedin: "#" }
    },
    {
        name: "Developer Abdulsalam Ibrahim",
        title: "UI/UX Designer",
        image: "assets/images/ibrahim.jpeg",
        MatricNumber: "SW20240113368",
        social: { linkedin: "#", dribbble: "#" }
    },
    {
        name: "Developer Olabisi Abass Ajibola",
        title: "Digital Marketing Expert",
        image: "assets/images/olabisi.jpeg",
        MatricNumber: "SW20240113870",
        social: { twitter: "#", linkedin: "#" }
    },
    {
        name: "Developer Ayeni Israel Adewale",
        title: "Machine Learning Engineer",
        image: "assets/images/ayeni.jpeg",
        MatricNumber: "SW20240118305",
        social: { linkedin: "#", github: "#" }
    },
    {
        name: "Developer Abolade Rokeeb Damilare",
        title: "Node.js Specialist",
        image: "assets/images/abolade.jpeg",
        MatricNumber: "SW202401141233",
        social: { twitter: "#", linkedin: "#" }
    },
    {
        name: "Developer Bello Ibraheem Olalekan",
        title: "React Native Specialist",
        image: "assets/images/bello.jpeg",
        MatricNumber: "SW20240116441",
        social: { twitter: "#", linkedin: "#" }
    },
    {
        name: "Developer Kamorudeen Hammed Oluwatoyosi",
        title: "React & Next.js Specialist",
        image: "assets/images/hammed.jpeg",
        MatricNumber: "SW20240113216",
        social: { twitter: "#", linkedin: "#" }
    },
    {
        name: "Developer Abdulkareem Yekeen Tunde",
        title: "React & Next.js Specialist",
        image: "assets/images/tunde.jpeg",
        MatricNumber: "SW20240116438",
        social: { twitter: "#", linkedin: "#" }
    },
    {
        name: "Developer Omoba Vincent Bolaji",
        title: "React & Next.js Specialist",
        image: "assets/images/omoba.jpeg",
        MatricNumber: "SW20240113291",
        social: { twitter: "#", linkedin: "#" }
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('teamContainer');
    
    let html = '';
    teamMembers.forEach(member => {
        html += `
            <div class="col-md-6 col-lg-4 col-xl-3">
                <div class="card team-card h-100">
                    <img src="${member.image}" class="card-img-top" alt="${member.name}">
                    <div class="team-info">
                        <h6 class="fw-bold">${member.name}</h6>
                        <p class="text-primary mb-2">${member.title}</p>
                        <p class="text-muted small">${member.MatricNumber}</p>
                        <div class="social-links mt-3">
                            ${member.social.twitter ? `<a href="${member.social.twitter}"><i class="fab fa-twitter"></i></a>` : ''}
                            ${member.social.linkedin ? `<a href="${member.social.linkedin}"><i class="fab fa-linkedin"></i></a>` : ''}
                            ${member.social.github ? `<a href="${member.social.github}"><i class="fab fa-github"></i></a>` : ''}
                            ${member.social.youtube ? `<a href="${member.social.youtube}"><i class="fab fa-youtube"></i></a>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
})