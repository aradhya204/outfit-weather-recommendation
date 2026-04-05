package com.example.outfitweather.controller;

import com.example.outfitweather.model.Order;
import com.example.outfitweather.model.User;
import com.example.outfitweather.repository.UserRepository;
import com.example.outfitweather.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<Order> placeOrder(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName()).get();
        return ResponseEntity.ok(orderService.placeOrder(user));
    }
}
