package com.example.outfitweather.service;

import com.example.outfitweather.model.Product;
import com.example.outfitweather.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

@Service
public class RecommendationService {

    @Autowired
    private WeatherService weatherService;

    @Autowired
    private ProductRepository productRepository;

    public Map<String, Object> getRecommendations(String city) {
        Map<String, Object> weatherData = weatherService.getWeatherData(city);
        Double temp = (Double) weatherData.get("temp");
        String condition = (String) weatherData.get("condition");
        
        String weatherType = "Cloudy"; // Default
        String category = "Casual Wear";
        
        // Advanced industry-level recommendation rules
        if (condition.equalsIgnoreCase("Rain") || condition.equalsIgnoreCase("Drizzle") || condition.equalsIgnoreCase("Thunderstorm")) {
            weatherType = "Rain";
            category = "Rain Wear";
        } else if (temp > 30) {
            weatherType = "Sunny";
            category = "Summer Wear";
        } else if (temp >= 15 && temp <= 30) {
            weatherType = "Cloudy";
            category = "Casual Wear";
        } else if (temp < 15) {
            weatherType = "Cold";
            category = "Winter Wear";
        }
        
        List<Product> allOptions = productRepository.findByWeatherType(weatherType);
        
        // Group items into a full outfit set
        List<Product> tops = allOptions.stream().filter(p -> "TOP".equals(p.getItemType())).toList();
        List<Product> bottoms = allOptions.stream().filter(p -> "BOTTOM".equals(p.getItemType())).toList();
        List<Product> footwear = allOptions.stream().filter(p -> "FOOTWEAR".equals(p.getItemType())).toList();
        
        // Pick random items to form a combination
        Product selectedTop = tops.isEmpty() ? null : tops.get((int) (Math.random() * tops.size()));
        Product selectedBottom = bottoms.isEmpty() ? null : bottoms.get((int) (Math.random() * bottoms.size()));
        Product selectedShoes = footwear.isEmpty() ? null : footwear.get((int) (Math.random() * footwear.size()));
        
        String reason = String.format("Recommended because it's %s and %.1f°C, suitable for %s.", 
                        condition.toLowerCase(), temp, category.toLowerCase());

        return Map.of(
            "weather", weatherData,
            "weatherType", weatherType,
            "category", category,
            "reason", reason,
            "fullSet", Map.of(
                "top", selectedTop != null ? selectedTop : "None",
                "bottom", selectedBottom != null ? selectedBottom : "None",
                "footwear", selectedShoes != null ? selectedShoes : "None"
            ),
            "allOptions", allOptions // Still provide all options for browsing
        );
    }
}
