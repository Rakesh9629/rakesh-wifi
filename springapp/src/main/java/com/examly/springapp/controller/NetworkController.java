package com.examly.springapp.controller;

import com.examly.springapp.model.Network;
import com.examly.springapp.dto.NetworkRequest;
import com.examly.springapp.repository.NetworkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/networks")
public class NetworkController {

    @Autowired
    private NetworkRepository networkRepository;

    @GetMapping
    public ResponseEntity<?> getAllNetworks() {
        List<Network> networks = networkRepository.findAll();
        return ResponseEntity.ok(new java.util.HashMap<String, Object>() {{
            put("data", networks);
        }});
    }

<<<<<<< HEAD
    @GetMapping("/{id}")
    public ResponseEntity<Network> getNetworkById(@PathVariable Long id) {
        return networkRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
=======
    
    @PostMapping("/addNetwork")
    public ResponseEntity<Network> addNetwork(@RequestBody Network network) {
        Network savedNetwork = networkService.saveNetwork(network);
        return ResponseEntity.ok(savedNetwork);
>>>>>>> 11c67140ea7d73452a73773b9f18b997b3b2761f
    }

    @PostMapping
    public ResponseEntity<?> createNetwork(@RequestBody NetworkRequest request) {
        try {
            Network network = new Network();
            network.setSsid(request.getSsid());
            network.setPassword(request.getPassword());
            network.setChannel(Integer.parseInt(request.getChannel()));
            network.setMaxDevices(request.getMaxDevices() != null ? Integer.parseInt(request.getMaxDevices()) : 50);
            network.setSessionTimeout(request.getSessionTimeout() != null ? Integer.parseInt(request.getSessionTimeout()) : 3600);
            network.setSecurityType(Network.SecurityType.valueOf(request.getSecurityType()));
            network.setCreatedAt(LocalDateTime.now());
            network.setStatus("Active");
            network.setConnectedDevices(0);
            network.setActive(true);
            network.setHidden(false);
            network.setNetworkName(request.getSsid());
            network.setVlanId(null);
            
            Network saved = networkRepository.save(network);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

<<<<<<< HEAD
    @PutMapping("/{id}")
    public ResponseEntity<Network> updateNetwork(@PathVariable Long id, @RequestBody Network updated) {
        return networkRepository.findById(id)
                .map(existing -> {
                    existing.setSsid(updated.getSsid());
                    existing.setSecurityType(updated.getSecurityType());
                    existing.setPassword(updated.getPassword());
                    existing.setActive(updated.isActive());
                    return ResponseEntity.ok(networkRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
=======
   
    @GetMapping("/byType")
    public ResponseEntity<List<Network>> getNetworksByType(@RequestParam String type) {
        return ResponseEntity.ok(networkService.getNetworksByType(type));
>>>>>>> 11c67140ea7d73452a73773b9f18b997b3b2761f
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNetwork(@PathVariable Long id) {
<<<<<<< HEAD
        if (!networkRepository.existsById(id))
            return ResponseEntity.notFound().build();
        networkRepository.deleteById(id);
        return ResponseEntity.noContent().build();
=======
        networkService.deleteNetwork(id);
        return ResponseEntity.ok().build(); // 204 No Content
>>>>>>> 11c67140ea7d73452a73773b9f18b997b3b2761f
    }

    @GetMapping("/active")
    public List<Network> getActiveNetworks() {
        return networkRepository.findByIsActiveTrue();
    }

    @GetMapping("/security/{type}")
    public List<Network> getBySecurityType(@PathVariable Network.SecurityType type) {
        return networkRepository.findBySecurityType(type);
    }


}
