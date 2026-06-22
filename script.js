/* ===================================================================
   PULSE DASHBOARD — SCRIPT.JS
   Sections: 1. Navbar behaviour  2. Quiz application  3. Weather API
   =================================================================== */

/* =========================== 1. NAVBAR =========================== */

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

// Open/close the mobile dropdown menu
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close the mobile menu and set the "active" link whenever a nav item is clicked
navLinkItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinkItems.forEach((l) => l.classList.remove('active-link'));
    link.classList.add('active-link');
    navLinks.classList.remove('open');
  });
});


/* ========================= 2. QUIZ APP ============================ */

// Quiz data: an array of question objects (array + objects requirement)
const quizQuestions = [
  {
    question: 'Which HTML tag is used to link an external CSS file?',
    options: ['<style>', '<script>', '<link>', '<css>'],
    answer: 2,
  },
  {
    question: 'In CSS, which property controls the space between an element\u2019s border and its content?',
    options: ['margin', 'padding', 'spacing', 'gap'],
    answer: 1,
  },
  {
    question: 'Which JavaScript keyword declares a variable that cannot be reassigned?',
    options: ['var', 'let', 'const', 'static'],
    answer: 2,
  },
  {
    question: 'What does the DOM stand for?',
    options: [
      'Document Object Model',
      'Data Object Management',
      'Display Output Module',
      'Document Oriented Markup',
    ],
    answer: 0,
  },
  {
    question: 'Which CSS layout system is one-dimensional (a single row or column)?',
    options: ['CSS Grid', 'Flexbox', 'Float', 'Table layout'],
    answer: 1,
  },
  {
    question: 'Which method converts a JSON string into a JavaScript object?',
    options: ['JSON.stringify()', 'JSON.parse()', 'Object.assign()', 'JSON.toObject()'],
    answer: 1,
  },
  {
    question: 'Which CSS unit is relative to the root element\u2019s font size?',
    options: ['em', 'rem', 'vh', 'px'],
    answer: 1,
  },
  {
    question: 'Which HTTP method is typically used to request data from an API without modifying it?',
    options: ['POST', 'DELETE', 'GET', 'PUT'],
    answer: 2,
  },
  {
    question: 'Which JavaScript array method creates a new array with elements that pass a test?',
    options: ['map()', 'filter()', 'reduce()', 'forEach()'],
    answer: 1,
  },
  {
    question: 'Which CSS property is used to create smooth changes between property values?',
    options: ['animation', 'transform', 'transition', 'flex'],
    answer: 2,
  },
];

// Quiz state object (object requirement)
const quizState = {
  currentIndex: 0,
  userAnswers: new Array(quizQuestions.length).fill(null), // stores selected option index per question
  score: 0,
};

