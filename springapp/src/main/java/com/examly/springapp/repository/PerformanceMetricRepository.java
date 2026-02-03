package com.examly.springapp.repository;


import com.examly.springapp.model.PerformanceMetric;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;


public interface PerformanceMetricRepository extends JpaRepository<PerformanceMetric, Long> {
List<PerformanceMetric> findByNetwork_Id(Long networkId);
List<PerformanceMetric> findByAccessPoint_Id(Long accessPointId);
List<PerformanceMetric> findByTimestampBetween(LocalDateTime start, LocalDateTime end);
}