package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class CorsController {

    @RequestMapping(method = RequestMethod.OPTIONS, value = "/api/**")
    public void handleOptions() {
        // Handle preflight requests
    }
}