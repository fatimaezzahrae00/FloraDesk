const weatherCodeMap = {
    0: ["Clear Sky", "sun.png"],
    1: ["Mainly Clear", "sun.png"],
    2: ["Partly Cloudy", "cloudy.png"],
    3: ["Overcast", "overcast.png"],
    45: ["Fog", "fog.png"],
    48: ["Depositing Rime Fog", "fog.png"],
    51: ["Light Drizzle", "rain.png"],
    53: ["Moderate Drizzle", "rain.png"],
    55: ["Dense Drizzle", "rain.png"],
    56: ["Light Freezing Drizzle", "rain.png"],
    57: ["Dense Freezing Drizzle", "rain.png"],
    61: ["Slight Rain", "rain.png"],
    63: ["Moderate Rain", "rain.png"],
    65: ["Heavy Rain", "rain.png"],
    66: ["Light Freezing Rain", "rain.png"],
    67: ["Dense Freezing Rain", "rain.png"],
    71: ["Light Snow", "snow.png"],
    73: ["Moderate Snow", "snow.png"],
    75: ["Heavy Snow", "snow.png"],
    77: ["Snow Grains", "snow.png"],
    80: ["Slight Rain Showers", "rain.png"],
    81: ["Moderate Rain Showers", "rain.png"],
    82: ["Violent Rain Showers", "rain.png"],
    85: ["Slight Snow Showers", "snow.png"],
    86: ["Heavy Snow Showers", "snow.png"],
    95: ["Thunderstorm", "thunderstorm.png"],
    96: ["Thunderstorm With Slight Hail", "thunderstorm.png"],
    99: ["Thunderstorm With Heavy Hail", "thunderstorm.png"]
};

const searchVille = document.getElementById('searchVille');
const searchbtn = document.getElementById('searchbtn');

searchbtn.addEventListener("click", wheather);

export async function wheather() {

    const ville = searchVille.value.toLowerCase().trim();

    if (ville === "") {
        // alert("Veuillez entrer une ville");
        return;
    }

    
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}`;

    const responseMeteo = await fetch(geoUrl);
    const dataLongitud = await responseMeteo.json();

    if (!dataLongitud.results || dataLongitud.results.length === 0) {
        alert("Ville introuvable");
        return;
    }

    const latitude = dataLongitud.results[0].latitude;
    const longitude = dataLongitud.results[0].longitude;
    const country = dataLongitud.results[0].country;
    const name = dataLongitud.results[0].name;

    // Récupérer la météo
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const response = await fetch(weatherUrl);
    const dataMeteo = await response.json();

    const temperature = dataMeteo.current_weather.temperature;
    const windSpeed = dataMeteo.current_weather.windspeed;
    const weathercode = dataMeteo.current_weather.weathercode;

    const [weatherCondition, weatherImage] = weatherCodeMap[weathercode];

    
    document.getElementById("ville").innerText = `${name}, ${country}`;

    document.getElementById("weather-image").src = `image/${weatherImage}`;

    document.getElementById("temperature").innerText = `${temperature} °C`;

    document.getElementById("WeatherCondition").innerText = weatherCondition;

    document.getElementById("vent").innerText = `${windSpeed} km/h`;

}