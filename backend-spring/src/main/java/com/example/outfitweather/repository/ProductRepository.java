package com.example.outfitweather.repository;

import com.example.outfitweather.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByWeatherType(String weatherType);
}
