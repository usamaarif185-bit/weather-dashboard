// API Configuration
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Get free key from https://openweathermap.org/api
const BASE_URL = 'https://api.openweathermap.org';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const currentWeatherDiv = document.getElementById('currentWeather');
const forecastContainer = document.getElementById('forecastContainer');
const recentSearchesDiv = document.getElementById('recentSearches');
const errorMessageDiv = document.getElementById('errorMessage');
const suggestionsContainer = document.getElementById('suggestionsContainer');

// Local Storage Keys
const RECENT_SEARCHES_KEY = 'recentWeatherSearches';
const FAVORITES_KEY = 'favoriteLocations';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadRecentSearches();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    searchInput.addEventListener('input', handleSearchSuggestions);
    document.addEventListener('click', (e) => {
        if (e.target !== searchInput && e.target !== suggestionsContainer) {
            suggestionsContainer.classList.remove('active');
        }
    });
}

// Handle Search
async function handleSearch() {
    const city = searchInput.value.trim();
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    try {
        showLoading();
        const weatherData = await fetchWeatherData(city);
        if (weatherData) {
            displayCurrentWeather(weatherData);
            displayForecast(weatherData.coord.lat, weatherData.coord.lon);
            addToRecentSearches(city);
            hideError();
            searchInput.value = '';
            suggestionsContainer.classList.remove('active');
        }
    } catch (error) {
        showError('City not found. Please try again.');
        console.error('Search error:', error);
    }
}

// Fetch Weather Data
async function fetchWeatherData(city) {
    if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
        showError('API key not configured. Please add your OpenWeatherMap API key to app.js');
        return null;
    }

    try {
        const response = await fetch(
            `${BASE_URL}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw error;
    }
}

// Fetch 5-Day Forecast
async function fetchForecastData(lat, lon) {
    if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
        return null;
    }

    try {
        const response = await fetch(
            `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching forecast:', error);
        throw error;
    }
}

// Handle Search Suggestions
async function handleSearchSuggestions(e) {
    const value = e.target.value.trim();

    if (value.length < 2) {
        suggestionsContainer.classList.remove('active');
        return;
    }

    try {
        if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
            return;
        }

        const response = await fetch(
            `${BASE_URL}/geo/1.0/direct?q=${value}&limit=5&appid=${API_KEY}`
        );

        const data = await response.json();

        if (data.length > 0) {
            displaySuggestions(data);
        } else {
            suggestionsContainer.classList.remove('active');
        }
    } catch (error) {
        console.error('Error fetching suggestions:', error);
    }
}

// Display Suggestions
function displaySuggestions(suggestions) {
    suggestionsContainer.innerHTML = '';
    suggestionsContainer.classList.add('active');

    suggestions.forEach((suggestion) => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        const country = suggestion.country ? `, ${suggestion.country}` : '';
        div.textContent = `${suggestion.name}${country}`;
        div.addEventListener('click', () => {
            searchInput.value = suggestion.name;
            handleSearch();
        });
        suggestionsContainer.appendChild(div);
    });
}

// Display Current Weather
function displayCurrentWeather(data) {
    const { name, sys, main, weather, wind, clouds } = data;
    const condition = weather[0];
    const iconUrl = `https://openweathermap.org/img/wn/${condition.icon}@4x.png`;

    const html = `
        <div class="weather-card">
            <div class="weather-header">
                <div class="city-info">
                    <h2>${name}, ${sys.country}</h2>
                    <p>${new Date().toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    })}</p>
                </div>
                <div class="weather-icon">
                    <img src="${iconUrl}" alt="${condition.main}" style="width: 120px; height: 120px;">
                </div>
            </div>

            <div class="description">${condition.main} - ${condition.description}</div>
            <div class="temperature">${Math.round(main.temp)}°C</div>

            <div class="weather-main">
                <div class="weather-info">
                    <div class="weather-info-label">Feels Like</div>
                    <div class="weather-info-value">${Math.round(main.feels_like)}°C</div>
                </div>
                <div class="weather-info">
                    <div class="weather-info-label">Humidity</div>
                    <div class="weather-info-value">${main.humidity}%</div>
                </div>
                <div class="weather-info">
                    <div class="weather-info-label">Pressure</div>
                    <div class="weather-info-value">${main.pressure} hPa</div>
                </div>
                <div class="weather-info">
                    <div class="weather-info-label">Wind Speed</div>
                    <div class="weather-info-value">${wind.speed} m/s</div>
                </div>
                <div class="weather-info">
                    <div class="weather-info-label">Cloud Cover</div>
                    <div class="weather-info-value">${clouds.all}%</div>
                </div>
                <div class="weather-info">
                    <div class="weather-info-label">Visibility</div>
                    <div class="weather-info-value">${(data.visibility / 1000).toFixed(1)} km</div>
                </div>
            </div>
        </div>
    `;

    currentWeatherDiv.innerHTML = html;
}

