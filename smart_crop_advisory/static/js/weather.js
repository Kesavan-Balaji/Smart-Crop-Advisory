const btn = document.getElementById("getWeatherBtn");
const cityInput = document.getElementById("cityInput");

btn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (!city) return alert("Enter a city name!");

  const apiKey = "b2266053c196de1f4bab5471ef3f4a86";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById(
        "weatherResult"
      ).innerHTML = `<p>City not found 😢</p>`;
      return;
    }

    document.getElementById(
      "location"
    ).textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("description").textContent =
      data.weather[0].description;
    document.getElementById(
      "temperature"
    ).textContent = `🌡️ Temp: ${data.main.temp} °C`;
    document.getElementById(
      "humidity"
    ).textContent = `💧 Humidity: ${data.main.humidity}%`;
  } catch (err) {
    console.error(err);
  }
});
