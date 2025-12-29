import { useEffect, useState } from "react";
import { getWeatherByCity } from "./services/weather.service";
import { ForecastCard } from "./Components/ForecastCard/ForecastCard";
import { useAppSelector } from "./store/hooks";
import { getErrorMessage } from "./utils/getError.utils";
import type { WeatherData } from "./interfaces/weather";
import { Submit } from "./Styled-components";
import { ThemeButton } from "./Components/ThemeButton/ThemeButton";

function App() {
  const [city, setCity] = useState<string>('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const mode = useAppSelector((state) => state.theme.mode);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
  };

  const handleSearch = async () => {
    if (!city.trim()) {
      alert('Введите город');
      return;
    }

    try {
      setLoading(true);
      const res = await getWeatherByCity(city, 'ru');
      setWeather(res.data);
      localStorage.setItem('weather', JSON.stringify(res.data));
    } catch (error) {
      getErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    const saved = localStorage.getItem('weather');
    if (saved) {
      setWeather(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="wrapper">
      <div className="container">
        <div className="searchSection">
          <input
            type="text"
            value={city}
            onChange={handleChange}
          />
          <Submit type="button" onClick={handleSearch}>
            Search
          </Submit>
          <ThemeButton/>
        </div>
        {weather && (
          <ForecastCard
            mode={mode}
            weather={weather}
          />
        )}
      </div>
    </div>
  );
}

export default App;
