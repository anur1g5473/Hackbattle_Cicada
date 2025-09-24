document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.custom-cursor');
    const glow = document.querySelector('.cursor-glow');
    const newGoalButton = document.getElementById('new-goal-btn');
    const oldGoalsButton = document.getElementById('old-goals-btn');
    const allButtons = document.querySelectorAll('button');

    // Play button sound
    const buttonClickSound = new Audio('assets/button-click.mp3');
    allButtons.forEach(button => {
        button.addEventListener('click', () => {
            buttonClickSound.play();
        });
    });

    // Cursor Logic
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });

    // Navigation
    newGoalButton.addEventListener('click', () => {
        window.location.href = 'new_goal.html';
    });
    oldGoalsButton.addEventListener('click', () => {
        window.location.href = 'old_goal.html';
    });
});