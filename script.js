const apiKey = "YOUR_API_KEY"; // 🔑 Replace with your OpenWeather API key
const weatherDiv = document.getElementById("weather");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    const weatherHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="">
      <p class="temp">${Math.round(data.main.temp)}°C</p>
      <p class="desc">${data.weather[0].description}</p>
      <div class="details">
        <p>💨 Wind: ${data.wind.speed} m/s</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
      </div>
    `;

    weatherDiv.innerHTML = weatherHTML;
  } catch (error) {
    weatherDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  }
});
