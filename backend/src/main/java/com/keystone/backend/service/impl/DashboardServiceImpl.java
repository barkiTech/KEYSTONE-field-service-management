package com.keystone.backend.service.impl;

import com.keystone.backend.domain.WorkOrderStatus;
import com.keystone.backend.dto.response.DashboardResponse;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.DashboardService;
import com.keystone.backend.service.SlaCalculator;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

/**
 * Operational dashboard KPIs for ADMIN, MANAGER, and DISPATCHER.
 * Open work = non-terminal lifecycle statuses (NEW, ASSIGNED, IN_PROGRESS, ON_HOLD).
 * Includes SLA overdue / breach / at-risk counts (F7.4 / F8).
 */
@Service
public class DashboardServiceImpl implements DashboardService {

    private final CustomerRepository customerRepository;
    private final ServiceRequestRepository serviceRequestRepository;
    private final SlaCalculator slaCalculator;

    public DashboardServiceImpl(
            CustomerRepository customerRepository,
            ServiceRequestRepository serviceRequestRepository,
            SlaCalculator slaCalculator) {
        this.customerRepository = customerRepository;
        this.serviceRequestRepository = serviceRequestRepository;
        this.slaCalculator = slaCalculator;
    }

    @Override
    public DashboardResponse getDashboardData() {
        UserPrincipal user = SecurityUtils.currentUser();

        if (!user.isOperationalStaff()) {
            throw new AccessDeniedException("Access denied");
        }

        DashboardResponse response = new DashboardResponse();

        response.setTotalCustomers(customerRepository.count());
        response.setTotalServiceRequests(serviceRequestRepository.count());

        long openRequests =
                serviceRequestRepository.countByStatus("NEW")
                        + serviceRequestRepository.countByStatus("ASSIGNED")
                        + serviceRequestRepository.countByStatus("IN_PROGRESS")
                        + serviceRequestRepository.countByStatus("ON_HOLD");
        response.setOpenRequests(openRequests);

        response.setClosedRequests(
                serviceRequestRepository.countByStatus("CLOSED"));

        Instant now = Instant.now();
        List<ServiceRequest> all = serviceRequestRepository.findAll();
        long overdue = 0;
        long breached = 0;
        long atRisk = 0;
        for (ServiceRequest sr : all) {
            WorkOrderStatus status;
            try {
                status = WorkOrderStatus.fromString(sr.getStatus());
            } catch (Exception e) {
                continue;
            }
            boolean isBreached = sr.isSlaBreached()
                    || slaCalculator.isBreached(sr.getSlaDueAt(), status, now);
            boolean isAtRisk = !isBreached
                    && (sr.isSlaAtRisk() || slaCalculator.isAtRisk(sr.getSlaDueAt(), status, now));
            if (isBreached) {
                breached++;
                overdue++;
            } else if (isAtRisk) {
                atRisk++;
            }
        }
        response.setOverdueCount(overdue);
        response.setSlaBreachCount(breached);
        response.setSlaAtRiskCount(atRisk);

        return response;
    }
}
