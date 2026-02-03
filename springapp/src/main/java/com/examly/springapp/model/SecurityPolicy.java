package com.examly.springapp.model;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "security_policies")
public class SecurityPolicy {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


@Column(nullable = false, length = 100)
private String policyName;


@Column(columnDefinition = "TEXT")
private String description;


@Enumerated(EnumType.STRING)
private PolicyType policyType;


@Column(columnDefinition = "TEXT")
private String rulesJson;


private String applicableRoles;
private String applicableNetworksJson;


private LocalDateTime createdDate = LocalDateTime.now();


@ManyToOne
@JoinColumn(name = "created_by")
private User createdBy;


private LocalDateTime lastModified = LocalDateTime.now();
private boolean isActive = true;


public enum PolicyType { ACCESS_CONTROL, DEVICE_COMPLIANCE, USAGE_POLICY, SECURITY_RULE }


// Getters and setters
}