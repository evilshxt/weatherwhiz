// ===========================
// WEATHER WHIZ - MAIN SCRIPT
// Open-Meteo API Implementation (No API Key Required)
// ===========================

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const errorMessage = document.getElementById('errorMessage');
const weatherContent = document.getElementById('weatherContent');
const bodyBg = document.getElementById('bodyBg');

// Current location variables
let currentCity = null;
let currentLat = null;
let currentLon = null;
let currentWeatherCode = null;

// ===========================
// INITIALIZATION
// ===========================

/**
 * Initialize the app on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    // Load last searched city from localStorage
    const savedCity = localStorage.getItem('lastCity');
    
    if (savedCity) {
        currentCity = savedCity;
        fetchWeatherByCity(savedCity);
    } else {
        // Try to get user's current location
        getLocationAndFetchWeather();
    }
    
    // Event listeners
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    refreshBtn.addEventListener('click', handleRefresh);
});

// ===========================
// LOCATION HANDLING
// ===========================

/**
 * Get user's current location and fetch weather
 */
function getLocationAndFetchWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser. Please search for a city.');
        return;
    }
    
    showLoading();
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            currentLat = position.coords.latitude;
            currentLon = position.coords.longitude;
            fetchWeatherByCoordinates(currentLat, currentLon);
        },
        (error) => {
            console.warn('Geolocation error:', error);
            showError('Unable to access your location. Please search for a city manually.');
        }
    );
}

// ===========================
// SEARCH HANDLING
// ===========================

/**
 * Handle search button click
 */
function handleSearch() {
    const city = searchInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name.');
        return;
    }
    
    currentCity = city;
    localStorage.setItem('lastCity', city);
    fetchWeatherByCity(city);
}

/**
 * Handle refresh button click
 */
function handleRefresh() {
    refreshBtn.classList.add('refreshing');
    
    if (currentCity) {
        fetchWeatherByCity(currentCity);
    } else if (currentLat && currentLon) {
        fetchWeatherByCoordinates(currentLat, currentLon);
    } else {
        getLocationAndFetchWeather();
    }
    
    setTimeout(() => {
        refreshBtn.classList.remove('refreshing');
    }, 1000);
}

// ===========================
// API CALLS - OPEN-METEO (Free, No API Key Required)
// ===========================

/**
 * Fetch weather data by city name using Open-Meteo Geocoding API
 */
async function fetchWeatherByCity(city) {
    showLoading();
    
    try {
        // Get coordinates from city name using Open-Meteo Geocoding API
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );
        
        if (!geoResponse.ok) throw new Error('Geocoding API error');
        
        const geoData = await geoResponse.json();
        
        if (!geoData.results || geoData.results.length === 0) {
            showError('City not found. Please try another search.');
            return;
        }
        
        const { latitude, longitude, name, country } = geoData.results[0];
        currentLat = latitude;
        currentLon = longitude;
        currentCity = `${name}, ${country}`;
        
        // Fetch weather data
        await fetchWeatherByCoordinates(latitude, longitude);
    } catch (error) {
        console.error('Error fetching weather:', error);
        showError('Failed to fetch weather data. Please check the city name and try again.');
    }
}

/**
 * Fetch weather data by coordinates using Open-Meteo Weather API
 */
