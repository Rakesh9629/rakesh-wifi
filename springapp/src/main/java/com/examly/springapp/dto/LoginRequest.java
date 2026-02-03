package com.examly.springapp.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String email;    // frontend sends email
    private String password; // frontend sends raw password
}
