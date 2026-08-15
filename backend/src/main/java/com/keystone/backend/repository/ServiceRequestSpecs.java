package com.keystone.backend.repository;

import com.keystone.backend.entity.ServiceRequest;
import org.springframework.data.jpa.domain.Specification;

/**
 * Server-side work-order filters (brief §10 / F3 list: filterable + paginated).
 */
public final class ServiceRequestSpecs {

    private ServiceRequestSpecs() {
    }

    public static Specification<ServiceRequest> withFilters(
            String search,
            String status,
            String priority,
            Long customerId,
            Long engineerId) {

        return Specification
                .where(hasSearch(search))
                .and(hasStatus(status))
                .and(hasPriority(priority))
                .and(hasCustomerId(customerId))
                .and(hasEngineerId(engineerId));
    }

    public static Specification<ServiceRequest> hasSearch(String search) {
        return (root, query, cb) -> {
            if (search == null || search.isBlank()) {
                return cb.conjunction();
            }
            String pattern = "%" + search.trim().toLowerCase() + "%";
            var customerJoin = root.join("customer");
            var siteJoin = root.join("site", jakarta.persistence.criteria.JoinType.LEFT);
            var engineerJoin = root.join("engineer", jakarta.persistence.criteria.JoinType.LEFT);
            return cb.or(
                    cb.like(cb.lower(root.get("title")), pattern),
                    cb.like(cb.lower(root.get("code")), pattern),
                    cb.like(cb.lower(root.get("description")), pattern),
                    cb.like(cb.lower(customerJoin.get("companyName")), pattern),
                    cb.like(cb.lower(siteJoin.get("siteName")), pattern),
                    cb.like(cb.lower(cb.concat(
                            cb.concat(engineerJoin.get("firstName"), " "),
                            engineerJoin.get("lastName"))), pattern)
            );
        };
    }

    public static Specification<ServiceRequest> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank() || "All".equalsIgnoreCase(status)) {
                return cb.conjunction();
            }
            return cb.equal(cb.upper(root.get("status")), status.trim().toUpperCase());
        };
    }

    public static Specification<ServiceRequest> hasPriority(String priority) {
        return (root, query, cb) -> {
            if (priority == null || priority.isBlank() || "All".equalsIgnoreCase(priority)) {
                return cb.conjunction();
            }
            return cb.equal(cb.upper(root.get("priority")), priority.trim().toUpperCase());
        };
    }

    public static Specification<ServiceRequest> hasCustomerId(Long customerId) {
        return (root, query, cb) -> {
            if (customerId == null) {
                return cb.conjunction();
            }
            return cb.equal(root.get("customer").get("id"), customerId);
        };
    }

    public static Specification<ServiceRequest> hasEngineerId(Long engineerId) {
        return (root, query, cb) -> {
            if (engineerId == null) {
                return cb.conjunction();
            }
            return cb.equal(root.get("engineer").get("id"), engineerId);
        };
    }
}
