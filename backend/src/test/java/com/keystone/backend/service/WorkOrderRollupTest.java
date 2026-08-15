package com.keystone.backend.service;

import com.keystone.backend.dto.response.ServiceRequestResponse;
import com.keystone.backend.entity.Customer;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.repository.PartUsageRepository;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.repository.SiteRepository;
import com.keystone.backend.repository.TimeLogRepository;
import com.keystone.backend.repository.WorkOrderStatusHistoryRepository;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.impl.ServiceRequestServiceImpl;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class WorkOrderRollupTest {

    @Mock ServiceRequestRepository serviceRequestRepository;
    @Mock CustomerRepository customerRepository;
    @Mock SiteRepository siteRepository;
    @Mock EngineerRepository engineerRepository;
    @Mock WorkOrderStatusHistoryRepository historyRepository;
    @Mock PartUsageRepository partUsageRepository;
    @Mock TimeLogRepository timeLogRepository;
    @Mock EmailService emailService;
    @Mock SlaCalculator slaCalculator;

    @InjectMocks
    ServiceRequestServiceImpl service;

    @AfterEach
    void clear() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void responseIncludesAggregatedPartsCostAndLabourMinutes() {
        UserPrincipal principal = new UserPrincipal(
                1L, "manager@keystone.local", "pw", "MANAGER", null, null, true);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities()));

        Customer customer = new Customer();
        customer.setId(10L);
        customer.setCompanyName("Acme");

        ServiceRequest wo = new ServiceRequest();
        wo.setId(5L);
        wo.setCode("WO-000005");
        wo.setTitle("Job");
        wo.setDescription("Desc");
        wo.setPriority("MEDIUM");
        wo.setStatus("IN_PROGRESS");
        wo.setCustomer(customer);

        when(serviceRequestRepository.findById(5L)).thenReturn(Optional.of(wo));
        when(partUsageRepository.sumPartsCostByWorkOrderId(5L)).thenReturn(new BigDecimal("42.50"));
        when(timeLogRepository.sumLabourMinutesByWorkOrderId(5L)).thenReturn(135L);
        when(slaCalculator.isBreached(org.mockito.ArgumentMatchers.any(), org.mockito.ArgumentMatchers.any(), org.mockito.ArgumentMatchers.any()))
                .thenReturn(false);
        when(slaCalculator.isAtRisk(org.mockito.ArgumentMatchers.any(), org.mockito.ArgumentMatchers.any(), org.mockito.ArgumentMatchers.any()))
                .thenReturn(false);

        ServiceRequestResponse response = service.getServiceRequestById(5L);

        assertEquals(0, new BigDecimal("42.50").compareTo(response.getTotalPartsCost()));
        assertEquals(135L, response.getTotalLabourMinutes());
    }

    @Test
    void zeroUsagesYieldZeroTotals() {
        UserPrincipal principal = new UserPrincipal(
                1L, "manager@keystone.local", "pw", "MANAGER", null, null, true);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities()));

        Customer customer = new Customer();
        customer.setId(10L);
        customer.setCompanyName("Acme");

        ServiceRequest wo = new ServiceRequest();
        wo.setId(6L);
        wo.setCode("WO-000006");
        wo.setTitle("Empty");
        wo.setDescription("None");
        wo.setPriority("LOW");
        wo.setStatus("NEW");
        wo.setCustomer(customer);

        when(serviceRequestRepository.findById(6L)).thenReturn(Optional.of(wo));
        when(partUsageRepository.sumPartsCostByWorkOrderId(6L)).thenReturn(BigDecimal.ZERO);
        when(timeLogRepository.sumLabourMinutesByWorkOrderId(6L)).thenReturn(0L);
        when(slaCalculator.isBreached(org.mockito.ArgumentMatchers.any(), org.mockito.ArgumentMatchers.any(), org.mockito.ArgumentMatchers.any()))
                .thenReturn(false);
        when(slaCalculator.isAtRisk(org.mockito.ArgumentMatchers.any(), org.mockito.ArgumentMatchers.any(), org.mockito.ArgumentMatchers.any()))
                .thenReturn(false);

        ServiceRequestResponse response = service.getServiceRequestById(6L);

        assertEquals(0, BigDecimal.ZERO.compareTo(response.getTotalPartsCost()));
        assertEquals(0L, response.getTotalLabourMinutes());
    }
}
