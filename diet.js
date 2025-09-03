document.addEventListener('DOMContentLoaded', () => {
    const foodForm = document.getElementById('food-form');
    const foodNameInput = document.getElementById('food-name');
    const caloriesInput = document.getElementById('calories');
    const foodLogList = document.getElementById('food-log');
    const totalCaloriesDisplay = document.getElementById('total-calories');
    const remainingCaloriesDisplay = document.getElementById('remaining-calories');
    const progressBar = document.getElementById('calorie-progress');

    // Set a daily calorie goal (you can change this)
    const dailyCalorieGoal = 2000;
    let totalCalories = 0;

    // Function to update the display
    const updateDisplay = () => {
        totalCaloriesDisplay.textContent = totalCalories;
        const remaining = dailyCalorieGoal - totalCalories;
        remainingCaloriesDisplay.textContent = remaining;

        // Update progress bar
        let progress = (totalCalories / dailyCalorieGoal) * 100;
        if (progress > 100) {
            progress = 100; // Cap at 100%
        }
        progressBar.style.width = `${progress}%`;

        // Change progress bar color if over goal
        if (totalCalories > dailyCalorieGoal) {
            progressBar.style.backgroundColor = '#d9534f'; // Red for over goal
        } else {
            progressBar.style.backgroundColor = '#4CAF50'; // Green
        }
    };

    // Event listener for form submission
    foodForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from submitting normally

        const foodName = foodNameInput.value.trim();
        const calories = parseInt(caloriesInput.value);

        if (foodName && !isNaN(calories) && calories >= 0) {
            // Create a new list item for the log
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${foodName}</span>
                <span>${calories} kcal</span>
            `;
            foodLogList.appendChild(listItem);

            // Add calories to the total
            totalCalories += calories;

            // Update the display
            updateDisplay();

            // Clear the form inputs
            foodNameInput.value = '';
            caloriesInput.value = '';
        } else {
            alert('Please enter a valid food name and calorie count.');
        }
    });

    // Initial display update
    updateDisplay();
});