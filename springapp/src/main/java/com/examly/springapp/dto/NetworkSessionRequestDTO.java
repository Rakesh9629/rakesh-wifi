package com.examly.springapp.dto;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class NetworkSessionRequestDTO {
    private Long deviceId;
    private Long networkId;
    private Long accessPointId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Integer sessionDuration;
    private Long dataUploaded;
    private Long dataDownloaded;
    private String ipAddress;
    private String disconnectReason;

    // Getters and setters
}
