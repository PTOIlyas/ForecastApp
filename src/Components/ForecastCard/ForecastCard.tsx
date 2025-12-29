import type { ThemeInterface } from "@/store/slices/ThemeSlice";
import type { WeatherData } from "@/interfaces/weather";
import s from "./ForecastCard.module.css";
import { Container, Image, Text } from "@/Styled-components";

interface ForecastCardProps {
    mode: ThemeInterface['mode'];
    weather: WeatherData;
}

export const ForecastCard = ({ mode, weather }: ForecastCardProps) => {
    console.log(mode, weather);

    return (
        <Container className={s.container}>
            <div className={s.topSection}>
                <Text className={s.secondaryText}>{weather.name}</Text>
                <span>{weather.sys.country}</span>
            </div>

            <Text className={s.mainContent}>
                {Math.round(weather.main.temp)}°C
            </Text>

            <Image
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                className={s.img}
            />

            <Text className={s.description}>
                <Text className={s.description}>
                    {weather.weather.map(item => item.description).join(', ')}
                </Text>
            </Text>
        </Container>
    );
};
