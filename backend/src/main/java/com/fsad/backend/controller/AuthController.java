package com.fsad.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fsad.backend.entity.User;
import com.fsad.backend.repository.UserRepository;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api")
public class AuthController {

    @Autowired
    private UserRepository repo;

    // Register
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return repo.save(user);
    }

    // Login
    @PostMapping("/login")
    public User login(@RequestBody User user) {
        User existing = repo.findByUsername(user.getUsername());
        if (existing != null && existing.getPassword().equals(user.getPassword())) {
            return existing;
        }
        return null;
    }

    // Get Profile
    @GetMapping("/user/{id}")
    public User getUser(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }
}