package com.examly.springapp.repository;


import com.examly.springapp.model.Device;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;


public interface DeviceRepository extends JpaRepository<Device, Long> {
List<Device> findByUser_Id(Long userId);
Device findByMacAddress(String macAddress);
List<Device> findByStatus(Device.DeviceStatus status);
}