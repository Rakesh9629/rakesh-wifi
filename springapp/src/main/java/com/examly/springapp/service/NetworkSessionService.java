package com.examly.springapp.service;

import com.examly.springapp.model.NetworkSession;
import com.examly.springapp.repository.NetworkSessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class NetworkSessionService {

    @Autowired
    private NetworkSessionRepository sessionRepository;

    public List<NetworkSession> getAllSessions() {
        return sessionRepository.findAll();
    }

    public Optional<NetworkSession> getSessionById(Long id) {
        return sessionRepository.findById(id);
    }

    public NetworkSession saveSession(NetworkSession session) {
        return sessionRepository.save(session);
    }

    public void deleteSession(Long id) {
        sessionRepository.deleteById(id);
    }

    public List<NetworkSession> getByDevice(Long deviceId) {
        return sessionRepository.findByDevice_Id(deviceId);
    }

    public List<NetworkSession> getByNetwork(Long networkId) {
        return sessionRepository.findByNetwork_Id(networkId);
    }

    public List<NetworkSession> getByTimeRange(LocalDateTime start, LocalDateTime end) {
        return sessionRepository.findByStartTimeBetween(start, end);
    }
}
