package com.keystone.backend.service;

import com.keystone.backend.dto.request.PartUsageRequest;
import com.keystone.backend.entity.Part;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.entity.Customer;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.repository.PartRepository;
import com.keystone.backend.repository.PartUsageRepository;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.repository.TimeLogRepository;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.impl.PartsTimeServiceImpl;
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
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PartsStockTest {

    @Mock PartRepository partRepository;
    @Mock PartUsageRepository partUsageRepository;
    @Mock TimeLogRepository timeLogRepository;
    @Mock ServiceRequestRepository serviceRequestRepository;
    @Mock EngineerRepository engineerRepository;

    @InjectMocks
    PartsTimeServiceImpl service;

    @AfterEach
    void clear() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void insufficientStockRejectedWithoutPartialUpdate() {
        UserPrincipal p = new UserPrincipal(1L, "t@x.com", "pw", "TECHNICIAN", null, 9L, true);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(p, null, p.getAuthorities()));

        Customer c = new Customer();
        c.setId(1L);
        c.setCompanyName("A");
        ServiceRequest wo = new ServiceRequest();
        wo.setId(3L);
        wo.setCustomer(c);
        wo.setStatus("IN_PROGRESS");

        Part part = new Part();
        part.setId(2L);
        part.setSku("X");
        part.setName("Part");
        part.setQuantityOnHand(1);
        part.setUnitCost(BigDecimal.ONE);

        when(serviceRequestRepository.findByIdAndEngineerId(3L, 9L)).thenReturn(Optional.of(wo));
        when(partRepository.findById(2L)).thenReturn(Optional.of(part));

        PartUsageRequest req = new PartUsageRequest();
        req.setPartId(2L);
        req.setQuantity(5);

        assertThrows(RuntimeException.class, () -> service.consumePart(3L, req));
        verify(partUsageRepository, never()).save(any());
        assertEquals(1, part.getQuantityOnHand());
    }

    @Test
    void stockDecreasesOnConsume() {
        UserPrincipal p = new UserPrincipal(1L, "t@x.com", "pw", "TECHNICIAN", null, 9L, true);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(p, null, p.getAuthorities()));

        Customer c = new Customer();
        c.setId(1L);
        c.setCompanyName("A");
        ServiceRequest wo = new ServiceRequest();
        wo.setId(3L);
        wo.setCustomer(c);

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
        req.setQuantity(3);

        assertEquals(7, service.consumePart(3L, req).getQuantityOnHand());
        verify(partUsageRepository).save(any());
    }
}
