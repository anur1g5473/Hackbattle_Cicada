document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.custom-cursor');
    const glow = document.querySelector('.cursor-glow');
    const allButtons = document.querySelectorAll('button');
    const newGoalForm = document.getElementById('goal-form-content');
    const profileNameInput = document.getElementById('profile-name');
    const profileImageInput = document.getElementById('profile-image');
    const profilePreview = document.getElementById('profile-preview');
    const goalNameInput = document.getElementById('goal-name');
    const goalAmountInput = document.getElementById('goal-amount');
    const goalTimeInput = document.getElementById('goal-time');
    const loadingScreen = document.getElementById('loading-screen');

    // Play button sound
    const buttonClickSound = new Audio('../assets/button-click.mp3');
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

    // Profile image preview logic
    profileImageInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                profilePreview.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // New Goal Form Logic
    newGoalForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const profileName = profileNameInput.value;
        const profileImage = profilePreview.src;
        const goalName = goalNameInput.value;
        const goalAmount = parseFloat(goalAmountInput.value);
        const goalTime = parseInt(goalTimeInput.value);

        const newGoal = {
            id: Date.now(),
            profile: {
                name: profileName,
                image: profileImage
            },
            name: goalName,
            targetAmount: goalAmount,
            timeInMonths: goalTime,
            savedAmount: 0,
            transactions: []
        };

        const goals = JSON.parse(localStorage.getItem('goals')) || [];
        goals.push(newGoal);
        localStorage.setItem('goals', JSON.stringify(goals));

        // Show loading screen and redirect
        loadingScreen.classList.remove('hidden');
        setTimeout(() => {
            window.location.href = 'old_goal.html';
        }, 2000);
    });
});