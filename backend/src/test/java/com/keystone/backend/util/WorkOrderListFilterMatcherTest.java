package com.keystone.backend.util;

import com.keystone.backend.entity.Customer;
import com.keystone.backend.entity.Engineer;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.entity.Site;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class WorkOrderListFilterMatcherTest {

    private ServiceRequest sample() {
        Customer c = new Customer();
        c.setId(1L);
        c.setCompanyName("Acme Corp");
        Site site = new Site();
        site.setId(2L);
        site.setSiteName("Tower A");
        Engineer eng = new Engineer();
        eng.setId(3L);
        eng.setFirstName("Pat");
        eng.setLastName("Lee");

        ServiceRequest sr = new ServiceRequest();
        sr.setId(9L);
        sr.setCode("WO-000009");
        sr.setTitle("Chiller repair");
        sr.setDescription("Roof unit");
        sr.setStatus("ASSIGNED");
        sr.setPriority("HIGH");
        sr.setCustomer(c);
        sr.setSite(site);
        sr.setEngineer(eng);
        return sr;
    }

    @Test
    void matchesSearchAcrossCodeTitleCustomerSiteEngineer() {
        ServiceRequest sr = sample();
        assertTrue(WorkOrderListFilterMatcher.matches(sr, "chiller", null, null, null, null));
        assertTrue(WorkOrderListFilterMatcher.matches(sr, "WO-000009", null, null, null, null));
        assertTrue(WorkOrderListFilterMatcher.matches(sr, "acme", null, null, null, null));
        assertTrue(WorkOrderListFilterMatcher.matches(sr, "tower", null, null, null, null));
        assertTrue(WorkOrderListFilterMatcher.matches(sr, "pat lee", null, null, null, null));
        assertFalse(WorkOrderListFilterMatcher.matches(sr, "xyz-nope", null, null, null, null));
    }

    @Test
    void matchesStatusAndPriorityCaseInsensitive() {
        ServiceRequest sr = sample();
        assertTrue(WorkOrderListFilterMatcher.matches(sr, null, "ASSIGNED", "HIGH", null, null));
        assertTrue(WorkOrderListFilterMatcher.matches(sr, null, "assigned", "high", null, null));
        assertFalse(WorkOrderListFilterMatcher.matches(sr, null, "NEW", null, null, null));
        assertFalse(WorkOrderListFilterMatcher.matches(sr, null, null, "LOW", null, null));
    }

    @Test
    void matchesCustomerAndEngineerIds() {
        ServiceRequest sr = sample();
        assertTrue(WorkOrderListFilterMatcher.matches(sr, null, null, null, 1L, 3L));
        assertFalse(WorkOrderListFilterMatcher.matches(sr, null, null, null, 99L, null));
        assertFalse(WorkOrderListFilterMatcher.matches(sr, null, null, null, null, 99L));
    }
}
