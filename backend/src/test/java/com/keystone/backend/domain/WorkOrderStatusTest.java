package com.keystone.backend.domain;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class WorkOrderStatusTest {

    @Test
    void allowsOfficialTransitions() {
        assertTrue(WorkOrderStatus.NEW.canTransitionTo(WorkOrderStatus.ASSIGNED));
        assertTrue(WorkOrderStatus.ASSIGNED.canTransitionTo(WorkOrderStatus.IN_PROGRESS));
        assertTrue(WorkOrderStatus.IN_PROGRESS.canTransitionTo(WorkOrderStatus.ON_HOLD));
        assertTrue(WorkOrderStatus.ON_HOLD.canTransitionTo(WorkOrderStatus.IN_PROGRESS));
        assertTrue(WorkOrderStatus.IN_PROGRESS.canTransitionTo(WorkOrderStatus.COMPLETED));
        assertTrue(WorkOrderStatus.COMPLETED.canTransitionTo(WorkOrderStatus.CLOSED));
    }

    @Test
    void rejectsIllegalAndTerminal() {
        assertFalse(WorkOrderStatus.NEW.canTransitionTo(WorkOrderStatus.COMPLETED));
        assertFalse(WorkOrderStatus.CLOSED.canTransitionTo(WorkOrderStatus.NEW));
        assertFalse(WorkOrderStatus.CANCELLED.canTransitionTo(WorkOrderStatus.ASSIGNED));
        assertTrue(WorkOrderStatus.CLOSED.isTerminal());
        assertTrue(WorkOrderStatus.CANCELLED.isTerminal());
    }
}
