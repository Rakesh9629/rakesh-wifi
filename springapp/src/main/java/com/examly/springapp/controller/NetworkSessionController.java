package com.examly.springapp.controller;

import com.examly.springapp.dto.NetworkSessionRequestDTO;
import com.examly.springapp.model.AccessPoint;
import com.examly.springapp.model.Device;
import com.examly.springapp.model.Network;
import com.examly.springapp.model.NetworkSession;
import com.examly.springapp.repository.NetworkSessionRepository;
import com.examly.springapp.service.AccessPointService;
import com.examly.springapp.service.DeviceService;
import com.examly.springapp.service.NetworkService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/sessions")
public class NetworkSessionController {

    @Autowired
    private NetworkSessionRepository sessionRepository;

     @Autowired
    private DeviceService deviceService;

    @Autowired
    private NetworkService networkService;

    @Autowired
    private AccessPointService accessPointService;

    @GetMapping
    public List<NetworkSession> getAllSessions() {
        return sessionRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<NetworkSession> getSessionById(@PathVariable Long id) {
        return sessionRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // @PostMapping
    // public NetworkSession createSession(@RequestBody NetworkSession session) {
    //     return sessionRepository.save(session);
    // }

    @PostMapping
public ResponseEntity<NetworkSession> createSession(@RequestBody NetworkSessionRequestDTO dto) {

    Device device = deviceService.getDeviceById(dto.getDeviceId())
            .orElseThrow(() -> new RuntimeException("Device not found"));

    Network network = networkService.getNetworkById(dto.getNetworkId())
            .orElseThrow(() -> new RuntimeException("Network not found"));

    AccessPoint accessPoint = accessPointService.getAccessPointById(dto.getAccessPointId())
            .orElseThrow(() -> new RuntimeException("Access Point not found"));

    NetworkSession session = new NetworkSession();
    session.setDevice(device);
    session.setNetwork(network);
    session.setAccessPoint(accessPoint);
    session.setStartTime(dto.getStartTime() != null ? dto.getStartTime() : LocalDateTime.now());
    session.setEndTime(dto.getEndTime());
    session.setIpAddress(dto.getIpAddress());
    if(dto.getDisconnectReason() != null){
        session.setDisconnectReason(NetworkSession.DisconnectReason.valueOf(dto.getDisconnectReason()));
    }

    NetworkSession savedSession = sessionRepository.save(session);
    return ResponseEntity.ok(savedSession);
}

   

    @GetMapping("/device/{deviceId}")
    public List<NetworkSession> getSessionsByDevice(@PathVariable Long deviceId) {
        return sessionRepository.findByDevice_Id(deviceId);
    }

    @GetMapping("/network/{networkId}")
    public List<NetworkSession> getSessionsByNetwork(@PathVariable Long networkId) {
        return sessionRepository.findByNetwork_Id(networkId);
    }

    @GetMapping("/range")
    public List<NetworkSession> getSessionsByTimeRange(@RequestParam LocalDateTime start,
                                                       @RequestParam LocalDateTime end) {
        return sessionRepository.findByStartTimeBetween(start, end);
    }
}
