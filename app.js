'use strict';

const themeStorageKey = 'earth-day-theme';
const textSizeStorageKey = 'earth-day-text-size';
const switcher = document.querySelector('.theme-toggle');
const textSizeSelect = document.querySelector('.text-size-select');

function applyTheme(theme) {
    const isDark = theme === 'dark';

    document.body.classList.toggle('dark-theme', isDark);
    document.body.classList.toggle('light-theme', !isDark);
    switcher.textContent = isDark ? 'Use light theme' : 'Use dark theme';
}

applyTheme(localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light');

switcher.addEventListener('click', function() {
    const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    localStorage.setItem(themeStorageKey, nextTheme);
    applyTheme(nextTheme);
});

function applyTextSize(textSize) {
    document.body.style.fontSize = textSize + '%';
    textSizeSelect.value = textSize;
}

const savedTextSize = localStorage.getItem(textSizeStorageKey);
applyTextSize(['87.5', '100', '112.5', '125'].includes(savedTextSize) ? savedTextSize : '100');

textSizeSelect.addEventListener('change', function() {
    localStorage.setItem(textSizeStorageKey, textSizeSelect.value);
    applyTextSize(textSizeSelect.value);
});

const interestForm = document.querySelector('.interest-form');

if (interestForm) {
    const interestStatus = document.querySelector('#interest-status');

    interestForm.addEventListener('submit', function(event) {
        event.preventDefault();
        interestStatus.textContent = 'This demo does not send or store your information.';
        interestForm.reset();
    });
}

const quizForm = document.querySelector('.earth-day-quiz');

if (quizForm) {
    const quizQuestions = Array.from(quizForm.querySelectorAll('.quiz-question'));
    const quizResult = document.querySelector('#quiz-result');

    quizForm.addEventListener('submit', function(event) {
        event.preventDefault();
        let score = 0;

        quizQuestions.forEach(function(question) {
            const selectedAnswer = question.querySelector('input:checked');
            const correctAnswer = question.querySelector('input[data-correct="true"]');
            const feedback = question.querySelector('.quiz-feedback');
            const isCorrect = selectedAnswer === correctAnswer;

            question.classList.toggle('is-correct', isCorrect);
            question.classList.toggle('is-incorrect', !isCorrect);
            feedback.textContent = isCorrect
                ? 'Correct!'
                : 'Correct answer: ' + correctAnswer.closest('label').textContent.trim();

            if (isCorrect) {
                score += 1;
            }
        });

        quizResult.textContent = 'You got ' + score + ' out of ' + quizQuestions.length + ' correct.';
    });

    quizForm.addEventListener('reset', function() {
        quizQuestions.forEach(function(question) {
            question.classList.remove('is-correct', 'is-incorrect');
            question.querySelector('.quiz-feedback').textContent = '';
        });
        quizResult.textContent = '';
    });
}

const countdown = document.querySelector('#earth-day-countdown');

if (countdown) {
    const dateFormatter = new Intl.DateTimeFormat('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    function formatLocalDate(date) {
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return date.getFullYear() + '-' + month + '-' + day;
    }

    function updateEarthDayCountdown() {
        const now = new Date();
        const thisYearEarthDay = new Date(now.getFullYear(), 3, 22);
        const nextEarthDay = now >= thisYearEarthDay
            ? new Date(now.getFullYear() + 1, 3, 22)
            : thisYearEarthDay;
        const mostRecentEarthDay = now >= thisYearEarthDay
            ? thisYearEarthDay
            : new Date(now.getFullYear() - 1, 3, 22);

        const nextDateLabel = document.querySelector('#next-earth-day-label');
        const upcomingDate = document.querySelector('#upcoming-earth-day-date');
        const recentDate = document.querySelector('#recent-earth-day-date');

        nextDateLabel.dateTime = formatLocalDate(nextEarthDay);
        nextDateLabel.textContent = dateFormatter.format(nextEarthDay);
        document.querySelector('#upcoming-earth-day-title').textContent = 'Earth Day ' + nextEarthDay.getFullYear();
        upcomingDate.dateTime = formatLocalDate(nextEarthDay);
        upcomingDate.textContent = dateFormatter.format(nextEarthDay);
        document.querySelector('#upcoming-earth-day-month').textContent = 'APR ' + nextEarthDay.getFullYear();
        document.querySelector('#recent-earth-day-title').textContent = 'Earth Day ' + mostRecentEarthDay.getFullYear();
        recentDate.dateTime = formatLocalDate(mostRecentEarthDay);
        recentDate.textContent = dateFormatter.format(mostRecentEarthDay);
        document.querySelector('#recent-earth-day-month').textContent = 'APR ' + mostRecentEarthDay.getFullYear();

        const remaining = Math.max(0, nextEarthDay.getTime() - now.getTime());
        const units = {
            days: Math.floor(remaining / 86400000),
            hours: Math.floor((remaining % 86400000) / 3600000),
            minutes: Math.floor((remaining % 3600000) / 60000),
            seconds: Math.floor((remaining % 60000) / 1000)
        };

        Object.entries(units).forEach(function([unit, value]) {
            document.querySelector('#countdown-' + unit).textContent = String(value).padStart(2, '0');
        });
    }

    updateEarthDayCountdown();
    window.setInterval(updateEarthDayCountdown, 1000);
}