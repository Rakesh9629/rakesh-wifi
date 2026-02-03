package com.examly.springapp.service;

import com.examly.springapp.model.Device;
import com.examly.springapp.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    public List<Device> getAllDevices() {
        return deviceRepository.findAll();
    }

    public Optional<Device> getDeviceById(Long id) {
        return deviceRepository.findById(id);
    }

    public Device saveDevice(Device device) {
        return deviceRepository.save(device);
    }

    public void deleteDevice(Long id) {
        deviceRepository.deleteById(id);
    }

    public List<Device> getDevicesByUser(Long userId) {
        return deviceRepository.findByUser_Id(userId);
    }

    public Device getByMacAddress(String macAddress) {
        return deviceRepository.findByMacAddress(macAddress);
    }

    public List<Device> getByStatus(Device.DeviceStatus status) {
        return deviceRepository.findByStatus(status);
    }
}
