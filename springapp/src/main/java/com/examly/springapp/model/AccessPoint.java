package com.examly.springapp.model;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "access_points")
public class AccessPoint {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


@Column(nullable = false, length = 100)
private String deviceName;


@Column(nullable = false, unique = true, length = 17)
private String macAddress;


private String ipAddress;
private String location;
private String building;
private String floor;
private String room;


@ManyToOne(fetch = FetchType.EAGER)
@JoinColumn(name = "network_id")
private Network network;


private String manufacturer;
private String model;
private String firmwareVersion;


@Enumerated(EnumType.STRING)
private Status status;


private Integer signalStrength;
private Integer connectedDevices = 0;


private LocalDateTime lastSeen;
private LocalDateTime installationDate;
private LocalDateTime warrantyExpiry;


public enum Status { ONLINE, OFFLINE, MAINTENANCE, ERROR }


// Getters and setters
}