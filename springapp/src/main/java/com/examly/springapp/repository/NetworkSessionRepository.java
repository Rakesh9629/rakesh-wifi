package com.examly.springapp.repository;


import com.examly.springapp.model.NetworkSession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;


public interface NetworkSessionRepository extends JpaRepository<NetworkSession, Long> {
List<NetworkSession> findByDevice_Id(Long deviceId);
List<NetworkSession> findByNetwork_Id(Long networkId);
List<NetworkSession> findByStartTimeBetween(LocalDateTime start, LocalDateTime end);
}