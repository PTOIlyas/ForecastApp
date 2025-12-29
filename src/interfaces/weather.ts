interface weatherItem {
  description:string
}

export interface WeatherData {
  name: string;
  temp: number;
  description: string;
  icon: string;
  weather: weatherItem[];
  sys: {
    country: string
  };
  main: {
    temp: number;
  };
}
