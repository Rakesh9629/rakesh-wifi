package com.examly.springapp.controller;

import com.examly.springapp.model.Network;
import com.examly.springapp.service.NetworkService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/networks")
@CrossOrigin(origins = "*") // Enable CORS if frontend React calls this API
public class NetworkController {

    private final NetworkService networkService;

    public NetworkController(NetworkService networkService) {
        this.networkService = networkService;
    }

    @PostMapping("/addNetwork")
    public Network addNetwork(@RequestBody Network network) {
        return networkService.saveNetwork(network);
    }

    @GetMapping("/allNetworks")
    public List<Network> getAllNetworks() {
        return networkService.getAllNetworks();
    }

    @GetMapping("/byType")
    public List<Network> getNetworksByType(@RequestParam String type) {
        return networkService.getNetworksByType(type);
    }

    @GetMapping("/sortedBySignal")
    public List<Network> getNetworksSortedBySignal() {
        return networkService.getNetworksSortedBySignal();
    }

    @DeleteMapping("/{id}")
    public String deleteNetwork(@PathVariable Long id) {
        networkService.deleteNetwork(id);
        return "Network with id " + id + " deleted successfully.";
    }
}

