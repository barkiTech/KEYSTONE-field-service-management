package com.keystone.backend.repository;

import com.keystone.backend.entity.ServiceRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServiceRequestRepository
        extends JpaRepository<ServiceRequest, Long>, JpaSpecificationExecutor<ServiceRequest> {

    long countByStatus(String status);

    long countBySlaBreachedTrue();

    long countBySlaAtRiskTrue();

    List<ServiceRequest> findByCustomerId(Long customerId);

    List<ServiceRequest> findByEngineerId(Long engineerId);

    Optional<ServiceRequest> findByIdAndCustomerId(Long id, Long customerId);

    Optional<ServiceRequest> findByIdAndEngineerId(Long id, Long engineerId);
}