async function fetchWeatherByCoordinates(lat, lon) {
    try {
        // Fetch current weather and 7-day forecast from Open-Meteo
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,apparent_temperature&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max&timezone=auto`
        );
        
        if (!weatherResponse.ok) throw new Error('Weather API error');
        
        const weatherData = await weatherResponse.json();
        
        // Display weather data
        displayCurrentWeather(weatherData);
        displayForecast(weatherData);
        
        // Update background based on weather condition
        updateBackgroundByWeatherCode(weatherData.current.weather_code);
        
        hideLoading();
    } catch (error) {
        console.error('Error fetching weather data:', error);
        showError('Failed to fetch weather data. Please try again.');
    }
}

// ===========================
// DISPLAY FUNCTIONS
// ===========================

/**
 * Display current weather information
 */
function displayCurrentWeather(data) {
    const { current } = data;
    const { temperature_2m, weather_code, wind_speed_10m, relative_humidity_2m, apparent_temperature } = current;
    
    // Get weather description and icon from weather code
    const { description, icon } = getWeatherFromCode(weather_code);
    
    // Update city name
    document.getElementById('cityName').textContent = currentCity || 'Unknown Location';
    
    // Update date
    const date = new Date();
    document.getElementById('weatherDate').textContent = date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Update temperature
    document.getElementById('temperature').textContent = `${Math.round(temperature_2m)}°C`;
    
    // Update weather description
    document.getElementById('weatherDescription').textContent = description;
    
    // Update feels like
    document.getElementById('feelsLike').textContent = `Feels like ${Math.round(apparent_temperature)}°C`;
    
    // Update weather icon
    updateWeatherIcon(icon);
    
    // Update weather details
    document.getElementById('humidity').textContent = `${relative_humidity_2m}%`;
    document.getElementById('windSpeed').textContent = `${wind_speed_10m.toFixed(1)} m/s`;
    document.getElementById('visibility').textContent = 'N/A';
    document.getElementById('pressure').textContent = 'N/A';
    
    // Store weather code for background updates
    currentWeatherCode = weather_code;
}

/**
 * Display 5-day forecast
 */
function displayForecast(data) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';
    
    const { daily, daily_units } = data;
    const { time, weather_code, temperature_2m_max, temperature_2m_min, wind_speed_10m_max } = daily;
    
    // Display first 5 days (skip today, show next 4 days + tomorrow)
    for (let i = 1; i < 6 && i < time.length; i++) {
        const date = new Date(time[i]);
        const day = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        
        const card = createForecastCard(
            day,
            weather_code[i],
            temperature_2m_max[i],
            temperature_2m_min[i],
            wind_speed_10m_max[i]
        );
        forecastContainer.appendChild(card);
    }
}

/**
 * Create a forecast card element
 */
function createForecastCard(day, weatherCode, tempMax, tempMin, windSpeed) {
    const { description, icon } = getWeatherFromCode(weatherCode);
    
    const card = document.createElement('div');
    card.className = 'forecast-card bg-white bg-opacity-10 rounded-2xl p-4 backdrop-blur-sm border border-white border-opacity-20 text-white text-center';
    
    card.innerHTML = `
        <p class="font-semibold text-sm mb-3">${day}</p>
        <i class="fas ${icon} text-4xl text-yellow-300 mb-3 block"></i>
        <p class="text-xs text-gray-200 mb-3 capitalize">${description}</p>
        <div class="flex justify-between items-center mb-2">
            <span class="text-lg font-bold">${Math.round(tempMax)}°</span>
            <span class="text-sm text-gray-300">${Math.round(tempMin)}°</span>
        </div>
        <p class="text-xs text-gray-300">Wind: ${windSpeed.toFixed(1)} m/s</p>
    `;
    
    return card;
}

/**
 * Update weather icon based on FontAwesome icon class
 */
function updateWeatherIcon(iconClass) {
    const iconElement = document.getElementById('weatherIcon');
    iconElement.className = `fas ${iconClass} text-8xl text-yellow-300 drop-shadow-lg`;
}

/**
 * Map WMO Weather Codes to descriptions and FontAwesome icons
 * Reference: https://www.open-meteo.com/en/docs
 */
function getWeatherFromCode(code) {
    const weatherCodeMap = {
        0: { description: 'Clear sky', icon: 'fa-sun', category: 'clear' },
        1: { description: 'Mainly clear', icon: 'fa-sun', category: 'clear' },
        2: { description: 'Partly cloudy', icon: 'fa-cloud-sun', category: 'partly-cloudy' },
        3: { description: 'Overcast', icon: 'fa-cloud', category: 'overcast' },
        45: { description: 'Foggy', icon: 'fa-smog', category: 'fog' },
        48: { description: 'Depositing rime fog', icon: 'fa-smog', category: 'fog' },
        51: { description: 'Light drizzle', icon: 'fa-cloud-rain', category: 'drizzle' },
        53: { description: 'Moderate drizzle', icon: 'fa-cloud-rain', category: 'drizzle' },
        55: { description: 'Dense drizzle', icon: 'fa-cloud-rain', category: 'drizzle' },
        61: { description: 'Slight rain', icon: 'fa-cloud-rain', category: 'rain' },
        63: { description: 'Moderate rain', icon: 'fa-cloud-rain', category: 'rain' },
        65: { description: 'Heavy rain', icon: 'fa-cloud-rain', category: 'rain' },
        71: { description: 'Slight snow', icon: 'fa-snowflake', category: 'snow' },
        73: { description: 'Moderate snow', icon: 'fa-snowflake', category: 'snow' },
        75: { description: 'Heavy snow', icon: 'fa-snowflake', category: 'snow' },
        77: { description: 'Snow grains', icon: 'fa-snowflake', category: 'snow' },
        80: { description: 'Slight rain showers', icon: 'fa-cloud-rain', category: 'rain' },
        81: { description: 'Moderate rain showers', icon: 'fa-cloud-rain', category: 'rain' },
        82: { description: 'Violent rain showers', icon: 'fa-cloud-rain', category: 'rain' },
        85: { description: 'Slight snow showers', icon: 'fa-snowflake', category: 'snow' },
        86: { description: 'Heavy snow showers', icon: 'fa-snowflake', category: 'snow' },
        95: { description: 'Thunderstorm', icon: 'fa-bolt', category: 'thunderstorm' },
        96: { description: 'Thunderstorm with slight hail', icon: 'fa-bolt', category: 'thunderstorm' },
        99: { description: 'Thunderstorm with heavy hail', icon: 'fa-bolt', category: 'thunderstorm' }
    };
    
    return weatherCodeMap[code] || { description: 'Unknown', icon: 'fa-cloud', category: 'overcast' };
}

/**
 * Update background gradient based on weather code
 */
function updateBackgroundByWeatherCode(weatherCode) {
    const { category } = getWeatherFromCode(weatherCode);
    
    // Remove all weather classes
    bodyBg.className = bodyBg.className.replace(/weather-\S+/g, '');
    
    // Add new weather class
    bodyBg.classList.add(`weather-${category}`);
}

// ===========================
// UI STATE FUNCTIONS
// ===========================

/**
 * Show loading state
 */
function showLoading() {
    loadingState.classList.remove('hidden');
    errorState.classList.add('hidden');
    weatherContent.classList.add('hidden');
}

/**
 * Hide loading state
 */
function hideLoading() {
    loadingState.classList.add('hidden');
    weatherContent.classList.remove('hidden');
}

/**
 * Show error message
 */
function showError(message) {
    errorMessage.textContent = message;
    errorState.classList.remove('hidden');
    loadingState.classList.add('hidden');
    weatherContent.classList.add('hidden');
    
    // Auto-hide error after 5 seconds
    setTimeout(() => {
        errorState.classList.add('hidden');
    }, 5000);
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

/**
 * Format temperature
 */
function formatTemp(temp) {
    return Math.round(temp);
}

/**
 * Format wind speed
 */
function formatWindSpeed(speed) {
    return speed.toFixed(1);
}
