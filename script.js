// App State (load from localStorage)
let workouts = JSON.parse(localStorage.getItem('gymTrackerData')) || {};

// Initialize the App
document.addEventListener("DOMContentLoaded", () => {
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').value = today;
    document.getElementById('report-month').value = today.slice(0, 7);

    // Add first set row by default
    addSetRow();
    updateTodayLog();
    generateReport();
});

// Switch between Log and Report tabs
function switchTab(tab) {
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));

    document.getElementById(`${tab}-view`).classList.add('active');
    event.currentTarget.classList.add('active');

    if (tab === 'report') generateReport();
}

// Add a new row for Weight & Reps
function addSetRow() {
    const wrapper = document.getElementById('sets-wrapper');
    const setNumber = wrapper.children.length + 1;
    
    const row = document.createElement('div');
    row.className = 'set-row';
    row.innerHTML = `
        <input type="number" inputmode="decimal" placeholder="kg" class="weight-input" required>
        <input type="number" inputmode="numeric" placeholder="Reps" class="reps-input" required>
    `;
    wrapper.appendChild(row);
}

// Save the exercise and its sets
function saveExercise() {
    const date = document.getElementById('date').value;
    const exerciseName = document.getElementById('exercise').value.trim();
    const rows = document.querySelectorAll('.set-row');
    
    if (!exerciseName) return alert('Please enter an exercise name!');

    let sets =[];
    rows.forEach(row => {
        const weight = row.querySelector('.weight-input').value;
        const reps = row.querySelector('.reps-input').value;
        if (weight && reps) {
            sets.push({ weight: parseFloat(weight), reps: parseInt(reps) });
        }
    });

    if (sets.length === 0) return alert('Please enter at least one valid set!');

    // Initialize date array if it doesn't exist
    if (!workouts[date]) workouts[date] = [];

    // Save to local state
    workouts[date].push({ exercise: exerciseName, sets: sets });
    
    // Save to LocalStorage
    localStorage.setItem('gymTrackerData', JSON.stringify(workouts));

    // Reset Form
    document.getElementById('exercise').value = '';
    document.getElementById('sets-wrapper').innerHTML = '';
    addSetRow();
    
    updateTodayLog();
}

// Update the log at the bottom of the "Log" screen
function updateTodayLog() {
    const date = document.getElementById('date').value;
    const logContainer = document.getElementById('today-log');
    const todaysWorkouts = workouts[date] ||[];

    if (todaysWorkouts.length === 0) {
        logContainer.innerHTML = '<p style="color: #a1a1aa; font-size: 0.9rem;">No exercises logged yet.</p>';
        return;
    }

    logContainer.innerHTML = todaysWorkouts.map((workout, index) => `
        <div class="log-item">
            <strong>${workout.exercise}</strong>
            <p style="color: #a1a1aa; font-size: 0.85rem; margin-top: 5px;">
                ${workout.sets.map((s, i) => `Set ${i+1}: ${s.weight}kg x ${s.reps}`).join(' | ')}
            </p>
        </div>
    `).join('');
}

// Generate the monthly report
function generateReport() {
    const month = document.getElementById('report-month').value; // format: YYYY-MM
    let totalWorkouts = 0;
    let totalVolume = 0;
    let totalSets = 0;
    let monthlyDetailsHTML = '';

    // Loop through all saved dates
    const dates = Object.keys(workouts).sort((a, b) => new Date(b) - new Date(a));

    dates.forEach(date => {
        if (date.startsWith(month)) {
            totalWorkouts++;
            let dailyVolume = 0;
            
            let dailyHTML = `<div class="log-item"><strong>📅 ${date}</strong><ul style="padding-left: 20px; color: #a1a1aa; font-size: 0.9rem; margin-top: 5px;">`;

            workouts[date].forEach(ex => {
                let exVolume = 0;
                ex.sets.forEach(set => {
                    exVolume += (set.weight * set.reps);
                    totalSets++;
                });
                dailyVolume += exVolume;
                dailyHTML += `<li>${ex.exercise} (${ex.sets.length} sets)</li>`;
            });

            totalVolume += dailyVolume;
            dailyHTML += `</ul></div>`;
            monthlyDetailsHTML += dailyHTML;
        }
    });

    document.getElementById('stat-workouts').innerText = totalWorkouts;
    document.getElementById('stat-volume').innerText = totalVolume.toLocaleString();
    document.getElementById('stat-sets').innerText = totalSets;
    
    document.getElementById('monthly-breakdown').innerHTML = monthlyDetailsHTML || '<p style="color: #a1a1aa; text-align: center; margin-top: 20px;">No workouts found for this month.</p>';
}

// Update log when date is changed manually
document.getElementById('date').addEventListener('change', updateTodayLog);
