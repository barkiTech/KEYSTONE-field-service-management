package com.keystone.backend.dto.request;

/**
 * Optional list filters for GET /api/work-orders (server-side).
 */
public class WorkOrderListFilter {

    private String search;
    private String status;
    private String priority;
    private Long customerId;
    private Long engineerId;

    public String getSearch() {
        return search;
    }

    public void setSearch(String search) {
        this.search = search;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public Long getEngineerId() {
        return engineerId;
    }

    public void setEngineerId(Long engineerId) {
        this.engineerId = engineerId;
    }

    public boolean isEmpty() {
        return (search == null || search.isBlank())
                && (status == null || status.isBlank() || "All".equalsIgnoreCase(status))
                && (priority == null || priority.isBlank() || "All".equalsIgnoreCase(priority))
                && customerId == null
                && engineerId == null;
    }
}
