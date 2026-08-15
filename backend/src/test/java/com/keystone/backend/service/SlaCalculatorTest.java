package com.keystone.backend.service;

import com.keystone.backend.domain.WorkOrderStatus;
import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.time.Instant;

import static org.junit.jupiter.api.Assertions.*;

class SlaCalculatorTest {

    private final SlaCalculator calculator = new SlaCalculator(Duration.ofHours(2));

    @Test
    void calculatesDueDatesByPriority() {
        Instant from = Instant.parse("2026-01-01T00:00:00Z");
        assertEquals(from.plusSeconds(4 * 3600), calculator.calculateDueAt("HIGH", from));
        assertEquals(from.plusSeconds(24 * 3600), calculator.calculateDueAt("MEDIUM", from));
        assertEquals(from.plusSeconds(72 * 3600), calculator.calculateDueAt("LOW", from));
    }

    @Test
    void detectsBreachForOpenWorkOrders() {
        Instant due = Instant.parse("2026-01-01T00:00:00Z");
        Instant now = Instant.parse("2026-01-01T05:00:00Z");
        assertTrue(calculator.isBreached(due, WorkOrderStatus.ASSIGNED, now));
        assertFalse(calculator.isBreached(due, WorkOrderStatus.CLOSED, now));
        assertFalse(calculator.isBreached(due, WorkOrderStatus.COMPLETED, now));
    }

    @Test
    void flagsAtRiskWithinConfiguredWindowButNotYetBreached() {
        Instant due = Instant.parse("2026-01-01T10:00:00Z");
        Instant oneHourBefore = Instant.parse("2026-01-01T09:00:00Z");
        Instant threeHoursBefore = Instant.parse("2026-01-01T07:00:00Z");
        Instant afterDue = Instant.parse("2026-01-01T11:00:00Z");

        assertTrue(calculator.isAtRisk(due, WorkOrderStatus.IN_PROGRESS, oneHourBefore));
        assertFalse(calculator.isAtRisk(due, WorkOrderStatus.IN_PROGRESS, threeHoursBefore));
        assertFalse(calculator.isAtRisk(due, WorkOrderStatus.IN_PROGRESS, afterDue));
        assertFalse(calculator.isAtRisk(due, WorkOrderStatus.CLOSED, oneHourBefore));
    }
}
