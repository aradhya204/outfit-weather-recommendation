package com.example.outfitweather.controller;

import com.example.outfitweather.model.Cart;
import com.example.outfitweather.model.User;
import com.example.outfitweather.repository.UserRepository;
import com.example.outfitweather.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<Cart> getCart(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName()).get();
        return ResponseEntity.ok(cartService.getCartByUser(user));
    }

    @PostMapping
    public ResponseEntity<Cart> addToCart(Authentication authentication, @RequestParam Long productId) {
        User user = userRepository.findByUsername(authentication.getName()).get();
        return ResponseEntity.ok(cartService.addItemToCart(user, productId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Cart> removeFromCart(Authentication authentication, @PathVariable Long id) {
        User user = userRepository.findByUsername(authentication.getName()).get();
        return ResponseEntity.ok(cartService.removeItemFromCart(user, id));
    }
}
