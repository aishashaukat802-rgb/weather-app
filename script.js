function showWeather() {

    // Fake / static data (no API)
    let weatherData = {
      city: "Islamabad",
      temp: "31°C",
      condition: "Sunny ☀️",
      humidity: "45%",
      wind: "12 km/h",
      date: "Today"
    };
  
    document.getElementById("result").innerHTML = `
      <h3>${weatherData.city}</h3>
      <p>📅 ${weatherData.date}</p>
      <p>🌡️ Temperature: ${weatherData.temp}</p>
      <p>🌥️ Condition: ${weatherData.condition}</p>
      <p>💧 Humidity: ${weatherData.humidity}</p>
      <p>🌬️ Wind: ${weatherData.wind}</p>
    `;
  }