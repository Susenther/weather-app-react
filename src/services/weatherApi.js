export async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch city data");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }
  const result = data.results[0];

  if (result.name.toLowerCase() !== city.toLowerCase()) {
    throw new Error("Please enter a valid city name");
  }

  return result;
}

export async function getWeather(latitude, longitude, settings) {

  const params = new URLsearchParams({
        latitude : latitude,
        longitude : longitude,
        current :"temperature_2m,wind_speed_2m,weather_code",
        daily : "weather_code,temperature_2m_max,temperature_2m_min",
        hourly : "temperature_2m,weather_code",
        temperature_unit: settings.temperature_unit,
        wind_speed_unit : settings.wind_speed_unit,
        forecast_days : settings.forecast_days,
        timezone : "auto"
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const data = await response.json();

  return data;
}
