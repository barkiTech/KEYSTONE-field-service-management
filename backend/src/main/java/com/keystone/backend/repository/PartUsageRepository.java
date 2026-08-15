package com.keystone.backend.repository;

import com.keystone.backend.entity.PartUsage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface PartUsageRepository extends JpaRepository<PartUsage, Long> {

    List<PartUsage> findByServiceRequestId(Long serviceRequestId);

    @Query("SELECT COALESCE(SUM(u.quantity * p.unitCost), 0) "
            + "FROM PartUsage u JOIN u.part p WHERE u.serviceRequest.id = :workOrderId")
    BigDecimal sumPartsCostByWorkOrderId(@Param("workOrderId") Long workOrderId);
}
