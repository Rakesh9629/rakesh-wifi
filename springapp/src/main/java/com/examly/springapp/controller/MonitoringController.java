package com.examly.springapp.controller;

import com.examly.springapp.repository.NetworkRepository;
import com.examly.springapp.repository.AccessPointRepository;
import com.examly.springapp.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/monitoring")
public class MonitoringController {

    @Autowired
    private NetworkRepository networkRepository;
    
    @Autowired
    private AccessPointRepository accessPointRepository;
    
    @Autowired
    private DeviceRepository deviceRepository;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getMonitoringStats() {
        var networks = networkRepository.findAll();
        var accessPoints = accessPointRepository.findAll();
        var devices = deviceRepository.findAll();
        
        long onlineAPs = accessPoints.stream()
            .filter(ap -> ap.getStatus() != null && ap.getStatus().name().equals("ONLINE"))
            .count();
        
        long activeDevices = devices.stream()
            .filter(d -> d.getStatus() != null && d.getStatus().name().equals("ACTIVE"))
            .count();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalNetworks", networks.size());
        stats.put("activeNetworks", networks.stream().filter(n -> n.isActive()).count());
        stats.put("totalAccessPoints", accessPoints.size());
        stats.put("onlineAccessPoints", onlineAPs);
        stats.put("offlineAccessPoints", accessPoints.size() - onlineAPs);
        stats.put("totalDevices", devices.size());
        stats.put("activeDevices", activeDevices);
        stats.put("connectedDevices", networks.stream().mapToInt(n -> n.getConnectedDevices() != null ? n.getConnectedDevices() : 0).sum());
        
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/networks")
    public ResponseEntity<Map<String, Object>> getNetworkMonitoring() {
        var networks = networkRepository.findAll();
        var accessPoints = accessPointRepository.findAll();
        
        List<Map<String, Object>> networkData = new ArrayList<>();
        
        for (var network : networks) {
            Map<String, Object> data = new HashMap<>();
            data.put("id", network.getId());
            data.put("ssid", network.getSsid());
            data.put("status", network.getStatus());
            data.put("isActive", network.isActive());
            data.put("securityType", network.getSecurityType());
            data.put("connectedDevices", network.getConnectedDevices() != null ? network.getConnectedDevices() : 0);
            data.put("maxDevices", network.getMaxDevices());
            
            long apCount = accessPoints.stream()
                .filter(ap -> ap.getNetwork() != null && ap.getNetwork().getId().equals(network.getId()))
                .count();
            data.put("accessPointCount", apCount);
            
            networkData.add(data);
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("data", networkData);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/accesspoints")
    public ResponseEntity<Map<String, Object>> getAccessPointMonitoring() {
        var accessPoints = accessPointRepository.findAll();
        
        List<Map<String, Object>> apData = new ArrayList<>();
        
        for (var ap : accessPoints) {
            Map<String, Object> data = new HashMap<>();
            data.put("id", ap.getId());
            data.put("deviceName", ap.getDeviceName());
            data.put("status", ap.getStatus());
            data.put("location", ap.getLocation());
            data.put("building", ap.getBuilding());
            data.put("floor", ap.getFloor());
            data.put("room", ap.getRoom());
            data.put("ipAddress", ap.getIpAddress());
            data.put("signalStrength", ap.getSignalStrength());
            data.put("connectedDevices", ap.getConnectedDevices());
            data.put("networkSsid", ap.getNetwork() != null ? ap.getNetwork().getSsid() : "Unassigned");
            data.put("lastSeen", ap.getLastSeen());
            
            apData.add(data);
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("data", apData);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/alerts")
    public ResponseEntity<Map<String, Object>> getNetworkAlerts() {
        var networks = networkRepository.findAll();
        var accessPoints = accessPointRepository.findAll();
        
        List<Map<String, Object>> alerts = new ArrayList<>();
        
        for (var network : networks) {
            int connected = network.getConnectedDevices() != null ? network.getConnectedDevices() : 0;
            int max = network.getMaxDevices() != null ? network.getMaxDevices() : 50;
            
            if (connected > max * 0.9) {
                Map<String, Object> alert = new HashMap<>();
                alert.put("type", "warning");
                alert.put("severity", "high");
                alert.put("message", "Network '" + network.getSsid() + "' is near capacity (" + connected + "/" + max + " devices)");
                alert.put("networkId", network.getId());
                alert.put("timestamp", java.time.LocalDateTime.now());
                alerts.add(alert);
            }
        }
        
        for (var ap : accessPoints) {
            if (ap.getStatus() != null && ap.getStatus().name().equals("OFFLINE")) {
                Map<String, Object> alert = new HashMap<>();
                alert.put("type", "error");
                alert.put("severity", "critical");
                alert.put("message", "Access Point '" + ap.getDeviceName() + "' is offline");
                alert.put("accessPointId", ap.getId());
                alert.put("location", ap.getBuilding() + " - " + ap.getFloor());
                alert.put("timestamp", java.time.LocalDateTime.now());
                alerts.add(alert);
            }
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("data", alerts);
        response.put("count", alerts.size());
        return ResponseEntity.ok(response);
    }
}
