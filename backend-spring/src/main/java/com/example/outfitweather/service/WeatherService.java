package com.example.outfitweather.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

@Service
public class WeatherService {

    @Autowired
    private RestTemplate restTemplate;

    @Value("${OPENWEATHER_API_KEY}")
    private String apiKey;

    private final String BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

    public Map<String, Object> getWeatherData(String city) {
        // Normalize city name
        String normalizedCity = normalizeCity(city.trim());
        String url = String.format("%s?q=%s&appid=%s&units=metric", BASE_URL, normalizedCity, apiKey);
        
        System.out.println("Weather API Request URL: " + url);
        
        try {
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            
            // Extract temperature and main condition
            Map<String, Object> main = (Map<String, Object>) response.get("main");
            Double temp = (Double) main.get("temp");
            
            java.util.List<Map<String, Object>> weather = (java.util.List<Map<String, Object>>) response.get("weather");
            String condition = (String) weather.get(0).get("main");
            
            return Map.of(
                "temp", temp,
                "condition", condition,
                "city", response.get("name")
            );
        } catch (org.springframework.web.client.HttpClientErrorException e) {
            String message = "City not found: " + city;
            if (e.getStatusCode().value() == 401) message = "Invalid API Key";
            System.err.println("Weather API Error: " + message);
            throw new RuntimeException(message);
        } catch (Exception e) {
            System.err.println("Weather API Error: " + e.getMessage());
            throw new RuntimeException("Could not fetch real-time weather data.");
        }
    }

    private String normalizeCity(String city) {
        if (city.equalsIgnoreCase("Bengaluru")) return "Bangalore";
        if (city.equalsIgnoreCase("Gurugram")) return "Gurgaon";
        return city;
    }
}
