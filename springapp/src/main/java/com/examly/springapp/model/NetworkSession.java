package com.examly.springapp.model;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "network_sessions")
public class NetworkSession {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


@ManyToOne
@JoinColumn(name = "device_id")
private Device device;


@ManyToOne
@JoinColumn(name = "network_id")
private Network network;


@ManyToOne
@JoinColumn(name = "access_point_id")
private AccessPoint accessPoint;


private LocalDateTime startTime = LocalDateTime.now();
private LocalDateTime endTime;
private Integer sessionDuration;


private Long dataUploaded = 0L;
private Long dataDownloaded = 0L;


private String ipAddress;


@Enumerated(EnumType.STRING)
private DisconnectReason disconnectReason;


public enum DisconnectReason { USER_LOGOUT, TIMEOUT, NETWORK_ERROR, ADMIN_DISCONNECT }


// Getters and setters
}