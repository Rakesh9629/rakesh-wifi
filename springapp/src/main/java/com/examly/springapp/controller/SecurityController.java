package com.examly.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/security")
public class SecurityController {

    @GetMapping("/threats")
    public ResponseEntity<List<Map<String, Object>>> getThreats() {
        List<Map<String, Object>> threats = new ArrayList<>();
        return ResponseEntity.ok(threats);
    }

    @GetMapping("/incidents")
    public ResponseEntity<List<Map<String, Object>>> getIncidents() {
        List<Map<String, Object>> incidents = new ArrayList<>();
        return ResponseEntity.ok(incidents);
    }
}
