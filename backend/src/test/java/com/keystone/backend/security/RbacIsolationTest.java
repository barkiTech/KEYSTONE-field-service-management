package com.keystone.backend.security;

import com.keystone.backend.entity.Customer;
import com.keystone.backend.entity.Engineer;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.repository.PartUsageRepository;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.repository.SiteRepository;
import com.keystone.backend.repository.TimeLogRepository;
import com.keystone.backend.repository.WorkOrderStatusHistoryRepository;
import com.keystone.backend.service.EmailService;
import com.keystone.backend.service.SlaCalculator;
import com.keystone.backend.dto.request.ServiceRequestRequest;
import com.keystone.backend.dto.request.SiteRequest;
import com.keystone.backend.service.impl.CustomerServiceImpl;
import com.keystone.backend.service.impl.ServiceRequestServiceImpl;
import com.keystone.backend.service.impl.SiteServiceImpl;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RbacIsolationTest {

    @Mock
    private CustomerRepository customerRepository;

    @Mock
    private ServiceRequestRepository serviceRequestRepository;

    @Mock
    private SiteRepository siteRepository;

    @Mock
    private EngineerRepository engineerRepository;

    @Mock
    private WorkOrderStatusHistoryRepository historyRepository;

    @Mock
    private PartUsageRepository partUsageRepository;

    @Mock
    private TimeLogRepository timeLogRepository;

    @Mock
    private EmailService emailService;

    @Mock
    private SlaCalculator slaCalculator;

    @InjectMocks
    private CustomerServiceImpl customerService;

    @InjectMocks
    private ServiceRequestServiceImpl serviceRequestService;

    @InjectMocks
    private SiteServiceImpl siteService;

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
    void clearSecurity() {
        SecurityContextHolder.clearContext();
    }

    private void authenticate(UserPrincipal principal) {
        UsernamePasswordAuthenticationToken auth =
                new UsernamePasswordAuthenticationToken(
                        principal, null, principal.getAuthorities());
        SecurityContextHolder.getContext().setAuthentication(auth);
    }

    private UserPrincipal principal(
            String role, Long customerId, Long engineerId) {
        return new UserPrincipal(
                1L, "user@example.com", "password", role,
                customerId, engineerId, true);
    }

    @Test
    void customerCanAccessOwnCustomerRecord() {
        authenticate(principal("CUSTOMER", 10L, null));

        Customer customer = new Customer();
        customer.setId(10L);
        customer.setCompanyName("Acme");
        customer.setContactPerson("Jane");
        customer.setEmail("jane@acme.com");

        when(customerRepository.findById(10L)).thenReturn(Optional.of(customer));

        assertEquals(10L, customerService.getCustomerById(10L).getId());
    }

    @Test
    void customerCannotAccessAnotherCustomerRecord() {
        authenticate(principal("CUSTOMER", 10L, null));

        assertThrows(AccessDeniedException.class,
                () -> customerService.getCustomerById(99L));
    }

    @Test
    void technicianCanAccessAssignedWorkOrder() {
        authenticate(principal("TECHNICIAN", null, 5L));

        Customer customer = new Customer();
        customer.setId(1L);
        customer.setCompanyName("Acme");

        Engineer engineer = new Engineer();
        engineer.setId(5L);
        engineer.setFirstName("Tech");
        engineer.setLastName("One");

        ServiceRequest sr = new ServiceRequest();
        sr.setId(20L);
        sr.setTitle("Job");
        sr.setStatus("ASSIGNED");
        sr.setCustomer(customer);
        sr.setEngineer(engineer);

        when(serviceRequestRepository.findByIdAndEngineerId(20L, 5L))
                .thenReturn(Optional.of(sr));

        assertEquals("Job", serviceRequestService.getServiceRequestById(20L).getTitle());
    }

    @Test
    void technicianCannotAccessUnassignedWorkOrder() {
        authenticate(principal("TECHNICIAN", null, 5L));

        when(serviceRequestRepository.findByIdAndEngineerId(21L, 5L))
                .thenReturn(Optional.empty());

        assertThrows(AccessDeniedException.class,
                () -> serviceRequestService.getServiceRequestById(21L));
    }

    @Test
    void technicianCannotDeleteWorkOrder() {
        authenticate(principal("TECHNICIAN", null, 5L));

        assertThrows(AccessDeniedException.class,
                () -> serviceRequestService.deleteServiceRequest(20L));
    }

    @Test
    void technicianCannotAssignEngineer() {
        authenticate(principal("TECHNICIAN", null, 5L));

        assertThrows(AccessDeniedException.class,
                () -> serviceRequestService.assignEngineer(
                        20L,
                        new com.keystone.backend.dto.request.AssignEngineerRequest()));
    }

    @Test
    void customerCannotAccessOtherCustomerWorkOrder() {
        authenticate(principal("CUSTOMER", 10L, null));

        when(serviceRequestRepository.findByIdAndCustomerId(30L, 10L))
                .thenReturn(Optional.empty());

        assertThrows(AccessDeniedException.class,
                () -> serviceRequestService.getServiceRequestById(30L));
    }

    @Test
    void dispatcherCannotDeleteWorkOrder() {
        authenticate(principal("DISPATCHER", null, null));

        assertThrows(AccessDeniedException.class,
                () -> serviceRequestService.deleteServiceRequest(20L));
    }

    @Test
    void customerCannotUpdateServiceRequest() {
        authenticate(principal("CUSTOMER", 10L, null));

        Customer customer = new Customer();
        customer.setId(10L);
        customer.setCompanyName("Acme");

        ServiceRequest sr = new ServiceRequest();
        sr.setId(20L);
        sr.setTitle("Job");
        sr.setStatus("NEW");
        sr.setCustomer(customer);

        when(serviceRequestRepository.findByIdAndCustomerId(20L, 10L))
                .thenReturn(Optional.of(sr));

        ServiceRequestRequest request = new ServiceRequestRequest();
        request.setTitle("Changed");
        request.setDescription("Changed");
        request.setPriority("HIGH");
        request.setSiteId(1L);
        request.setCustomerId(10L);

        assertThrows(AccessDeniedException.class,
                () -> serviceRequestService.updateServiceRequest(20L, request));
    }

    @Test
    void customerCannotUpdateSite() {
        authenticate(principal("CUSTOMER", 10L, null));

        SiteRequest request = new SiteRequest();
        request.setCustomerId(10L);
        request.setSiteName("HQ");
        request.setAddress("1 Main");
        request.setCity("Austin");
        request.setState("TX");
        request.setPincode("78701");

        assertThrows(AccessDeniedException.class,
                () -> siteService.updateSite(1L, request));
    }

    @Test
    void customerCannotCreateSite() {
        authenticate(principal("CUSTOMER", 10L, null));

        SiteRequest request = new SiteRequest();
        request.setCustomerId(10L);
        request.setSiteName("HQ");
        request.setAddress("1 Main");
        request.setCity("Austin");
        request.setState("TX");
        request.setPincode("78701");

        assertThrows(AccessDeniedException.class,
                () -> siteService.createSite(request));
    }

    @Test
    void technicianCannotUpdateAnotherTechnicianWorkOrder() {
        authenticate(principal("TECHNICIAN", null, 5L));

        when(serviceRequestRepository.findByIdAndEngineerId(21L, 5L))
                .thenReturn(Optional.empty());

        ServiceRequestRequest request = new ServiceRequestRequest();
        request.setTitle("Changed");
        request.setDescription("Changed");
        request.setPriority("HIGH");
        request.setSiteId(1L);

        assertThrows(AccessDeniedException.class,
                () -> serviceRequestService.updateServiceRequest(21L, request));
    }
}
