import { WEATHER_API_KEY } from "../keys";

export const fetchWeather = async (query: string) => {
  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(query)}&aqi=no`;

    console.log("Đang tìm thời tiết:", query);

    const res = await fetch(url);
    const data = await res.json();

    console.log("HTTP status:", res.status);
    console.log("API response:", data);

    if (!res.ok) {
      throw new Error(data.error?.message || "Lỗi tải dữ liệu");
    }

    return data;
  } catch (error) {
    console.log("FETCH WEATHER ERROR:", error);
    throw error;
  }
};