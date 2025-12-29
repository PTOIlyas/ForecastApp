import { httpService } from "./https.service";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;


export const getWeatherByCity = (city: string, lang:string) => {
  return httpService.get("/weather", {
    params: {
      q: city,
      units: "metric",
      lang: lang,
      appid: API_KEY,
    },
  });
};
