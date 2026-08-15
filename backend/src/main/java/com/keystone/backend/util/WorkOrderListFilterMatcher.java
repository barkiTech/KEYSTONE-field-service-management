package com.keystone.backend.util;

import com.keystone.backend.entity.ServiceRequest;

/**
 * In-memory filter matching used for role-scoped lists that are not loaded via
 * {@link com.keystone.backend.repository.ServiceRequestSpecs} (technician/customer).
 * Criteria mirror the server-side Specification filters.
 */
public final class WorkOrderListFilterMatcher {

    private WorkOrderListFilterMatcher() {
    }

    public static boolean matches(
            ServiceRequest sr,
            String search,
            String status,
            String priority,
            Long customerId,
            Long engineerId) {

        if (customerId != null
                && (sr.getCustomer() == null || !customerId.equals(sr.getCustomer().getId()))) {
            return false;
        }
        if (engineerId != null
                && (sr.getEngineer() == null || !engineerId.equals(sr.getEngineer().getId()))) {
            return false;
        }
        if (status != null && !status.isBlank() && !"All".equalsIgnoreCase(status)) {
            if (sr.getStatus() == null
                    || !sr.getStatus().equalsIgnoreCase(status.trim())) {
                return false;
            }
        }
        if (priority != null && !priority.isBlank() && !"All".equalsIgnoreCase(priority)) {
            if (sr.getPriority() == null
                    || !sr.getPriority().equalsIgnoreCase(priority.trim())) {
                return false;
            }
        }
        if (search != null && !search.isBlank()) {
            String q = search.trim().toLowerCase();
            String title = nullSafe(sr.getTitle());
            String code = nullSafe(sr.getCode());
            String desc = nullSafe(sr.getDescription());
            String customer = sr.getCustomer() != null ? nullSafe(sr.getCustomer().getCompanyName()) : "";
            String site = sr.getSite() != null ? nullSafe(sr.getSite().getSiteName()) : "";
            String engineer = "";
            if (sr.getEngineer() != null) {
                engineer = nullSafe(sr.getEngineer().getFirstName()) + " "
                        + nullSafe(sr.getEngineer().getLastName());
            }
            if (!(title.contains(q) || code.contains(q) || desc.contains(q)
                    || customer.contains(q) || site.contains(q) || engineer.toLowerCase().contains(q))) {
                return false;
            }
        }
        return true;
    }

    private static String nullSafe(String value) {
        return value == null ? "" : value.toLowerCase();
    }
}
