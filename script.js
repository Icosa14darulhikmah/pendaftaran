// REALTIME SKY THEME SWITCHER & STAR GENERATOR
function updateSkyTheme() {
    const now = new Date();
    const totalMinutes = now.getHours() * 60 + now.getMinutes();
    const body = document.body;

    body.classList.remove('sky-day', 'sky-sunset', 'sky-night');

    // 06:00 - 16:29 -> Siang
    // 16:30 - 18:14 -> Sore / Sunset
    // 18:15 - 05:59 -> Malam
    if (totalMinutes >= 6 * 60 && totalMinutes < 16 * 60 + 30) {
        body.classList.add('sky-day');
    } else if (totalMinutes >= 16 * 60 + 30 && totalMinutes < 18 * 60 + 15) {
        body.classList.add('sky-sunset');
    } else {
        body.classList.add('sky-night');
    }
}

function generateStars(starCount = 70) {
    const starsContainer = document.getElementById('stars-container');
    if (!starsContainer) return;

    starsContainer.innerHTML = '';

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;

        const duration = Math.random() * 3 + 1.5;
        star.style.setProperty('--duration', `${duration}s`);
        star.style.animationDelay = `${Math.random() * 3}s`;

        starsContainer.appendChild(star);
    }
}

updateSkyTheme();
generateStars();
setInterval(updateSkyTheme, 60000);
