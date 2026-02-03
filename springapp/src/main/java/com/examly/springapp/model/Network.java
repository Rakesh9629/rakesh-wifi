package com.examly.springapp.model;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "networks")
public class Network {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;

private String ssid;

@Enumerated(EnumType.STRING)
private SecurityType securityType;

private String password;

@Column(name = "channel_number")
private Integer channel;

@Column(name = "max_devices")
private Integer maxDevices = 50;

@Column(name = "session_timeout")
private Integer sessionTimeout = 3600;

@Column(name = "connected_devices")
private Integer connectedDevices = 0;

@Column(name = "created_at")
private LocalDateTime createdAt = LocalDateTime.now();

@Column(name = "is_active")
private boolean isActive = true;

@Column(name = "is_hidden")
private boolean isHidden = false;

private String status = "Active";

@Column(name = "network_name")
private String networkName;

@Column(name = "vlan_id")
private Integer vlanId;

public enum SecurityType { OPEN, WEP, WPA, WPA2, WPA3, ENTERPRISE }

}