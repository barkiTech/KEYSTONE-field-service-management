package com.keystone.backend.service;

import com.keystone.backend.domain.WorkOrderStatus;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.entity.User;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

/**
 * Scheduled SLA monitoring (F7.2–F7.3): flags at-risk and breached work orders,
 * and notifies Manager/Admin once per breach (idempotent via slaBreachNotified).
 */
@Component
public class SlaBreachScheduler {

    private static final Logger log = LoggerFactory.getLogger(SlaBreachScheduler.class);

    private final ServiceRequestRepository serviceRequestRepository;
    private final UserRepository userRepository;
    private final SlaCalculator slaCalculator;
    private final EmailService emailService;

    public SlaBreachScheduler(
            ServiceRequestRepository serviceRequestRepository,
            UserRepository userRepository,
            SlaCalculator slaCalculator,
            EmailService emailService) {
        this.serviceRequestRepository = serviceRequestRepository;
        this.userRepository = userRepository;
        this.slaCalculator = slaCalculator;
        this.emailService = emailService;
    }

    @Scheduled(fixedDelayString = "${keystone.sla.poll-ms:60000}")
    @Transactional
    public void markBreaches() {
        Instant now = Instant.now();
        List<ServiceRequest> all = serviceRequestRepository.findAll();
        int breached = 0;
        int atRisk = 0;
        int notified = 0;

        for (ServiceRequest sr : all) {
            WorkOrderStatus status;
            try {
                status = WorkOrderStatus.fromString(sr.getStatus());
            } catch (Exception e) {
                continue;
            }

            boolean open = slaCalculator.isOpenForSla(status);
            if (!open || sr.getSlaDueAt() == null) {
                if (sr.isSlaAtRisk()) {
                    sr.setSlaAtRisk(false);
                    serviceRequestRepository.save(sr);
                }
                continue;
            }

            boolean isBreached = slaCalculator.isBreached(sr.getSlaDueAt(), status, now);
            boolean isAtRisk = !isBreached && slaCalculator.isAtRisk(sr.getSlaDueAt(), status, now);

            boolean changed = false;
            if (isBreached && !sr.isSlaBreached()) {
                sr.setSlaBreached(true);
                sr.setSlaAtRisk(false);
                changed = true;
                breached++;
            } else if (!isBreached && sr.isSlaAtRisk() != isAtRisk) {
                sr.setSlaAtRisk(isAtRisk);
                changed = true;
                if (isAtRisk) {
                    atRisk++;
                }
            } else if (isBreached && sr.isSlaAtRisk()) {
                sr.setSlaAtRisk(false);
                changed = true;
            }

            if (isBreached && !sr.isSlaBreachNotified()) {
                if (notifyManagersOfBreach(sr)) {
                    sr.setSlaBreachNotified(true);
                    changed = true;
                    notified++;
                }
            }

            if (changed) {
                serviceRequestRepository.save(sr);
            }
        }

        if (breached > 0 || atRisk > 0 || notified > 0) {
            log.info(
                    "SLA poll: newlyBreached={}, newlyAtRisk={}, notificationsSent={}",
                    breached, atRisk, notified);
        }
    }

    /**
     * @return true if notification cycle completed (recipients notified or none configured)
     *         so the breach is marked notified and will not spam on later polls.
     */
    boolean notifyManagersOfBreach(ServiceRequest sr) {
        List<User> recipients = userRepository.findEnabledManagersAndAdmins();
        String code = sr.getCode() != null ? sr.getCode() : ("#" + sr.getId());
        String subject = "KEYSTONE SLA breach: " + code;
        String body = "Work order " + code + " (\"" + sr.getTitle() + "\") has breached its SLA."
                + "\nPriority: " + sr.getPriority()
                + "\nStatus: " + sr.getStatus()
                + "\nSLA due: " + sr.getSlaDueAt()
                + "\n\nRegards,\nKEYSTONE";

        if (recipients.isEmpty()) {
            log.warn("SLA breach on {} but no enabled MANAGER/ADMIN users to notify", code);
            return true;
        }

        boolean anyAttempted = false;
        for (User user : recipients) {
            if (user.getEmail() == null || user.getEmail().isBlank()) {
                continue;
            }
            anyAttempted = true;
            try {
                emailService.sendEmail(user.getEmail(), subject, body);
            } catch (Exception ex) {
                log.warn("Failed to send SLA breach email to {}: {}", user.getEmail(), ex.getMessage());
            }
        }
        // Mark notified after attempting so repeated polls do not spam; mail retries are not required by brief.
        return anyAttempted || recipients.isEmpty();
    }
}
