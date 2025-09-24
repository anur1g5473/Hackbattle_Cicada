document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.custom-cursor');
    const glow = document.querySelector('.cursor-glow');
    const enterButton = document.getElementById('enter-button');
    const introPage = document.getElementById('intro-page');
    const loadingScreen = document.getElementById('loading-screen');
    const buttonClickSound = new Audio('assets/button-click.mp3');

    // Check if user has a saved profile
    const userProfile = localStorage.getItem('userProfile');

    // Add a click sound listener to all buttons and links
    const allClickable = document.querySelectorAll('button, .about-button-corner');
    allClickable.forEach(element => {
        element.addEventListener('click', () => {
            buttonClickSound.currentTime = 0;
            buttonClickSound.play();
        });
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

    enterButton.addEventListener('click', () => {
        introPage.classList.add('hidden');
        loadingScreen.classList.remove('hidden');

        setTimeout(() => {
            
                window.location.href = 'webpages/world.html';
            
            
        }, 3000);
    });
});