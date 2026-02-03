package com.examly.springapp.controller;

import com.examly.springapp.model.AccessPoint;
import com.examly.springapp.model.Network;
import com.examly.springapp.dto.AccessPointRequest;
import com.examly.springapp.repository.AccessPointRepository;
import com.examly.springapp.repository.NetworkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/accesspoints")
public class AccessPointController {

    @Autowired
    private AccessPointRepository accessPointRepository;
    
    @Autowired
    private NetworkRepository networkRepository;

    @GetMapping
    public List<AccessPoint> getAllAccessPoints() {
        return accessPointRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<AccessPoint> getAccessPoint(@PathVariable Long id) {
        return accessPointRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createAccessPoint(@RequestBody AccessPointRequest request) {
        AccessPoint ap = new AccessPoint();
        ap.setDeviceName(request.getDeviceName());
        ap.setMacAddress(request.getMacAddress());
        ap.setIpAddress(request.getIpAddress());
        ap.setLocation(request.getLocation());
        ap.setBuilding(request.getBuilding());
        ap.setFloor(request.getFloor());
        ap.setRoom(request.getRoom());
        ap.setManufacturer(request.getManufacturer());
        ap.setModel(request.getModel());
        ap.setStatus(AccessPoint.Status.ONLINE);
        ap.setConnectedDevices(0);
        ap.setSignalStrength(85);
        ap.setInstallationDate(java.time.LocalDateTime.now());
        
        if (request.getNetworkId() != null) {
            Network network = networkRepository.findById(request.getNetworkId()).orElse(null);
            ap.setNetwork(network);
        }
        
        return ResponseEntity.ok(accessPointRepository.save(ap));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AccessPoint> updateAccessPoint(@PathVariable Long id, @RequestBody AccessPointRequest request) {
        return accessPointRepository.findById(id)
                .map(existing -> {
                    existing.setDeviceName(request.getDeviceName());
                    existing.setMacAddress(request.getMacAddress());
                    existing.setIpAddress(request.getIpAddress());
                    existing.setLocation(request.getLocation());
                    existing.setBuilding(request.getBuilding());
                    existing.setFloor(request.getFloor());
                    existing.setRoom(request.getRoom());
                    existing.setManufacturer(request.getManufacturer());
                    existing.setModel(request.getModel());
                    
                    if (request.getNetworkId() != null && request.getNetworkId() > 0) {
                        Network network = networkRepository.findById(request.getNetworkId()).orElse(null);
                        existing.setNetwork(network);
                    } else {
                        existing.setNetwork(null);
                    }
                    
                    return ResponseEntity.ok(accessPointRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAccessPoint(@PathVariable Long id) {
        if (!accessPointRepository.existsById(id)) return ResponseEntity.notFound().build();
        accessPointRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/network/{networkId}")
    public List<AccessPoint> getByNetwork(@PathVariable Long networkId) {
        return accessPointRepository.findByNetwork_Id(networkId);
    }

    // @GetMapping("/status/{status}")
    // public List<AccessPoint> getByStatus(@PathVariable AccessPoint.Status status) {
    //     return accessPointRepository.findByStatus(status);
    // }


    @GetMapping("/mac/{mac}")
    public AccessPoint getByMacAddress(@PathVariable String mac) {
        return accessPointRepository.findByMacAddress(mac);
    }
}
