package com.keystone.backend.security;

import com.keystone.backend.dto.request.PartUsageRequest;
import com.keystone.backend.dto.response.DashboardResponse;
import com.keystone.backend.dto.response.ReportSummaryResponse;
import com.keystone.backend.entity.Customer;
import com.keystone.backend.entity.Part;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.repository.PartRepository;
import com.keystone.backend.repository.PartUsageRepository;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.repository.TimeLogRepository;
import com.keystone.backend.service.SlaCalculator;
import com.keystone.backend.service.impl.DashboardServiceImpl;
import com.keystone.backend.service.impl.PartsTimeServiceImpl;
import com.keystone.backend.service.impl.ReportServiceImpl;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RolePermissionAlignmentTest {

    @Mock CustomerRepository customerRepository;
    @Mock ServiceRequestRepository serviceRequestRepository;
    @Mock PartRepository partRepository;
    @Mock PartUsageRepository partUsageRepository;
    @Mock TimeLogRepository timeLogRepository;
    @Mock EngineerRepository engineerRepository;
    @Mock SlaCalculator slaCalculator;

    @InjectMocks DashboardServiceImpl dashboardService;
    @InjectMocks ReportServiceImpl reportService;
    @InjectMocks PartsTimeServiceImpl partsTimeService;

    @AfterEach
    void clear() {
        SecurityContextHolder.clearContext();
    }

    private void as(String role, Long customerId, Long engineerId) {
        UserPrincipal p = new UserPrincipal(
                1L, role.toLowerCase() + "@x.com", "pw", role, customerId, engineerId, true);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(p, null, p.getAuthorities()));
    }

    @Test
    void dispatcherReportsDenied() {
        as("DISPATCHER", null, null);
        assertThrows(AccessDeniedException.class, () -> reportService.summary());
    }

    @Test
    void dispatcherInventoryDenied() {
        as("DISPATCHER", null, null);
        assertThrows(AccessDeniedException.class, () -> partsTimeService.listParts());
    }

    @Test
    void dispatcherDashboardAllowed() {
        as("DISPATCHER", null, null);
        when(customerRepository.count()).thenReturn(1L);
        when(serviceRequestRepository.count()).thenReturn(2L);
        when(serviceRequestRepository.countByStatus("NEW")).thenReturn(1L);
        when(serviceRequestRepository.countByStatus("ASSIGNED")).thenReturn(0L);
        when(serviceRequestRepository.countByStatus("IN_PROGRESS")).thenReturn(0L);
        when(serviceRequestRepository.countByStatus("ON_HOLD")).thenReturn(0L);
        when(serviceRequestRepository.countByStatus("CLOSED")).thenReturn(0L);

        DashboardResponse response = dashboardService.getDashboardData();
        org.junit.jupiter.api.Assertions.assertEquals(1L, response.getOpenRequests());
    }

    @Test
    void managerReportsAllowed() {
        as("MANAGER", null, null);
        when(serviceRequestRepository.findAll()).thenReturn(Collections.emptyList());
        ReportSummaryResponse summary = reportService.summary();
        org.junit.jupiter.api.Assertions.assertNotNull(summary.getStatusCounts());
    }

    @Test
    void managerInventoryAllowed() {
        as("MANAGER", null, null);
        when(partRepository.findAll()).thenReturn(Collections.emptyList());
        assertDoesNotThrow(() -> partsTimeService.listParts());
    }

    @Test
    void adminReportsAllowed() {
        as("ADMIN", null, null);
        when(serviceRequestRepository.findAll()).thenReturn(Collections.emptyList());
        assertDoesNotThrow(() -> reportService.summary());
    }

    @Test
    void adminInventoryAllowed() {
        as("ADMIN", null, null);
        when(partRepository.findAll()).thenReturn(Collections.emptyList());
        assertDoesNotThrow(() -> partsTimeService.listParts());
    }

    @Test
    void technicianAssignedPartsConsumptionAllowed() {
        as("TECHNICIAN", null, 9L);

        Customer c = new Customer();
        c.setId(1L);
        c.setCompanyName("Acme");
        ServiceRequest wo = new ServiceRequest();
        wo.setId(3L);
        wo.setCustomer(c);
        wo.setStatus("IN_PROGRESS");

        Part part = new Part();
        part.setId(2L);
        part.setSku("X");
        part.setName("Part");
        part.setQuantityOnHand(10);
        part.setUnitCost(BigDecimal.ONE);

        when(serviceRequestRepository.findByIdAndEngineerId(3L, 9L)).thenReturn(Optional.of(wo));
        when(partRepository.findById(2L)).thenReturn(Optional.of(part));
        when(partRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        PartUsageRequest req = new PartUsageRequest();
        req.setPartId(2L);
        req.setQuantity(2);

        assertDoesNotThrow(() -> partsTimeService.consumePart(3L, req));
    }

    @Test
    void technicianInventoryManagementDenied() {
        as("TECHNICIAN", null, 9L);
        assertThrows(AccessDeniedException.class, () -> partsTimeService.listParts());
    }

    @Test
    void customerReportsDenied() {
        as("CUSTOMER", 10L, null);
        assertThrows(AccessDeniedException.class, () -> reportService.summary());
    }

    @Test
    void customerInventoryDenied() {
        as("CUSTOMER", 10L, null);
        assertThrows(AccessDeniedException.class, () -> partsTimeService.listParts());
    }

    @Test
    void dispatcherPartsConsumptionDenied() {
        as("DISPATCHER", null, null);
        PartUsageRequest req = new PartUsageRequest();
        req.setPartId(1L);
        req.setQuantity(1);
        assertThrows(AccessDeniedException.class, () -> partsTimeService.consumePart(3L, req));
    }
}
