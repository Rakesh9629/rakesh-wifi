package com.examly.springapp.service;

import com.examly.springapp.model.SecurityPolicy;
import com.examly.springapp.repository.SecurityPolicyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SecurityPolicyService {

    @Autowired
    private SecurityPolicyRepository policyRepository;

    public List<SecurityPolicy> getAllPolicies() {
        return policyRepository.findAll();
    }

    public Optional<SecurityPolicy> getPolicyById(Long id) {
        return policyRepository.findById(id);
    }

    public SecurityPolicy savePolicy(SecurityPolicy policy) {
        return policyRepository.save(policy);
    }

    public void deletePolicy(Long id) {
        policyRepository.deleteById(id);
    }

    public List<SecurityPolicy> getActivePolicies() {
        return policyRepository.findByIsActiveTrue();
    }

    public List<SecurityPolicy> getByType(SecurityPolicy.PolicyType type) {
        return policyRepository.findByPolicyType(type);
    }

    public List<SecurityPolicy> getByCreatedUser(Long userId) {
        return policyRepository.findByCreatedBy_Id(userId);
    }
}
