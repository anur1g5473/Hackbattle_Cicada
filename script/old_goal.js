document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.custom-cursor');
    const glow = document.querySelector('.cursor-glow');
    const goalsContainer = document.getElementById('goals-container');
    const noGoalsMessage = document.getElementById('no-goals-message');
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

    // Function to display old goals
    function displayOldGoals() {
        goalsContainer.innerHTML = '';
        const goals = JSON.parse(localStorage.getItem('goals')) || [];

        if (goals.length === 0) {
            noGoalsMessage.classList.remove('hidden');
        } else {
            noGoalsMessage.classList.add('hidden');
            goals.forEach(goal => {
                const savedPercentage = (goal.savedAmount / goal.targetAmount) * 100;
                const goalCard = document.createElement('div');
                goalCard.className = 'goal-card';
                // Add a loading screen on click
                goalCard.addEventListener('click', () => {
                    alert(`Loading details for ${goal.name}...`);
                    // Here you would navigate to the tracker page
                    // window.location.href = 'goal_tracker.html?id=' + goal.id;
                });
                
                goalCard.innerHTML = `
                    <div class="goal-card-progress" style="width: ${savedPercentage}%;"></div>
                    <div class="goal-card-content">
                        <h3>${goal.name}</h3>
                        <p>$${goal.savedAmount} / $${goal.targetAmount}</p>
                    </div>
                `;
                goalsContainer.appendChild(goalCard);
            });
        }
    }

    // Call the function when the page loads
    displayOldGoals();
});