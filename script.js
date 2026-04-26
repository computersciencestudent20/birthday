function createFloatingElement(type, delay = 0) {
    const container = document.getElementById('floatingContainer');
    const element = document.createElement('div');

    element.className = type;

    const hearts = ['💖','💕','💗','💝','🌸','✨'];
    const sparkles = ['✨','⭐','💫','🌟','🎇'];

    element.innerHTML = type === 'heart'
        ? hearts[Math.floor(Math.random() * hearts.length)]
        : sparkles[Math.floor(Math.random() * sparkles.length)];

    element.style.left = Math.random() * 100 + '%';
    element.style.animationDelay = delay + 's';

    container.appendChild(element);

    setTimeout(() => {
        element.remove();
    }, 10000);
}

setInterval(() => {
    createFloatingElement('heart');
    if (Math.random() > 0.5) createFloatingElement('sparkle');
}, 800);