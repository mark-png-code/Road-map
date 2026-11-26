console.log("Connected");

const windText = document.getElementById("wind");
const temperatureText = document.getElementById("temperature");

const url = "https://api.open-meteo.com/v1/forecast?latitude=51.44&longitude=5.47&current=temperature_2m,wind_speed_10m";

async function loadWeather() {
    const response = await fetch(url);
    const data = await response.json();
    temperatureText.textContent = `${data.current.temperature_2m} °C`;
    windText.textContent = `${data.current.wind_speed_10m} km/h`;
}

loadWeather();

