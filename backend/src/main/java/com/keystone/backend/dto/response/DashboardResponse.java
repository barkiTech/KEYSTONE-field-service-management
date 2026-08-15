package com.keystone.backend.dto.response;

public class DashboardResponse {

    private long totalCustomers;
    private long totalServiceRequests;
    private long openRequests;
    private long closedRequests;
    private long overdueCount;
    private long slaBreachCount;
    private long slaAtRiskCount;

    public DashboardResponse() {
    }

    public long getTotalCustomers() {
        return totalCustomers;
    }

    public void setTotalCustomers(long totalCustomers) {
        this.totalCustomers = totalCustomers;
    }

    public long getTotalServiceRequests() {
        return totalServiceRequests;
    }

    public void setTotalServiceRequests(long totalServiceRequests) {
        this.totalServiceRequests = totalServiceRequests;
    }

    public long getOpenRequests() {
        return openRequests;
    }

    public void setOpenRequests(long openRequests) {
        this.openRequests = openRequests;
    }

    public long getClosedRequests() {
        return closedRequests;
    }

    public void setClosedRequests(long closedRequests) {
        this.closedRequests = closedRequests;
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

    public long getSlaAtRiskCount() {
        return slaAtRiskCount;
    }

    public void setSlaAtRiskCount(long slaAtRiskCount) {
        this.slaAtRiskCount = slaAtRiskCount;
    }
}