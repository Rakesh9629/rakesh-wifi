package com.examly.springapp.service;

import com.examly.springapp.model.PerformanceMetric;
import com.examly.springapp.repository.PerformanceMetricRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PerformanceMetricService {

    @Autowired
    private PerformanceMetricRepository metricRepository;

    public List<PerformanceMetric> getAllMetrics() {
        return metricRepository.findAll();
    }

    public PerformanceMetric saveMetric(PerformanceMetric metric) {
        return metricRepository.save(metric);
    }

    public void deleteMetric(Long id) {
        metricRepository.deleteById(id);
    }

    public List<PerformanceMetric> getByNetwork(Long networkId) {
        return metricRepository.findByNetwork_Id(networkId);
    }

    public List<PerformanceMetric> getByAccessPoint(Long accessPointId) {
        return metricRepository.findByAccessPoint_Id(accessPointId);
    }

    public List<PerformanceMetric> getByTimeRange(LocalDateTime start, LocalDateTime end) {
        return metricRepository.findByTimestampBetween(start, end);
    }
}
