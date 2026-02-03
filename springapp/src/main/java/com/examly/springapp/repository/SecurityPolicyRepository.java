package com.examly.springapp.repository;


import com.examly.springapp.model.SecurityPolicy;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;


public interface SecurityPolicyRepository extends JpaRepository<SecurityPolicy, Long> {
List<SecurityPolicy> findByIsActiveTrue();
List<SecurityPolicy> findByPolicyType(SecurityPolicy.PolicyType policyType);
List<SecurityPolicy> findByCreatedBy_Id(Long userId);
}