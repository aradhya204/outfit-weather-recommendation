package com.example.outfitweather;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class OutfitWeatherApplication {

	public static void main(String[] args) {
		// Robust .env loading
		java.io.File envFile = new java.io.File(".env");
		if (envFile.exists()) {
			try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.FileReader(envFile))) {
				String line;
				while ((line = reader.readLine()) != null) {
					line = line.trim();
					if (line.isEmpty() || line.startsWith("#")) continue;
					
					int sep = line.indexOf('=');
					if (sep > 0) {
						String key = line.substring(0, sep).trim();
						String value = line.substring(sep + 1).trim();
						
						// Remove potential BOM from key
						if (key.startsWith("\uFEFF")) {
							key = key.substring(1);
						}
						
						System.setProperty(key, value);
					}
				}
			} catch (java.io.IOException e) {
				System.err.println("Failed to read .env: " + e.getMessage());
			}
		}

		SpringApplication.run(OutfitWeatherApplication.class, args);
	}

    @org.springframework.context.annotation.Bean
    public org.springframework.web.client.RestTemplate restTemplate() {
        return new org.springframework.web.client.RestTemplate();
    }
}
