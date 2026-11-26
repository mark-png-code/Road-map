console.log("Connected");

const wind = document.getElementById("wind");
const temperature = document.getElementById("temperature");

const url = "https://api.open-meteo.com/v1/forecast?latitude=51.44&longitude=5.47&current=temperature_2m,wind_speed_10m";

async function loadWeather() {
    const response = await fetch(url);
    const data = await response.json();
    temperature.textContent = `${data.current.temperature_2m} °C`;
    wind.textContent = `${data.current.wind_speed_10m} m/s`;
}

loadWeather();

