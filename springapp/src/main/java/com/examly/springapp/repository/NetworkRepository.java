package com.examly.springapp.repository;

import com.examly.springapp.model.Network;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface NetworkRepository extends JpaRepository<Network, Long> {
    List<Network> findByType(String type);
    List<Network> findAllByOrderBySignalStrengthDesc();
}
