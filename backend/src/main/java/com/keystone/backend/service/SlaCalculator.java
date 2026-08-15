package com.keystone.backend.service;

import com.keystone.backend.domain.WorkOrderStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.Instant;

/**
 * SLA rules (KEYSTONE Engineering Brief — numeric durations not specified):
 * HIGH = 4 hours, MEDIUM = 24 hours, LOW = 72 hours from creation.
 *
 * <p>At-risk (F7.2): the brief requires flagging work orders "at risk of, or in, breach"
 * but does not define a numeric threshold. Implementation assumption (documented in README):
 * open work orders become at-risk when remaining time until {@code slaDueAt} is within
 * {@code keystone.sla.at-risk-hours} (default 2 hours), and they are not already breached.
 */
@Component
public class SlaCalculator {

    private final Duration atRiskWindow;

    @Autowired
    public SlaCalculator(
            @Value("${keystone.sla.at-risk-hours:2}") long atRiskHours) {
        this.atRiskWindow = Duration.ofHours(Math.max(0, atRiskHours));
    }

    /** Explicit construction for tests. */
    public SlaCalculator(Duration atRiskWindow) {
        this.atRiskWindow = atRiskWindow != null ? atRiskWindow : Duration.ofHours(2);
    }

    /** Default at-risk window (2h) for unit tests without Spring. */
    public SlaCalculator() {
        this(Duration.ofHours(2));
    }

    public Instant calculateDueAt(String priority, Instant from) {
        Instant base = from != null ? from : Instant.now();
        String p = priority == null ? "MEDIUM" : priority.trim().toUpperCase();
        Duration duration = switch (p) {
            case "HIGH", "CRITICAL" -> Duration.ofHours(4);
            case "LOW" -> Duration.ofHours(72);
            default -> Duration.ofHours(24);
        };
        return base.plus(duration);
    }

    public boolean isOpenForSla(WorkOrderStatus status) {
        if (status == null) {
            return false;
        }
        return status != WorkOrderStatus.CLOSED
                && status != WorkOrderStatus.CANCELLED
                && status != WorkOrderStatus.COMPLETED;
    }

    public boolean isBreached(Instant slaDueAt, WorkOrderStatus status, Instant now) {
        if (slaDueAt == null || !isOpenForSla(status)) {
            return false;
        }
        return now.isAfter(slaDueAt);
    }

    /**
     * At risk of breach: still open, not yet past due, but within the at-risk window before due.
     */
    public boolean isAtRisk(Instant slaDueAt, WorkOrderStatus status, Instant now) {
        if (slaDueAt == null || !isOpenForSla(status)) {
            return false;
        }
        if (now.isAfter(slaDueAt)) {
            return false;
        }
        Duration remaining = Duration.between(now, slaDueAt);
        return remaining.compareTo(atRiskWindow) <= 0;
    }

    public Duration getAtRiskWindow() {
        return atRiskWindow;
    }
}
