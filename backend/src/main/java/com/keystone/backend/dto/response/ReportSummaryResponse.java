package com.keystone.backend.dto.response;

import java.util.Map;

public class ReportSummaryResponse {

    private Map<String, Long> statusCounts;
    private long overdueCount;
    private long slaBreachCount;
    private Map<String, Long> technicianBreakdown;

    public Map<String, Long> getStatusCounts() {
        return statusCounts;
    }

    public void setStatusCounts(Map<String, Long> statusCounts) {
        this.statusCounts = statusCounts;
    }

    public long getOverdueCount() {
        return overdueCount;
    }

    public void setOverdueCount(long overdueCount) {
        this.overdueCount = overdueCount;
    }

    public long getSlaBreachCount() {
        return slaBreachCount;
    }

    public void setSlaBreachCount(long slaBreachCount) {
        this.slaBreachCount = slaBreachCount;
    }

    public Map<String, Long> getTechnicianBreakdown() {
        return technicianBreakdown;
    }

    public void setTechnicianBreakdown(Map<String, Long> technicianBreakdown) {
        this.technicianBreakdown = technicianBreakdown;
    }
}
