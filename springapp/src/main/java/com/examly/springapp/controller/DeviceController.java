package com.examly.springapp.controller;

import com.examly.springapp.model.Device;
import com.examly.springapp.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/devices")
public class DeviceController {

    @Autowired
    private DeviceRepository deviceRepository;

    @GetMapping
    public List<Device> getAllDevices() {
        return deviceRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Device> getDevice(@PathVariable Long id) {
        return deviceRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/register")
    public Device registerDevice(@RequestBody Device device) {
        if (device.getStatus() == null) {
            device.setStatus(Device.DeviceStatus.PENDING);
        }
        device.setRegistrationDate(java.time.LocalDateTime.now());
        return deviceRepository.save(device);
    }
    
    @PostMapping("/{id}/approve")
    public ResponseEntity<Device> approveDevice(@PathVariable Long id) {
        return deviceRepository.findById(id)
                .map(device -> {
                    device.setStatus(Device.DeviceStatus.ACTIVE);
                    return ResponseEntity.ok(deviceRepository.save(device));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Device> updateDevice(@PathVariable Long id, @RequestBody Device updated) {
        return deviceRepository.findById(id)
                .map(existing -> {
                    existing.setDeviceName(updated.getDeviceName());
                    existing.setStatus(updated.getStatus());
                    return ResponseEntity.ok(deviceRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDevice(@PathVariable Long id) {
        if (!deviceRepository.existsById(id)) return ResponseEntity.notFound().build();
        deviceRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/user/{userId}")
    public List<Device> getDevicesByUser(@PathVariable Long userId) {
        return deviceRepository.findByUser_Id(userId);
    }

    @GetMapping("/mac/{mac}")
    public Device getDeviceByMac(@PathVariable String mac) {
        return deviceRepository.findByMacAddress(mac);
    }

    @GetMapping("/status/{status}")
    public List<Device> getByStatus(@PathVariable Device.DeviceStatus status) {
        return deviceRepository.findByStatus(status);
    }
}
