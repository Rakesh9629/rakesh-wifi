package com.examly.springapp.controller;

import com.examly.springapp.model.PerformanceMetric;
import com.examly.springapp.repository.PerformanceMetricRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/performancemetrics")
public class PerformanceMetricController {

    @Autowired
    private PerformanceMetricRepository metricRepository;

    @GetMapping
    public List<PerformanceMetric> getAllMetrics() {
        return metricRepository.findAll();
    }

    @GetMapping("/network/{networkId}")
    public List<PerformanceMetric> getMetricsByNetwork(@PathVariable Long networkId) {
        return metricRepository.findByNetwork_Id(networkId);
    }

    @GetMapping("/accesspoint/{accessPointId}")
    public List<PerformanceMetric> getMetricsByAccessPoint(@PathVariable Long accessPointId) {
        return metricRepository.findByAccessPoint_Id(accessPointId);
    }

    @GetMapping("/range")
    public List<PerformanceMetric> getMetricsByTimeRange(@RequestParam LocalDateTime start,
                                                         @RequestParam LocalDateTime end) {
        return metricRepository.findByTimestampBetween(start, end);
    }

    @PostMapping
    public PerformanceMetric createMetric(@RequestBody PerformanceMetric metric) {
        return metricRepository.save(metric);
    }
}
