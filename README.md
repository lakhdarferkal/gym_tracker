# 🏋️ Gym Tracker

A lightweight, mobile-optimized web application designed to help you log your gym sessions and track your monthly progress. Built with pure HTML, CSS, and JavaScript, it requires no backend database and is perfect for quick deployment on Vercel.

## ✨ Features

- **📱 Mobile-First Design**: Native app-like feel with bottom navigation and thumb-friendly buttons.
- **⌨️ Smart Keyboards**: Uses `inputmode` attributes to automatically trigger your phone's numeric keypad for fast weight and rep logging.
- **💾 Local Storage**: All data is saved directly to your device's browser using `localStorage`. No accounts or databases required.
- **📊 Monthly Reports**: Automatically calculates your total workouts, total sets, and total volume (Weight × Reps) for any given month.
- **🌙 Dark Theme**: A sleek dark mode UI that is easy on the eyes while working out.

## 🛠️ Tech Stack

- **HTML5**: Semantic structure.
- **CSS3**: Custom styling, Flexbox/Grid layouts, CSS variables, and mobile safe-area adaptations.
- **Vanilla JavaScript (ES6)**: DOM manipulation, state management, and data calculation.

## 🚀 How to Use

1. **Log a Session**: 
   - Open the app, and the date will default to today.
   - Enter the exercise name (e.g., "Bench Press").
   - Enter the weight (kg/lbs) and reps. Click "+ Add Set" for multiple sets.
   - Click **Save Exercise**.
2. **View Today's Log**: Scroll down on the Log page to see everything you've completed today.
3. **Generate Monthly Report**: 
   - Tap the **Report** tab in the bottom navigation.
   - Select a month from the date picker.
   - View your total volume, total sets, and a breakdown of your daily workouts.
