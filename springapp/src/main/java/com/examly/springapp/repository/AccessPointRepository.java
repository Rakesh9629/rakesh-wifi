package com.examly.springapp.repository;


import com.examly.springapp.model.AccessPoint;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;


public interface AccessPointRepository extends JpaRepository<AccessPoint, Long> {
List<AccessPoint> findByNetwork_Id(Long networkId);
List<AccessPoint> findByStatus(AccessPoint.Status status);
AccessPoint findByMacAddress(String macAddress);
}