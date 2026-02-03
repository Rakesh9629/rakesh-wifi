package com.examly.springapp.model;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "users")
public class User {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


@Column(nullable = false, unique = true, length = 50)
private String username;


@Column(nullable = false, unique = true, length = 100)
private String email;


@JsonIgnore
@Column(name = "password_hash", nullable = false)
private String passwordHash;

@Enumerated(EnumType.STRING)
@Column(length = 30)
private Role role;


@Column(name = "employee_id", unique = true, length = 20)
private String employeeId;


@Column(nullable = false, length = 50)
private String firstName;


@Column(nullable = false, length = 50)
private String lastName;


private String department;
private String phoneNumber;


private LocalDateTime createdDate = LocalDateTime.now();
private LocalDateTime lastLogin;


@Column(name = "is_active")
private boolean active = true;


public enum Role {
END_USER, IT_SUPPORT, NETWORK_TECH, SECURITY_OFFICER, NETWORK_MANAGER, ADMIN
}
}