// Display 5-Day Forecast
async function displayForecast(lat, lon) {
    try {
        const forecastData = await fetchForecastData(lat, lon);
        if (!forecastData) return;

        const dailyData = {};

        forecastData.list.forEach((item) => {
            const date = new Date(item.dt * 1000).toLocaleDateString();
            if (!dailyData[date]) {
                dailyData[date] = [];
            }
            dailyData[date].push(item);
        });

        const forecastHtml = Object.keys(dailyData)
            .slice(0, 5)
            .map((date) => {
                const dayData = dailyData[date];
                const temps = dayData.map((d) => d.main.temp);
                const maxTemp = Math.max(...temps);
                const minTemp = Math.min(...temps);
                const mainCondition = dayData[Math.floor(dayData.length / 2)];
                const iconUrl = `https://openweathermap.org/img/wn/${mainCondition.weather[0].icon}@2x.png`;

                return `
                    <div class="forecast-card">
                        <div class="forecast-date">${new Date(date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                        })}</div>
                        <div class="forecast-icon">
                            <img src="${iconUrl}" alt="${mainCondition.weather[0].main}" style="width: 50px; height: 50px;">
                        </div>
                        <div class="forecast-temp">${Math.round(maxTemp)}°C</div>
                        <div class="forecast-temp-range">${Math.round(minTemp)}°C</div>
                        <div class="forecast-desc">${mainCondition.weather[0].main}</div>
                    </div>
                `;
            })
            .join('');

        forecastContainer.innerHTML = forecastHtml;
    } catch (error) {
        console.error('Error displaying forecast:', error);
        forecastContainer.innerHTML = '<p>Unable to load forecast</p>';
    }
}

// Add to Recent Searches (Local Storage)
function addToRecentSearches(city) {
    let recentSearches = JSON.parse(
        localStorage.getItem(RECENT_SEARCHES_KEY) || '[]'
    );

    // Remove if already exists
    recentSearches = recentSearches.filter((s) => s.toLowerCase() !== city.toLowerCase());

    // Add to beginning
    recentSearches.unshift(city);

    // Keep only last 10
    recentSearches = recentSearches.slice(0, 10);

    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recentSearches));
    loadRecentSearches();
}

// Load Recent Searches
function loadRecentSearches() {
    const recentSearches = JSON.parse(
        localStorage.getItem(RECENT_SEARCHES_KEY) || '[]'
    );

    if (recentSearches.length === 0) {
        recentSearchesDiv.innerHTML = '<p>No recent searches</p>';
        return;
    }

    const html = recentSearches
        .map(
            (city) => `
            <button class="recent-search-btn" onclick="searchCity('${city}')">
                ${city}
            </button>
        `
        )
        .join('');

    recentSearchesDiv.innerHTML = html;
}

// Search City from Recent Searches
function searchCity(city) {
    searchInput.value = city;
    handleSearch();
}

// Show Loading State
function showLoading() {
    currentWeatherDiv.innerHTML = '<div class="weather-card loading"><div class="spinner"></div><p>Loading weather data...</p></div>';
}

// Show Error
function showError(message) {
    errorMessageDiv.textContent = message;
    errorMessageDiv.classList.add('show');
    setTimeout(hideError, 5000);
}

// Hide Error
function hideError() {
    errorMessageDiv.classList.remove('show');
}
