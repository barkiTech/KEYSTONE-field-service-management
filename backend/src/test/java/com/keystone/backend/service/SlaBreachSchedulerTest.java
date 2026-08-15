package com.keystone.backend.service;

import com.keystone.backend.entity.Role;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.entity.User;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SlaBreachSchedulerTest {

    @Mock ServiceRequestRepository serviceRequestRepository;
    @Mock UserRepository userRepository;
    @Mock EmailService emailService;

    private SlaCalculator slaCalculator = new SlaCalculator(Duration.ofHours(2));

    @Test
    void newlyBreachedWorkOrderNotifiesManagersOnce() {
        SlaBreachScheduler scheduler = new SlaBreachScheduler(
                serviceRequestRepository, userRepository, slaCalculator, emailService);

        ServiceRequest sr = new ServiceRequest();
        sr.setId(1L);
        sr.setCode("WO-000001");
        sr.setTitle("HVAC");
        sr.setPriority("HIGH");
        sr.setStatus("ASSIGNED");
        sr.setSlaDueAt(Instant.now().minus(Duration.ofHours(1)));
        sr.setSlaBreached(false);
        sr.setSlaBreachNotified(false);

        User manager = new User();
        manager.setEmail("manager@keystone.local");
        manager.setEnabled(true);
        Role role = new Role();
        role.setName("MANAGER");
        manager.setRole(role);

        when(serviceRequestRepository.findAll()).thenReturn(List.of(sr));
        when(userRepository.findEnabledManagersAndAdmins()).thenReturn(List.of(manager));
        when(serviceRequestRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        scheduler.markBreaches();

        assertTrue(sr.isSlaBreached());
        assertTrue(sr.isSlaBreachNotified());
        verify(emailService, times(1)).sendEmail(
                eq("manager@keystone.local"),
                contains("SLA breach"),
                contains("WO-000001"));

        // Second poll must not re-notify
        scheduler.markBreaches();
        verify(emailService, times(1)).sendEmail(anyString(), anyString(), anyString());
    }

    @Test
    void alreadyNotifiedBreachDoesNotSpam() {
        SlaBreachScheduler scheduler = new SlaBreachScheduler(
                serviceRequestRepository, userRepository, slaCalculator, emailService);

        ServiceRequest sr = new ServiceRequest();
        sr.setId(2L);
        sr.setCode("WO-000002");
        sr.setTitle("Plumbing");
        sr.setPriority("MEDIUM");
        sr.setStatus("IN_PROGRESS");
        sr.setSlaDueAt(Instant.now().minusSeconds(60));
        sr.setSlaBreached(true);
        sr.setSlaBreachNotified(true);

        when(serviceRequestRepository.findAll()).thenReturn(List.of(sr));

        scheduler.markBreaches();

        verify(emailService, never()).sendEmail(anyString(), anyString(), anyString());
        verify(userRepository, never()).findEnabledManagersAndAdmins();
    }

    @Test
    void flagsAtRiskBeforeBreach() {
        SlaBreachScheduler scheduler = new SlaBreachScheduler(
                serviceRequestRepository, userRepository, slaCalculator, emailService);

        ServiceRequest sr = new ServiceRequest();
        sr.setId(3L);
        sr.setCode("WO-000003");
        sr.setTitle("Electrical");
        sr.setPriority("HIGH");
        sr.setStatus("ASSIGNED");
        sr.setSlaDueAt(Instant.now().plus(Duration.ofMinutes(30)));
        sr.setSlaBreached(false);
        sr.setSlaAtRisk(false);

        when(serviceRequestRepository.findAll()).thenReturn(List.of(sr));
        when(serviceRequestRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        scheduler.markBreaches();

        assertTrue(sr.isSlaAtRisk());
        assertFalse(sr.isSlaBreached());
        verify(emailService, never()).sendEmail(anyString(), anyString(), anyString());
    }
}
