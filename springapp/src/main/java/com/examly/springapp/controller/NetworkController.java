package com.examly.springapp.controller;

import com.examly.springapp.model.Network;
import com.examly.springapp.service.NetworkService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/networks")
public class NetworkController {

    private final NetworkService networkService;

    public NetworkController(NetworkService networkService) {
        this.networkService = networkService;
    }

    
    @PostMapping("/addNetwork")
    public ResponseEntity<Network> addNetwork(@RequestBody Network network) {
        Network savedNetwork = networkService.saveNetwork(network);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedNetwork);
    }

   
    @GetMapping("/allNetworks")
    public ResponseEntity<List<Network>> getAllNetworks() {
        return ResponseEntity.ok(networkService.getAllNetworks());
    }

   
    @GetMapping("/byType/{type}")
    public ResponseEntity<List<Network>> getNetworksByType(@PathVariable String type) {
        return ResponseEntity.ok(networkService.getNetworksByType(type));
    }

    
    @GetMapping("/sortedBySignal")
    public ResponseEntity<List<Network>> getNetworksSortedBySignal() {
        return ResponseEntity.ok(networkService.getNetworksSortedBySignal());
    }

    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNetwork(@PathVariable Long id) {
        networkService.deleteNetwork(id);
        return ResponseEntity.noContent().build(); // 204 No Content
    }
}
