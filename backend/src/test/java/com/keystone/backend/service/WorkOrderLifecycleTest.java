package com.keystone.backend.service;

import com.keystone.backend.domain.WorkOrderStatus;
import com.keystone.backend.dto.request.AssignEngineerRequest;
import com.keystone.backend.dto.request.StatusTransitionRequest;
import com.keystone.backend.entity.Customer;
import com.keystone.backend.entity.Engineer;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.exception.IllegalTransitionException;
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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WorkOrderLifecycleTest {

    @Mock private ServiceRequestRepository serviceRequestRepository;
    @Mock private CustomerRepository customerRepository;
    @Mock private SiteRepository siteRepository;
    @Mock private EngineerRepository engineerRepository;
    @Mock private WorkOrderStatusHistoryRepository historyRepository;
    @Mock private PartUsageRepository partUsageRepository;
    @Mock private TimeLogRepository timeLogRepository;
    @Mock private EmailService emailService;
    @Mock private SlaCalculator slaCalculator;

    @InjectMocks
    private ServiceRequestServiceImpl service;

    @BeforeEach
    void stubRollups() {
        lenient().when(partUsageRepository.sumPartsCostByWorkOrderId(anyLong()))
                .thenReturn(BigDecimal.ZERO);
        lenient().when(timeLogRepository.sumLabourMinutesByWorkOrderId(anyLong()))
                .thenReturn(0L);
        lenient().when(slaCalculator.isBreached(any(), any(), any())).thenReturn(false);
        lenient().when(slaCalculator.isAtRisk(any(), any(), any())).thenReturn(false);
    }

    @AfterEach
    void clear() {
        SecurityContextHolder.clearContext();
    }

    private void as(String role) {
        UserPrincipal p = new UserPrincipal(1L, "u@x.com", "pw", role, null, null, true);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(p, null, p.getAuthorities()));
    }

    private ServiceRequest wo(String status) {
        Customer c = new Customer();
        c.setId(1L);
        c.setCompanyName("Acme");
        ServiceRequest sr = new ServiceRequest();
        sr.setId(10L);
        sr.setCode("WO-000010");
        sr.setTitle("Fix");
        sr.setStatus(status);
        sr.setCustomer(c);
        return sr;
    }

    @Test
    void invalidTransitionReturnsConflictException() {
        as("MANAGER");
        ServiceRequest sr = wo("NEW");
        when(serviceRequestRepository.findById(10L)).thenReturn(Optional.of(sr));

        StatusTransitionRequest req = new StatusTransitionRequest();
        req.setStatus("COMPLETED");

        assertThrows(IllegalTransitionException.class,
                () -> service.transitionStatus(10L, req));
    }

    @Test
    void assignmentSetsAssignedAndWritesHistory() {
        as("DISPATCHER");
        ServiceRequest sr = wo("NEW");
        Engineer eng = new Engineer();
        eng.setId(5L);
        eng.setFirstName("A");
        eng.setLastName("B");
        eng.setEmail("a@b.com");

        when(serviceRequestRepository.findById(10L)).thenReturn(Optional.of(sr));
        when(engineerRepository.findById(5L)).thenReturn(Optional.of(eng));
        when(serviceRequestRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        AssignEngineerRequest req = new AssignEngineerRequest();
        req.setEngineerId(5L);

        var response = service.assignEngineer(10L, req);
        assertEquals("ASSIGNED", response.getStatus());
        verify(historyRepository, atLeastOnce()).save(any());
    }

    @Test
    void dispatcherCannotClose() {
        as("DISPATCHER");
        ServiceRequest sr = wo("COMPLETED");
        when(serviceRequestRepository.findById(10L)).thenReturn(Optional.of(sr));

        StatusTransitionRequest req = new StatusTransitionRequest();
        req.setStatus("CLOSED");

        assertThrows(com.keystone.backend.exception.AccessDeniedException.class,
                () -> service.transitionStatus(10L, req));
    }

    @Test
    void managerCanClose() {
        as("MANAGER");
        ServiceRequest sr = wo("COMPLETED");
        when(serviceRequestRepository.findById(10L)).thenReturn(Optional.of(sr));
        when(serviceRequestRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        StatusTransitionRequest req = new StatusTransitionRequest();
        req.setStatus("CLOSED");

        assertEquals("CLOSED", service.transitionStatus(10L, req).getStatus());
        verify(historyRepository).save(any());
    }
}
