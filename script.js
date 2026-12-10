 // Your WeatherAPI key
const API_KEY = "5386668dc90542d988990509261109";

// WeatherAPI endpoint
const API_URL = "https://api.weatherapi.com/v1/current.json";

// Get HTML elements
const locationInput = document.getElementById("locationInput");
const searchButton = document.getElementById("searchButton");

const weatherResult = document.getElementById("weatherResult");
const errorMessage = document.getElementById("errorMessage");

const locationName = document.getElementById("locationName");
const countryName = document.getElementById("countryName");

const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const uv = document.getElementById("uv");

const lastUpdated = document.getElementById("lastUpdated");


// Get weather
async function getWeather() {

    const location = locationInput.value.trim();

    // Check if user entered something
    if (!location) {
        showError("Please enter a city or location.");
        return;
    }

    // Loading state
    searchButton.disabled = true;
    searchButton.textContent = "Loading...";
    errorMessage.textContent = "";

    try {

        const url =
            `${API_URL}?key=${API_KEY}` +
            `&q=${encodeURIComponent(location)}` +
            `&aqi=yes`;

        const response = await fetch(url);

        const data = await response.json();

        // WeatherAPI can return an error object
        if (!response.ok || data.error) {
            throw new Error(
                data.error?.message ||
                "Unable to find that location."
            );
        }

        displayWeather(data);

    } catch (error) {

        console.error("Weather API error:", error);

        weatherResult.classList.add("hidden");

        showError(
            error.message ||
            "Something went wrong. Please try again."
        );

    } finally {

        searchButton.disabled = false;
        searchButton.textContent = "Search";
    }
}


// Display weather data
function displayWeather(data) {

    const location = data.location;
    const current = data.current;

    // Location
    locationName.textContent = location.name;

    countryName.textContent =
        `${location.region ? location.region + ", " : ""}${location.country}`;

    // Temperature
    temperature.textContent = Math.round(current.temp_c);

    // Weather condition
    condition.textContent = current.condition.text;

    // Weather icon
    weatherIcon.src = "https:" + current.condition.icon;
    weatherIcon.alt = current.condition.text;

    // Additional information
    feelsLike.textContent =
        `${Math.round(current.feelslike_c)}°C`;

    humidity.textContent =
        `${current.humidity}%`;

    wind.textContent =
        `${current.wind_kph} km/h`;

    uv.textContent =
        current.uv;

    // Last updated
    lastUpdated.textContent =
        `Last updated: ${current.last_updated}`;

    // Show weather
    weatherResult.classList.remove("hidden");

    // Clear errors
    errorMessage.textContent = "";
}


// Show error message
function showError(message) {
    errorMessage.textContent = message;
}


// Search when button is clicked
searchButton.addEventListener("click", getWeather);


// Search when Enter is pressed
locationInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        getWeather();
    }

});


// Load London by default
window.addEventListener("DOMContentLoaded", function () {

    locationInput.value = "London";

    getWeather();

});