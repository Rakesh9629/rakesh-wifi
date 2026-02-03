package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class TestController {

    @GetMapping("/test")
    public String test() {
        return "Server is running!";
    }
    
    @PostMapping("/test")
    public String testPost() {
        return "POST works!";
    }
}