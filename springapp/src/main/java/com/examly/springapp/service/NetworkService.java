package com.examly.springapp.service;

import com.examly.springapp.exception.NetworkNotFoundException;
import com.examly.springapp.model.Network;
import com.examly.springapp.repository.NetworkRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NetworkService {

    private final NetworkRepository networkRepository;

    public NetworkService(NetworkRepository networkRepository) {
        this.networkRepository = networkRepository;
    }

    public Network saveNetwork(Network network) {
        return networkRepository.save(network);
    }

    public List<Network> getAllNetworks() {
        return networkRepository.findAll();
    }

    public List<Network> getNetworksByType(String type) {
        return networkRepository.findByType(type);
    }

    public List<Network> getNetworksSortedBySignal() {
        return networkRepository.findAllByOrderBySignalStrengthDesc();
    }

    public void deleteNetwork(Long id) {
        if (!networkRepository.existsById(id)) {
            throw new NetworkNotFoundException("Network with id " + id + " not found");
        }
        networkRepository.deleteById(id);
    }
}

