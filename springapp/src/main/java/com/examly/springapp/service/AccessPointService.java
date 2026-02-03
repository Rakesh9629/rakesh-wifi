package com.examly.springapp.service;

import com.examly.springapp.model.AccessPoint;
import com.examly.springapp.repository.AccessPointRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AccessPointService {

    @Autowired
    private AccessPointRepository accessPointRepository;

    public List<AccessPoint> getAllAccessPoints() {
        return accessPointRepository.findAll();
    }

    public Optional<AccessPoint> getAccessPointById(Long id) {
        return accessPointRepository.findById(id);
    }

    public AccessPoint saveAccessPoint(AccessPoint accessPoint) {
        return accessPointRepository.save(accessPoint);
    }

    public void deleteAccessPoint(Long id) {
        accessPointRepository.deleteById(id);
    }

    public List<AccessPoint> getByNetwork(Long networkId) {
        return accessPointRepository.findByNetwork_Id(networkId);
    }

    public List<AccessPoint> getByStatus(AccessPoint.Status status) {
        return accessPointRepository.findByStatus(status);
    }

    public AccessPoint getByMacAddress(String macAddress) {
        return accessPointRepository.findByMacAddress(macAddress);
    }
}
