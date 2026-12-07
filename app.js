
async function getWeather() {
    let city = document.getElementById("city").value;

    try {
        let url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
        let res = await fetch(url);
        let geo = await res.json();

        if (!geo.results) {
            throw new Error("City not found");
        }

        let place = geo.results[0];

        let weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;

        let response = await fetch(weatherURL);
        let data = await response.json();

        document.getElementById("name").innerText = place.name;
        document.getElementById("temp").innerText = data.current.temperature_2m + " °C";
        document.getElementById("humidity").innerText = "Humidity: " + data.current.relative_humidity_2m + "%";
        document.getElementById("wind").innerText = "Wind Speed: " + data.current.wind_speed_10m + " km/h";

        document.getElementById("error").innerText = "";

    } catch (error) {
        document.getElementById("error").innerText = error.message;
    }
}
