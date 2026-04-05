package com.example.outfitweather.service;

import com.example.outfitweather.model.Product;
import com.example.outfitweather.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public List<Product> getProductsByWeather(String weather) {
        return productRepository.findByWeatherType(weather);
    }

    public List<Product> recommendProducts(double temp, String condition) {
        String weatherType;
        if (temp > 25) {
            weatherType = "Hot";
        } else if (temp < 15) {
            weatherType = "Cold";
        } else if (condition.equalsIgnoreCase("Rain")) {
            weatherType = "Rain";
        } else {
            weatherType = "Hot";
        }
        return getProductsByWeather(weatherType);
    }
}
