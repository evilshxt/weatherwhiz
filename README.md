# WeatherWhiz - Your Weather Companion

A beautiful, responsive weather application built with HTML, Tailwind CSS, and JavaScript. Get real-time weather updates and 5-day forecasts powered by the free Open-Meteo API with no API key required.

## Features

✅ **Real-time Weather Data** - Current temperature, wind speed, humidity, and weather conditions
✅ **5-Day Forecast** - Predicted weather conditions for the next 5 days
✅ **Geolocation Detection** - Automatically detects your location on page load
✅ **City Search** - Search for weather in any city worldwide using Open-Meteo Geocoding
✅ **Dynamic Backgrounds** - Beautiful gradient backgrounds that change based on weather conditions
✅ **Responsive Design** - Beautiful UI that works on mobile, tablet, and desktop
✅ **Smooth Animations** - Professional transitions and hover effects
✅ **Local Storage** - Saves your last searched city for quick access
✅ **Error Handling** - Graceful error messages and loading states
✅ **Modern UI** - Glass morphism effects with Tailwind CSS
✅ **No API Keys Required** - Uses free Open-Meteo API with no authentication needed

## Project Structure

```
WeatherWhiz/
├── index.html          # Main HTML file
├── style.css           # Custom CSS animations and styles
├── script.js           # JavaScript logic and API integration
└── README.md           # This file
```

## Setup Instructions

### ✨ No API Keys Required!

This app uses the **free Open-Meteo API** which requires no authentication or API keys.

### 1. Open the App

Simply open `index.html` in your web browser. The app will:
1. Request your location permission
2. Fetch weather data for your location using Open-Meteo API
3. Display current weather and 5-day forecast
4. Apply a beautiful gradient background based on weather conditions

### 2. That's It!

No configuration needed. The app is ready to use immediately.

## How to Use

### Automatic Location Detection
- On first load, the app requests permission to access your location
- If allowed, it automatically fetches weather for your current location
- If denied, you can manually search for a city

### Search for a City
1. Type a city name in the search bar
2. Press Enter or click the Search button
3. The app fetches weather data for that city
4. Your search is saved to localStorage

### Refresh Weather
- Click the Refresh button to update weather data
- Works with your current location or last searched city

### Responsive Design
- Works seamlessly on mobile, tablet, and desktop
- Touch-friendly buttons and inputs
- Optimized layout for all screen sizes

## Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Modern JavaScript with async/await
- **FontAwesome** - Icon library
- **Open-Meteo API** - Free weather data (no API key required)
- **Open-Meteo Geocoding API** - Free city name to coordinates conversion

## API Documentation

### Open-Meteo Weather API
- Endpoint: `https://api.open-meteo.com/v1/forecast`
- Parameters: `latitude`, `longitude`, `current`, `daily`, `timezone`
- Returns: Current weather, daily forecast, and more
- Documentation: [Open-Meteo Docs](https://open-meteo.com/en/docs)

### Open-Meteo Geocoding API
- Endpoint: `https://geocoding-api.open-meteo.com/v1/search`
- Parameters: `name`, `count`, `language`, `format`
- Returns: City coordinates and metadata
- Documentation: [Geocoding Docs](https://open-meteo.com/en/docs/geocoding-api)

### WMO Weather Codes
The app uses WMO (World Meteorological Organization) weather codes:
- **0-3**: Clear to overcast skies
- **45-48**: Fog
- **51-67**: Drizzle and light rain
- **71-77, 85-86**: Snow
- **80-82**: Rain showers
- **95-99**: Thunderstorms

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Features Breakdown

### Current Weather Display
- Large temperature display
- Weather condition with icon (mapped from WMO codes)
- "Feels like" temperature
- Humidity percentage
- Wind speed
- Dynamic gradient background based on weather

### 5-Day Forecast
- Daily forecast cards
- High/low temperatures
- Weather condition icons
- Wind speed for each day
- Smooth animations on hover

### UI/UX Features
- Glass morphism design
- Smooth fade-in animations
- Hover effects on cards
- Loading spinner
- Error notifications
- Responsive grid layouts
- Custom scrollbar styling
- Weather-based gradient backgrounds (8 different weather categories)

### Data Persistence
- Last searched city saved to localStorage
- Automatically loads on next visit
- Easy to clear and search new cities

### Background Gradients by Weather
- **Clear Sky**: Bright yellow to orange to sky blue
- **Partly Cloudy**: Light blue to periwinkle
- **Overcast**: Gray tones
- **Fog**: Light gray and silver
- **Drizzle**: Purple and lavender
- **Rain**: Dark blue tones
- **Thunderstorm**: Very dark gray and charcoal
- **Snow**: Light cyan and blue

## Error Handling

The app handles various error scenarios:
- **Location denied** - Prompts user to search manually
- **Invalid city** - Shows error message
- **API failures** - Graceful fallback with user-friendly messages
- **Network issues** - Clear error notifications

## Performance Optimizations

- Efficient API calls with error handling
- Smooth CSS transitions instead of JavaScript animations
- No external image loading (uses CSS gradients only)
- Minimal DOM manipulation
- Async/await for non-blocking operations
- Free API with no rate limiting concerns for personal use

## Customization

### Change Weather Background Gradients
Edit the gradient colors in `style.css` under the "WEATHER-BASED GRADIENTS" section:
```css
body.weather-clear {
    background: linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #87CEEB 100%) !important;
}
```

### Modify Forecast Days
In `script.js`, change the loop range in `displayForecast()`:
```javascript
for (let i = 1; i < 6 && i < time.length; i++) // Change 6 to desired number of days
```

### Adjust Animation Speed
Edit the `duration` classes in `index.html`:
- `duration-300` - 300ms animations
- `duration-1000` - 1000ms animations

### Add More Weather Code Mappings
Edit the `getWeatherFromCode()` function in `script.js` to customize weather descriptions and icons for specific WMO codes.

## Future Enhancements

- Hourly forecast
- Weather alerts
- Multiple city comparison
- Dark/Light theme toggle
- Air quality index
- UV index
- Sunrise/sunset times
- Weather history charts

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions:
1. Check the browser console for error messages
2. Ensure you have internet connection
3. Verify geolocation permission is granted
4. Try searching for a different city
5. Check Open-Meteo API status at https://open-meteo.com

## Credits

- **Open-Meteo** - Free weather data provider (https://open-meteo.com)
- **Tailwind CSS** - CSS framework (https://tailwindcss.com)
- **FontAwesome** - Icon library (https://fontawesome.com)
- **WMO** - Weather code standards

---

**WeatherWhiz © 2025** - Your Weather Companion

Built with ❤️ using Open-Meteo API (No API keys required!)
