package com.example.outfitweather.service;

import com.example.outfitweather.model.Product;
import com.example.outfitweather.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.io.BufferedReader;

@Component
public class DataLoader implements CommandLineRunner {
    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        // Clear existing product data
        productRepository.deleteAll();
        System.out.println("Cleared existing products from database.");

        java.io.File datasetFile = new java.io.File("../datasets/clothing_dataset.csv");
        if (!datasetFile.exists()) {
            System.err.println("Dataset file not found at: " + datasetFile.getAbsolutePath());
            return;
        }

        try (BufferedReader reader = new BufferedReader(new java.io.FileReader(datasetFile))) {
            String line;
            reader.readLine(); // Skip header
            
            int count = 0;
            while ((line = reader.readLine()) != null) {
                String[] data = line.split(",");
                if (data.length >= 5) {
                    Product product = new Product();
                    product.setName(data[0]);
                    product.setCategory(data[1]);
                    product.setWeatherType(data[2]);
                    product.setItemType(data[3]);
                    product.setImageUrl(data[4]);
                    product.setPrice(499.0); // Fixed price for all items

                    productRepository.save(product);
                    count++;
                }
            }
            System.out.println("Database successfully seeded with " + count + " products from clothing_dataset.csv.");
        } catch (Exception e) {
            System.err.println("Error seeding database: " + e.getMessage());
        }
    }
}
