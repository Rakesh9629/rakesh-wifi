package com.examly.springapp.controller;

import com.examly.springapp.model.SecurityPolicy;
import com.examly.springapp.repository.SecurityPolicyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/securitypolicies")
public class SecurityPolicyController {

    @Autowired
    private SecurityPolicyRepository policyRepository;

    @GetMapping
    public List<SecurityPolicy> getAllPolicies() {
        return policyRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<SecurityPolicy> getPolicyById(@PathVariable Long id) {
        return policyRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public SecurityPolicy createPolicy(@RequestBody SecurityPolicy policy) {
        return policyRepository.save(policy);
    }

    @GetMapping("/active")
    public List<SecurityPolicy> getActivePolicies() {
        return policyRepository.findByIsActiveTrue();
    }

    @GetMapping("/type/{type}")
    public List<SecurityPolicy> getByType(@PathVariable SecurityPolicy.PolicyType type) {
        return policyRepository.findByPolicyType(type);
    }

    @GetMapping("/user/{userId}")
    public List<SecurityPolicy> getPoliciesByCreator(@PathVariable Long userId) {
        return policyRepository.findByCreatedBy_Id(userId);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SecurityPolicy> updatePolicy(@PathVariable Long id, @RequestBody SecurityPolicy updated) {
        return policyRepository.findById(id)
                .map(existing -> {
                    existing.setPolicyName(updated.getPolicyName());
                    existing.setDescription(updated.getDescription());
                    existing.setPolicyType(updated.getPolicyType());
                    existing.setActive(updated.isActive());
                    return ResponseEntity.ok(policyRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePolicy(@PathVariable Long id) {
        if (!policyRepository.existsById(id)) return ResponseEntity.notFound().build();
        policyRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
