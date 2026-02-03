package com.examly.springapp.dto;

import lombok.Data;

@Data
public class NetworkRequest {
    private String ssid;
    private String securityType;
    private String password;
    private String channel;
    private String maxDevices;
    private String sessionTimeout;
}
