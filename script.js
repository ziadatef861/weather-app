const apiKey = 'YOUR_API_KEY'; // Get from openweathermap.org

// Select elements
const tempEl = document.querySelector('.temp');
const locationEl = document.querySelector('.time-location p:nth-child(1)');
const timeEl = document.querySelector('.time-location p:nth-child(2)');
const conditionEl = document.querySelector('.condition p:last-child');
const imgEl = document.querySelector('.condition p:first-child');
const form = document.querySelector('form');
const input = document.querySelector('.search-area');

async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('City not found');
    const data = await response.json();
    
    // Update DOM
    tempEl.textContent = `${Math.round(data.main.temp)}°`;
    locationEl.textContent = data.name;
    timeEl.textContent = new Date().toLocaleString('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    conditionEl.textContent = data.weather[0].description;
    imgEl.innerHTML = `<img src="<https://openweathermap.org/img/wn/${data.weather>[0].icon}@2x.png" alt="weather icon">`;
  } catch (error) {
    alert('City not found!');
  }
}

// Event listener
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (city) fetchWeather(city);
  input.value = '';
});