// DOM references for the quiz
const questionText = document.getElementById('questionText');
const optionsList = document.getElementById('optionsList');
const progressBar = document.getElementById('progressBar');
const progressLabel = document.getElementById('progressLabel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const quizBody = document.getElementById('quizBody');
const quizResult = document.getElementById('quizResult');
const resultScore = document.getElementById('resultScore');
const resultMessage = document.getElementById('resultMessage');

// Renders the current question and its options onto the page
function renderQuestion() {
  const total = quizQuestions.length;
  const current = quizQuestions[quizState.currentIndex];
  const savedAnswer = quizState.userAnswers[quizState.currentIndex];

  // Update progress bar + label
  const percentComplete = ((quizState.currentIndex + 1) / total) * 100;
  progressBar.style.width = `${percentComplete}%`;
  progressLabel.textContent = `Question ${quizState.currentIndex + 1} of ${total}`;

  // Update question text
  questionText.textContent = current.question;

  // Build the options list dynamically
  optionsList.innerHTML = '';
  current.options.forEach((optionText, index) => {
    const li = document.createElement('li');
    li.classList.add('quiz-option');
    li.textContent = optionText;
    li.dataset.index = index;

    // If this question was already answered, restore the visual state
    if (savedAnswer !== null) {
      li.classList.add('disabled-option');
      if (index === current.answer) li.classList.add('correct');
      if (index === savedAnswer && savedAnswer !== current.answer) li.classList.add('incorrect');
      if (index === savedAnswer) li.classList.add('selected');
    }

    li.addEventListener('click', () => selectOption(index));
    optionsList.appendChild(li);
  });

  // Previous button disabled on first question
  prevBtn.disabled = quizState.currentIndex === 0;

  // Next button label changes to "Finish" on the last question
  nextBtn.textContent = quizState.currentIndex === total - 1 ? 'Finish ✓' : 'Next →';
}

// Handles a user clicking on an answer option
function selectOption(selectedIndex) {
  const current = quizQuestions[quizState.currentIndex];

  // Only allow answering once per question
  if (quizState.userAnswers[quizState.currentIndex] !== null) return;

  quizState.userAnswers[quizState.currentIndex] = selectedIndex;
  if (selectedIndex === current.answer) quizState.score += 1;

  renderQuestion(); // re-render to show correct/incorrect highlighting
}

// Moves to the next question, or shows results if on the last one
function goNext() {
  if (quizState.currentIndex < quizQuestions.length - 1) {
    quizState.currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
}

// Moves to the previous question
function goPrev() {
  if (quizState.currentIndex > 0) {
    quizState.currentIndex -= 1;
    renderQuestion();
  }
}

// Displays the final score screen
function showResults() {
  quizBody.classList.add('hidden');
  document.querySelector('.quiz-progress').classList.add('hidden');
  progressLabel.classList.add('hidden');
  quizResult.classList.remove('hidden');
  prevBtn.classList.add('hidden');
  nextBtn.classList.add('hidden');
  restartBtn.classList.remove('hidden');

  const total = quizQuestions.length;
  resultScore.textContent = `You scored ${quizState.score} / ${total}`;

  // Friendly feedback message based on score (function + conditional logic)
  let message;
  const percent = (quizState.score / total) * 100;
  if (percent === 100) message = 'Perfect score! You know your front-end fundamentals cold.';
  else if (percent >= 70) message = 'Great job — just a couple of slips.';
  else if (percent >= 40) message = 'Decent attempt. A quick review of the basics will help.';
  else message = 'Worth a revision pass — try restarting and going again.';
  resultMessage.textContent = message;
}

// Resets all quiz state and starts over
function restartQuiz() {
  quizState.currentIndex = 0;
  quizState.userAnswers = new Array(quizQuestions.length).fill(null);
  quizState.score = 0;

  quizBody.classList.remove('hidden');
  document.querySelector('.quiz-progress').classList.remove('hidden');
  progressLabel.classList.remove('hidden');
  quizResult.classList.add('hidden');
  prevBtn.classList.remove('hidden');
  nextBtn.classList.remove('hidden');
  restartBtn.classList.add('hidden');

  renderQuestion();
}

// Wire up quiz control buttons
nextBtn.addEventListener('click', goNext);
prevBtn.addEventListener('click', goPrev);
restartBtn.addEventListener('click', restartQuiz);

// Kick off the quiz on page load
renderQuestion();


/* ======================== 3. WEATHER API =========================== */

const weatherForm = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityInput');
const weatherLoading = document.getElementById('weatherLoading');
const weatherError = document.getElementById('weatherError');
const weatherErrorText = document.getElementById('weatherErrorText');
const weatherResult = document.getElementById('weatherResult');

const weatherCity = document.getElementById('weatherCity');
const weatherCondition = document.getElementById('weatherCondition');
const weatherIcon = document.getElementById('weatherIcon');
const weatherTemp = document.getElementById('weatherTemp');
const weatherHumidity = document.getElementById('weatherHumidity');
const weatherWind = document.getElementById('weatherWind');
const weatherVibe = document.getElementById('weatherVibe');

// Lookup table mapping WMO weather codes (returned by Open-Meteo) to a
// human-readable condition, an emoji icon, and a short "vibe" descriptor.
const weatherCodeMap = {
  0: { label: 'Clear sky', icon: '☀️', vibe: 'sunny day' },
  1: { label: 'Mainly clear', icon: '🌤️', vibe: 'sunny day' },
  2: { label: 'Partly cloudy', icon: '⛅', vibe: 'mild day' },
  3: { label: 'Overcast', icon: '☁️', vibe: 'grey day' },
  45: { label: 'Fog', icon: '🌫️', vibe: 'hazy day' },
  48: { label: 'Freezing fog', icon: '🌫️', vibe: 'hazy day' },
  51: { label: 'Light drizzle', icon: '🌦️', vibe: 'damp day' },
  53: { label: 'Drizzle', icon: '🌦️', vibe: 'damp day' },
  55: { label: 'Dense drizzle', icon: '🌧️', vibe: 'wet day' },
  61: { label: 'Light rain', icon: '🌧️', vibe: 'rainy day' },
  63: { label: 'Rain', icon: '🌧️', vibe: 'rainy day' },
  65: { label: 'Heavy rain', icon: '⛈️', vibe: 'stormy day' },
  71: { label: 'Light snow', icon: '🌨️', vibe: 'snowy day' },
  73: { label: 'Snow', icon: '🌨️', vibe: 'snowy day' },
  75: { label: 'Heavy snow', icon: '❄️', vibe: 'snowy day' },
  80: { label: 'Rain showers', icon: '🌦️', vibe: 'showery day' },
  81: { label: 'Rain showers', icon: '🌧️', vibe: 'showery day' },
  82: { label: 'Violent showers', icon: '⛈️', vibe: 'stormy day' },
  95: { label: 'Thunderstorm', icon: '⛈️', vibe: 'stormy day' },
  96: { label: 'Thunderstorm + hail', icon: '⛈️', vibe: 'stormy day' },
  99: { label: 'Severe thunderstorm', icon: '⛈️', vibe: 'stormy day' },
};

// Falls back to a generic entry if a code isn't in the map above
function getWeatherInfo(code) {
  return weatherCodeMap[code] || { label: 'Unknown', icon: '🌡️', vibe: 'mystery day' };
}

// Switches the weather card between loading / error / result states
function setWeatherState(state) {
  weatherLoading.classList.toggle('hidden', state !== 'loading');
  weatherError.classList.toggle('hidden', state !== 'error');
  weatherResult.classList.toggle('hidden', state !== 'result');
}

// Step 1: turn a city name into latitude/longitude using Open-Meteo's free geocoding API
async function geocodeCity(cityName) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Geocoding service unavailable.');

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error(`Couldn't find "${cityName}". Check the spelling and try again.`);
  }
  return data.results[0]; // { name, country, latitude, longitude, ... }
}

