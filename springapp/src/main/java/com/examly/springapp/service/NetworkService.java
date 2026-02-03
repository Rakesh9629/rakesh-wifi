package com.examly.springapp.service;

import com.examly.springapp.model.Network;
import com.examly.springapp.repository.NetworkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class NetworkService {

    @Autowired
    private NetworkRepository networkRepository;

    public List<Network> getAllNetworks() {
        return networkRepository.findAll();
    }

    public Optional<Network> getNetworkById(Long id) {
        return networkRepository.findById(id);
    }

    public Network saveNetwork(Network network) {
        return networkRepository.save(network);
    }

    public void deleteNetwork(Long id) {
        networkRepository.deleteById(id);
    }

    public List<Network> getActiveNetworks() {
        return networkRepository.findByIsActiveTrue();
    }

    public List<Network> getBySecurityType(Network.SecurityType type) {
        return networkRepository.findBySecurityType(type);
    }


}
