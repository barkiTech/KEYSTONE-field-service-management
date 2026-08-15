package com.keystone.backend.repository;

import com.keystone.backend.entity.TimeLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TimeLogRepository extends JpaRepository<TimeLog, Long> {

    List<TimeLog> findByServiceRequestId(Long serviceRequestId);

    @Query("SELECT COALESCE(SUM(t.minutes), 0) FROM TimeLog t WHERE t.serviceRequest.id = :workOrderId")
    Long sumLabourMinutesByWorkOrderId(@Param("workOrderId") Long workOrderId);
}