// Step 2: fetch current weather conditions for a given latitude/longitude
async function fetchWeatherByCoords(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Weather service unavailable. Please try again shortly.');

  const data = await response.json();
  if (!data.current) throw new Error('No current weather data returned.');
  return data.current;
}

// Renders the fetched weather data onto the card
function renderWeather(place, current) {
  const info = getWeatherInfo(current.weather_code);

  weatherCity.textContent = `${place.name}${place.country ? ', ' + place.country : ''}`;
  weatherCondition.textContent = info.label;
  weatherIcon.textContent = info.icon;
  weatherTemp.textContent = `${Math.round(current.temperature_2m)}°C`;
  weatherHumidity.textContent = `${current.relative_humidity_2m}%`;
  weatherWind.textContent = `${current.wind_speed_10m} km/h`;
  weatherVibe.textContent = info.vibe;

  setWeatherState('result');
}

// Main handler: runs the full geocode -> forecast -> render pipeline
async function handleWeatherSearch(event) {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  setWeatherState('loading');

  try {
    const place = await geocodeCity(city);
    const current = await fetchWeatherByCoords(place.latitude, place.longitude);
    renderWeather(place, current);
  } catch (error) {
    weatherErrorText.textContent = error.message || 'Something went wrong. Please try again.';
    setWeatherState('error');
  }
}

weatherForm.addEventListener('submit', handleWeatherSearch);
