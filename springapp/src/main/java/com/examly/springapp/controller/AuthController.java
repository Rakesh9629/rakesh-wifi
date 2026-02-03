package com.examly.springapp.controller;

import com.examly.springapp.configuration.JWTUtil;
import com.examly.springapp.dto.LoginRequest;
import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"}, allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.OPTIONS})
public class AuthController {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JWTUtil jwtUtil;

    @PostMapping("/register")
    @CrossOrigin(origins = "http://localhost:5173")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            if (request.getPassword() == null || request.getPassword().isEmpty()) {
                return ResponseEntity.badRequest().body("{\"message\":\"Password cannot be empty\"}");
            }
        
            if (userRepository.findByEmail(request.getEmail()).isPresent()) {
                return ResponseEntity.badRequest().body("{\"message\":\"Email already exists\"}");
            }
        
            User user = new User();
        
            user.setFirstName(request.getFirstName());
            user.setLastName(request.getLastName());
        
            user.setUsername(request.getEmail());
            user.setEmail(request.getEmail());
            user.setDepartment(request.getDepartment());
            user.setPhoneNumber(request.getContactNumber());
        
            try {
                user.setRole(User.Role.valueOf(request.getRole()));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().body("{\"message\":\"Invalid role: " + request.getRole() + "\"}");
            }
        
            user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
            userRepository.save(user);
        
            String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name());
            return ResponseEntity.ok("{\"accessToken\":\"" + token + "\",\"user\":{\"id\":" + user.getId() + ",\"firstName\":\"" + user.getFirstName() + "\",\"lastName\":\"" + user.getLastName() + "\",\"email\":\"" + user.getEmail() + "\",\"role\":\"" + user.getRole() + "\"}}");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("{\"message\":\"Registration failed: " + e.getMessage() + "\"}");
        }
    }
    
    // @PostMapping("/login")
    // public ResponseEntity<String> login(@RequestBody User user) {
    //     Optional<User> dbUserOpt = userRepository.findByUsername(user.getUsername());
    //     if (dbUserOpt.isPresent() && passwordEncoder.matches(user.getPasswordHash(), dbUserOpt.get().getPasswordHash())) {
    //         User dbUser = dbUserOpt.get();
    //         String token = jwtUtil.generateToken(dbUser.getUsername(), dbUser.getRole().name());
    //         return ResponseEntity.ok(token);
    //     }
    //     return ResponseEntity.status(401).body("Invalid credentials");
    // }
//     @PostMapping("/login")
// public ResponseEntity<String> login(@RequestBody LoginRequest request) {
//     Optional<User> dbUserOpt = userRepository.findByEmail(request.getEmail());
//     if (dbUserOpt.isPresent()) {
//         User dbUser = dbUserOpt.get();
//         // Compare raw password with encoded password
//         if (passwordEncoder.matches(request.getPassword(), dbUser.getPasswordHash())) {
//             String token = jwtUtil.generateToken(dbUser.getUsername(), dbUser.getRole().name());
//             return ResponseEntity.ok(token);
//         }
//     }
//     return ResponseEntity.status(401).body("Invalid credentials");
// }

// @PostMapping("/login")
// public ResponseEntity<String> login(@RequestBody LoginRequest request) {
//     Optional<User> dbUserOpt = userRepository.findByEmail(request.getEmail());

//     // Try username if email lookup fails
//     if (dbUserOpt.isEmpty()) {
//         dbUserOpt = userRepository.findByUsername(request.getEmail());
//     }

//     if (dbUserOpt.isPresent()) {
//         User dbUser = dbUserOpt.get();
//         if (passwordEncoder.matches(request.getPassword(), dbUser.getPasswordHash())) {
//             String token = jwtUtil.generateToken(dbUser.getUsername(), dbUser.getRole().name());
//             return ResponseEntity.ok(token);
//         }
//     }
//     return ResponseEntity.status(401).body("Invalid credentials");
// }
@PostMapping("/login")
@CrossOrigin(origins = "http://localhost:5173")
public ResponseEntity<String> login(@RequestBody LoginRequest request) {
    String loginInput = request.getEmail();
    Optional<User> dbUserOpt = userRepository.findByEmail(loginInput);

    if (dbUserOpt.isEmpty()) {
        dbUserOpt = userRepository.findByUsername(loginInput);
    }

    if (dbUserOpt.isEmpty()) {
        dbUserOpt = userRepository.findByEmployeeId(loginInput);
    }

    if (dbUserOpt.isPresent()) {
        User dbUser = dbUserOpt.get();
        if (passwordEncoder.matches(request.getPassword(), dbUser.getPasswordHash())) {
            String token = jwtUtil.generateToken(dbUser.getUsername(), dbUser.getRole().name());
            return ResponseEntity.ok("{\"accessToken\":\"" + token + "\",\"user\":{\"id\":" + dbUser.getId() + ",\"firstName\":\"" + dbUser.getFirstName() + "\",\"lastName\":\"" + dbUser.getLastName() + "\",\"email\":\"" + dbUser.getEmail() + "\",\"role\":\"" + dbUser.getRole() + "\"}}");
        }
    }

    return ResponseEntity.status(401).body("{\"message\":\"Invalid credentials\"}");
}


}
