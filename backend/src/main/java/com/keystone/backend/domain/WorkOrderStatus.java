package com.keystone.backend.domain;

import java.util.EnumSet;
import java.util.Map;
import java.util.Set;

/**
 * Official KEYSTONE work-order lifecycle states (Brief §07).
 */
public enum WorkOrderStatus {
    NEW,
    ASSIGNED,
    IN_PROGRESS,
    ON_HOLD,
    COMPLETED,
    CLOSED,
    CANCELLED;

    private static final Map<WorkOrderStatus, Set<WorkOrderStatus>> ALLOWED = Map.of(
            NEW, EnumSet.of(ASSIGNED, CANCELLED),
            ASSIGNED, EnumSet.of(IN_PROGRESS, CANCELLED, NEW),
            IN_PROGRESS, EnumSet.of(ON_HOLD, COMPLETED),
            ON_HOLD, EnumSet.of(IN_PROGRESS, CANCELLED),
            COMPLETED, EnumSet.of(CLOSED),
            CLOSED, EnumSet.noneOf(WorkOrderStatus.class),
            CANCELLED, EnumSet.noneOf(WorkOrderStatus.class)
    );

    public boolean canTransitionTo(WorkOrderStatus target) {
        return ALLOWED.getOrDefault(this, Set.of()).contains(target);
    }

    public boolean isTerminal() {
        return this == CLOSED || this == CANCELLED;
    }

    public static WorkOrderStatus fromString(String value) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Status is required");
        }
        return WorkOrderStatus.valueOf(value.trim().toUpperCase());
    }
}
