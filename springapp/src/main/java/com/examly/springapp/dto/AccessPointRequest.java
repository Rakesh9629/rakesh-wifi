package com.examly.springapp.dto;

import lombok.Data;

@Data
public class AccessPointRequest {
    private String deviceName;
    private String macAddress;
    private String ipAddress;
    private String location;
    private String building;
    private String floor;
    private String room;
    private String manufacturer;
    private String model;
    private Long networkId;
}
