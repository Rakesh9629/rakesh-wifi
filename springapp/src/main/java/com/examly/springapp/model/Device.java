package com.examly.springapp.model;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "devices")
public class Device {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


@Column(nullable = false, length = 100)
private String deviceName;


@Column(nullable = false, unique = true, length = 17)
private String macAddress;


@ManyToOne
@JoinColumn(name = "user_id")
private User user;


@Enumerated(EnumType.STRING)
private DeviceType deviceType;


private String operatingSystem;
private String manufacturer;
private String model;


private LocalDateTime registrationDate = LocalDateTime.now();
private LocalDateTime lastConnected;
private String lastIpAddress;


@Enumerated(EnumType.STRING)
private DeviceStatus status;


private boolean isManaged = false;
private boolean securityCompliance = false;


public enum DeviceType { LAPTOP, SMARTPHONE, TABLET, IOT, PRINTER, OTHER }
public enum DeviceStatus { ACTIVE, INACTIVE, BLOCKED, PENDING }


// Getters and setters
}