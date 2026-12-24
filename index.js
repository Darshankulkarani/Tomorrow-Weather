
import express from "express";
import axios from "axios";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();
 console.log("API Key loaded:", !!process.env.API_KEY);
// Create Express application
const app = express();
app.use(express.static("public"));

// Set EJS as the view engine
app.set("view engine", "ejs");

// Set the port number
const port = process.env.PORT || 3000;

// Home route

app.get("/", async (req, res) => {

    const city = req.query.city;
    let tomorrowWeather = null;
    let errorMessage=null;
    if (city) {
        try {
            const response = await axios.get(
                "https://api.openweathermap.org/data/2.5/forecast",
                {
                    params: {
                        q: city,
                        appid: process.env.API_KEY,
                        units: "metric"
                    }
                }
            );

            const weatherData = response.data;

            // Get the city's current date
            const timezone = weatherData.city.timezone;

            const cityDate = new Date(Date.now() + timezone * 1000);

            // Calculate tomorrow's date
            const tomorrow = new Date(
                Date.UTC(
                    cityDate.getUTCFullYear(),
                    cityDate.getUTCMonth(),
                    cityDate.getUTCDate() + 1
                )
            ).toISOString().split("T")[0];

            // Extract tomorrow's forecast
            const tomorrowForecast = weatherData.list.filter((item) => {
                const forecastDate = new Date(
                    (item.dt + timezone) * 1000
                ).toISOString().split("T")[0];

                return forecastDate === tomorrow;
            });

         // Get the maximum and minimum temperatures
const maxTemp = Math.max(
    ...tomorrowForecast.map(item => item.main.temp_max)
);

const minTemp = Math.min(
    ...tomorrowForecast.map(item => item.main.temp_min)
);

// Find the forecast closest to midday
const middayForecast = tomorrowForecast.reduce((closest, item) => {
    const hour = new Date(
        (item.dt + timezone) * 1000
    ).getUTCHours();

    const closestHour = new Date(
        (closest.dt + timezone) * 1000
    ).getUTCHours();

    return Math.abs(hour - 12) < Math.abs(closestHour - 12)
        ? item
        : closest;
});

 tomorrowWeather = {
    city: weatherData.city.name,
    maxTemp: Math.round(maxTemp),
    minTemp: Math.round(minTemp),
    description: middayForecast.weather[0].description,
    icon: middayForecast.weather[0].icon,
    feelsLike: Math.round(middayForecast.main.feels_like),
    humidity: middayForecast.main.humidity,
    rainProbability: Math.round(
        Math.max(...tomorrowForecast.map(item => item.pop)) * 100
    ),
    windSpeed: middayForecast.wind.speed
};

console.log(tomorrowWeather);

        } catch (error) {
    console.log(error.response?.data || error.message);

    if (error.response?.status === 404) {
        errorMessage = "City not found. Please check the spelling.";
    } else {
        errorMessage = "Something went wrong. Please try again.";
    }
}
    }

    res.render("index.ejs", {
        city: city,
        weather:tomorrowWeather,
        error:errorMessage
    });

});


// Start the server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
