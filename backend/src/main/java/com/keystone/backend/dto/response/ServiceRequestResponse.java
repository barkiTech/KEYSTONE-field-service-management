package com.keystone.backend.dto.response;

import java.math.BigDecimal;
import java.time.Instant;

public class ServiceRequestResponse {

    private Long id;
    private String code;
    private String title;
    private String description;
    private String priority;
    private String status;
    private Instant slaDueAt;
    private boolean slaBreached;
    private boolean slaAtRisk;
    private boolean overdue;
    private BigDecimal totalPartsCost;
    private long totalLabourMinutes;

    private Long customerId;
    private String customerName;

    private Long siteId;
    private String siteName;

    private Long engineerId;
    private String engineerName;

    public ServiceRequestResponse() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Instant getSlaDueAt() {
        return slaDueAt;
    }

    public void setSlaDueAt(Instant slaDueAt) {
        this.slaDueAt = slaDueAt;
    }

    public boolean isSlaBreached() {
        return slaBreached;
    }

    public void setSlaBreached(boolean slaBreached) {
        this.slaBreached = slaBreached;
    }

    public boolean isOverdue() {
        return overdue;
    }

    public void setOverdue(boolean overdue) {
        this.overdue = overdue;
    }

    public boolean isSlaAtRisk() {
        return slaAtRisk;
    }

    public void setSlaAtRisk(boolean slaAtRisk) {
        this.slaAtRisk = slaAtRisk;
    }

    public BigDecimal getTotalPartsCost() {
        return totalPartsCost;
    }

    public void setTotalPartsCost(BigDecimal totalPartsCost) {
        this.totalPartsCost = totalPartsCost;
    }

    public long getTotalLabourMinutes() {
        return totalLabourMinutes;
    }

    public void setTotalLabourMinutes(long totalLabourMinutes) {
        this.totalLabourMinutes = totalLabourMinutes;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public Long getSiteId() {
        return siteId;
    }

    public void setSiteId(Long siteId) {
        this.siteId = siteId;
    }

    public String getSiteName() {
        return siteName;
    }

    public void setSiteName(String siteName) {
        this.siteName = siteName;
    }

    public Long getEngineerId() {
        return engineerId;
    }

    public void setEngineerId(Long engineerId) {
        this.engineerId = engineerId;
    }

    public String getEngineerName() {
        return engineerName;
    }

    public void setEngineerName(String engineerName) {
        this.engineerName = engineerName;
    }
}
