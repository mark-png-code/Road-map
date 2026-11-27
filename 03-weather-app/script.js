console.log("Connected");

const windText = document.getElementById("wind");
const temperatureText = document.getElementById("temperature");
const cityTitle = document.getElementById("city-name");
const cityInput = document.getElementById("city-input");
const cityForm = document.getElementById("city-form");
    

async function loadWeather(cityName) {
    try {
        const url_geocode = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`;
        const geocodeResponse = await fetch(url_geocode);
        const geocodeData = await geocodeResponse.json();
        if (!geocodeData.results) {
            cityTitle.textContent = `City "${cityName}" not found`;
            windText.textContent = "--";
            temperatureText.textContent = "--";
            return;
        }
        const city = geocodeData.results[0];
        const url_open_meteo = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,wind_speed_10m`;
        const weatherResponse = await fetch(url_open_meteo);
        const weatherData = await weatherResponse.json();
        windText.textContent = `${weatherData.current.wind_speed_10m} km/h`;
        temperatureText.textContent = `${weatherData.current.temperature_2m} °C`;
        cityTitle.textContent = `Weather in ${city.name}`;
    }
    catch (error) {
        console.error("Error loading weather data:", error);
        cityTitle.textContent = "Could not load the weather. Check your connection.";
        windText.textContent = "--";
        temperatureText.textContent = "--";
    }
}


cityForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const cityName = cityInput.value.trim();
    loadWeather(cityName);
});

loadWeather("Eindhoven");
