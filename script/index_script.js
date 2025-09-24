document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.custom-cursor');
    const glow = document.querySelector('.cursor-glow');
    const enterButton = document.getElementById('enter-button');
    const loadingScreen = document.getElementById('loading-screen');
    
    // Play button sound
    const buttonClickSound = new Audio('assets/button-click.mp3');
    enterButton.addEventListener('click', () => {
        buttonClickSound.play();
        loadingScreen.classList.remove('hidden');

        setTimeout(() => {
            window.location.href = 'webpages/world.html';
        }, 3000);
    });

    // Cursor & Sparkle Logic
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';

        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        document.body.appendChild(sparkle);
        sparkle.addEventListener('animationend', () => sparkle.remove());
    });
});