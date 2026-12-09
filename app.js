let weather = { city: "Pune", temperature: 28, windspeed: 10 };
const result = document.querySelector("#result");

const render = () => {
  result.innerHTML = "";
  if (weather === null) return;

  const city = document.createElement("p");
  city.textContent = weather.city;

  const temp = document.createElement("p");
  temp.textContent = `Temperature: ${weather.temperature}°C`;

  const wind = document.createElement("p");
  wind.textContent = `Wind: ${weather.windspeed} km/h`;

  result.appendChild(city);
  result.appendChild(temp);
  result.appendChild(wind);
};

render();
render();
const searchBtn = document.querySelector("#searchbtn");
const cityInput = document.querySelector("#cityinput");
const status = document.querySelector("#status");

const searchWeather = async () => {
  const city = cityInput.value.trim();
  if (city === "") return;

  status.textContent = "Loading...";

  try {
    // Fetch 1: city name to coordinates
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const geoData = await geoResponse.json();
    const place = geoData.results?.[0];

    if (!place) {
      weather = null;
      render();
      status.textContent = "City not found";
      return;
    }

    // Fetch 2: coordinates to weather
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true`
    );
    const weatherData = await weatherResponse.json();

    weather = {
      city: place.name,
      temperature: weatherData.current_weather.temperature,
      windspeed: weatherData.current_weather.windspeed,
    };

    render();
    status.textContent = "";
  } catch (error) {
    status.textContent = "Failed to load weather";
  }
};

searchBtn.addEventListener("click", searchWeather);