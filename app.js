const apiKey = "YOUR_API_KEY";
const city = "London";
const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(apiURL)
.then(function(response) {

    const data = response.data;

    const cityName = data.name;
    const temperature = data.main.temp;
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;

    const iconURL = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    document.getElementById("city").textContent = cityName;
    document.getElementById("temperature").textContent = Temperature: ${temperature}°C;
    document.getElementById("description").textContent = description;
    document.getElementById("icon").src = iconURL;

})
.catch(function(error) {

    console.error("Error fetching weather data:", error);
    alert("Failed to fetch weather data.");

});
