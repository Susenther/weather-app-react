const weatherConditions = {
    "0": { label: "Clear sky", icon: "☀️" },
    "1": { label: "Mainly clear", icon: "🌤" },
    "2": { label: "Partly cloudy", icon: "⛅️" },
    "3": { label: "Overcast", icon: "☁️" },
    "45": { label: "Fog", icon: "🌫" },
    "48": { label: "Depositing rime fog", icon: "🌫" },
    "51": { label: "Light drizzle", icon: "🌦" },
    "53": { label: "Moderate drizzle", icon: "🌦" },
    "55": { label: "Dense drizzle", icon: "🌧" },
    "56": { label: "Light freezing drizzle", icon: "🥶" },
    "57": { label: "Dense freezing drizzle", icon: "🥶" },
    "61": { label: "Slight rain", icon: "🌦" },
    "63": { label: "Moderate rain", icon: "🌧" },
    "65": { label: "Heavy rain", icon: "🌧" },
    "66": { label: "Light freezing rain", icon: "🧊" },
    "67": { label: "Heavy freezing rain", icon: "🧊" },
    "71": { label: "Slight snowfall", icon: "🌨" },
    "73": { label: "Moderate snowfall", icon: "🌨" },
    "75": { label: "Heavy snowfall", icon: "❄️" },
    "77": { label: "Snow grains", icon: "❄️" },
    "80": { label: "Slight rain showers", icon: "🌦" },
    "81": { label: "Moderate rain showers", icon: "🌧" },
    "82": { label: "Violent rain showers", icon: "⛈" },
    "85": { label: "Slight snow showers", icon: "🌨" },
    "86": { label: "Heavy snow showers", icon: "❄️" },
    "95": { label: "Thunderstorm", icon: "⛈" },
    "96": { label: "Thunderstorm with slight hail", icon: "⛈" },
    "97": { label: "Heavy thunderstorm", icon: "🌩" },
    "99": { label: "Thunderstorm with heavy hail", icon: "⛈" }
};


export function getWeatherCondition(code) {
    return weatherConditions[code] ||{ label:"unkown",icon:"?"};
} 

export function formatValue(value,key,units){
    const unit = units[key]?? "";
    if(unit != ""){
        return `${value} ${unit}`;
    }else{
        return value;
    }
}

export function toDays(daily){
    return daily.time.map((date,index) => {
        const max = daily.temperature_2m_max[index];
        const min = daily.temperature_2m_min[index];
        const code = daily.weather_code[index];

        const day = {
            date,
            max,
            min,
            code
        }
        return day;
    })
} 

export function toHours(hourly){
     return hourly.time.map((time,index ) => {
            const temp = hourly.temperature_2m[index];
            const code = hourly.weather_code[index];

            const hour = {
                time,
                temp,
                code
            };
            return hour;
     })
}

export function groupHours(hours){
      return hours.reduce((grouped,hour) => {
        const date = hour.time.split("T")[0];

        if(!grouped[date]){
            grouped[date] = [];
        }

        grouped[date].push(hour);

        return grouped;
      },{});
}