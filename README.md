# Tomorrow Weather

🌐 **Live Website:** [Tomorrow Weather](https://tomorrow-weather.onrender.com/)
# Tomorrow Weather App

A weather forecasting web application that allows users to search for a city and view its weather forecast for the next day.

## Features

- Search weather forecasts by city name.
- View tomorrow's maximum and minimum temperatures.
- Display feels-like temperature and humidity.
- View wind speed and rain probability.
- Weather descriptions and dynamic weather icons.
- Error handling for invalid city names.
- Responsive design for mobile and desktop screens.

## Technologies Used

- **Frontend:** HTML, CSS, EJS
- **Backend:** Node.js, Express.js
- **API:** OpenWeatherMap 5 Day / 3 Hour Forecast API
- **HTTP Client:** Axios
- **Environment Variables:** dotenv

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Darshankulkarani/Tomorrow-Weather.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Tomorrow-Weather
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add your OpenWeatherMap API key:

   ```env
   API_KEY=your_api_key
   ```

5. Start the application:

   ```bash
   npm run dev
   ```

6. Open your browser and visit:

   ```text
   http://localhost:3000
   ```

## API

Weather data is provided by the [OpenWeatherMap API](https://openweathermap.org/forecast5).

## Future Improvements

- Deploy the application online.
- Improve the weather forecast presentation.
- Add more detailed weather information.
