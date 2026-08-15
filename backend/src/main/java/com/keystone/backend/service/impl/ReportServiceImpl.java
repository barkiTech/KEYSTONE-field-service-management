package com.keystone.backend.service.impl;

import com.keystone.backend.domain.WorkOrderStatus;
import com.keystone.backend.dto.response.ReportSummaryResponse;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.ReportService;
import com.keystone.backend.service.SlaCalculator;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReportServiceImpl implements ReportService {

    private final ServiceRequestRepository serviceRequestRepository;
    private final SlaCalculator slaCalculator;

    public ReportServiceImpl(
            ServiceRequestRepository serviceRequestRepository,
            SlaCalculator slaCalculator) {
        this.serviceRequestRepository = serviceRequestRepository;
        this.slaCalculator = slaCalculator;
    }

    @Override
    public ReportSummaryResponse summary() {
        UserPrincipal user = SecurityUtils.currentUser();
        if (!user.isAdminOrManager()) {
            throw new AccessDeniedException("Access denied");
        }

        List<ServiceRequest> all = serviceRequestRepository.findAll();
        Instant now = Instant.now();

        Map<String, Long> statusCounts = new HashMap<>();
        for (WorkOrderStatus status : WorkOrderStatus.values()) {
            statusCounts.put(status.name(), 0L);
        }

        long overdue = 0;
        long breached = 0;
        Map<String, Long> techBreakdown = new HashMap<>();

        for (ServiceRequest sr : all) {
            String status = sr.getStatus() != null ? sr.getStatus() : "NEW";
            statusCounts.merge(status, 1L, Long::sum);

            WorkOrderStatus st;
            try {
                st = WorkOrderStatus.fromString(status);
            } catch (Exception e) {
                st = WorkOrderStatus.NEW;
            }

            if (sr.isSlaBreached()
                    || slaCalculator.isBreached(sr.getSlaDueAt(), st, now)) {
                breached++;
            }

            if (sr.getSlaDueAt() != null
                    && now.isAfter(sr.getSlaDueAt())
                    && !st.isTerminal()
                    && st != WorkOrderStatus.COMPLETED) {
                overdue++;
            }

            if (sr.getEngineer() != null) {
                String name = sr.getEngineer().getFirstName() + " " + sr.getEngineer().getLastName();
                techBreakdown.merge(name, 1L, Long::sum);
            }
        }

        ReportSummaryResponse response = new ReportSummaryResponse();
        response.setStatusCounts(statusCounts);
        response.setOverdueCount(overdue);
        response.setSlaBreachCount(breached);
        response.setTechnicianBreakdown(techBreakdown);
        return response;
    }
}
