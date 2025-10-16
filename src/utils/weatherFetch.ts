export async function fetchWeather(query: string, apiKey: string) {
    if (!query) return null;
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(query)}&aqi=no`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.current) {
        return {
            temperature: Math.round(data.current.temp_c),
            condition: data.current.condition.text,
            iconUrl: data.current.condition.icon
        };
    }
    return { temperature: undefined, condition: "Unknown" };
}