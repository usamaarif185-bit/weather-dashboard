# Weather Dashboard 🌤️

A beautiful and responsive weather dashboard that fetches real-time weather data from the OpenWeatherMap API.

## Features

✨ **Real-Time Weather Data**
- Current weather conditions with detailed information
- Temperature, humidity, pressure, wind speed, and visibility
- Weather icon representation

🔍 **Search Functionality**
- Search weather by city name
- Auto-complete suggestions as you type
- Recent searches stored in local storage

📅 **5-Day Forecast**
- Daily weather forecast
- Max/min temperatures
- Weather conditions
- Weather icons

💾 **Local Storage**
- Store recent searches
- Persist favorite locations
- No server-side storage required

📱 **Responsive Design**
- Works on desktop, tablet, and mobile
- Beautiful gradient background
- Smooth animations and transitions

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Free OpenWeatherMap API key from [openweathermap.org](https://openweathermap.org/api)

### Installation

1. Clone the repository
```bash
git clone https://github.com/usamaarif185-bit/weather-dashboard.git
cd weather-dashboard
```

2. Get your API key
   - Visit [OpenWeatherMap API](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key

3. Add your API key
   - Open `app.js`
   - Replace `YOUR_OPENWEATHERMAP_API_KEY` with your actual API key:
   ```javascript
   const API_KEY = 'your_api_key_here';
   ```

4. Open `index.html` in your browser or run a local server

### Running Locally

**Using Python:**
```bash
python -m http.server 8000
# Visit http://localhost:8000
```

**Using Node.js (with http-server):**
```bash
npm install -g http-server
http-server
# Visit http://localhost:8080
```

**Using VS Code Live Server:**
- Install the Live Server extension
- Right-click on `index.html` and select "Open with Live Server"

## Usage

1. **Search for a City**
   - Type a city name in the search box
   - Click search or press Enter
   - Weather data will be displayed

2. **Auto-Complete**
   - Start typing a city name
   - Select from the suggestions dropdown

3. **Recent Searches**
   - Click any recent search button to quickly view weather for that city
   - Last 10 searches are saved

4. **View Details**
   - Current weather card shows all important information
   - Forecast section shows next 5 days

## API Used

- **OpenWeatherMap API**
  - Current Weather Data: `https://api.openweathermap.org/data/2.5/weather`
  - 5-Day Forecast: `https://api.openweathermap.org/data/2.5/forecast`
  - Geo Coding: `https://api.openweathermap.org/geo/1.0/direct`

## Local Storage

The app uses browser's local storage to store:
- Recent searches (up to 10 cities)
- User preferences (can be extended)

No data is sent to any server except OpenWeatherMap for weather data.

## File Structure

```
weather-dashboard/
├── index.html        # Main HTML file
├── styles.css        # CSS styling and animations
├── app.js            # JavaScript functionality
├── package.json      # Project metadata
├── .gitignore        # Git ignore rules
└── README.md         # Documentation
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Animations
- **Vanilla JavaScript** - No frameworks, pure JS
- **OpenWeatherMap API** - Real-time weather data
- **Font Awesome** - Icons
- **Local Storage API** - Client-side data persistence

## Features Roadmap

- [ ] Temperature unit toggle (Celsius/Fahrenheit)
- [ ] Dark/Light theme
- [ ] Favorite locations
- [ ] More detailed weather alerts
- [ ] Hourly forecast
- [ ] Air quality index
- [ ] Weather alerts notifications
- [ ] PWA support for offline mode
- [ ] Multi-language support

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

- Free OpenWeatherMap API has rate limits (60 calls/min)
- Forecast accuracy depends on OpenWeatherMap data
- Requires active internet connection

## Troubleshooting

### "City not found" error
- Check spelling of city name
- Try with country code (e.g., "London, UK")
- Ensure API key is valid

### API key not working
- Verify key is copied correctly from OpenWeatherMap
- Check if API key is active (not expired)
- Free tier may need 10 minutes to activate

### No data showing
- Check browser console for errors (F12)
- Verify internet connection
- Clear browser cache and reload
- Confirm API key is in app.js

## License

MIT License - feel free to use this project for any purpose.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Author

Created with ❤️ for weather enthusiasts

---

**Live Demo:** [Add your GitHub Pages link here]

**GitHub Repository:** https://github.com/usamaarif185-bit/weather-dashboard
