package com.examly.springapp.model;


import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "performance_metrics")
public class PerformanceMetric {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


@ManyToOne
@JoinColumn(name = "network_id")
private Network network;


@ManyToOne
@JoinColumn(name = "access_point_id")
private AccessPoint accessPoint;


private LocalDateTime timestamp = LocalDateTime.now();


private BigDecimal throughputMbps;
private BigDecimal latencyMs;
private BigDecimal packetLossPercentage;
private Integer signalStrengthDbm;
private BigDecimal channelUtilization;
private Integer connectedDevices;


@Enumerated(EnumType.STRING)
private InterferenceLevel interferenceLevel;


private BigDecimal errorRate;


public enum InterferenceLevel { LOW, MEDIUM, HIGH }


// Getters and setters
}