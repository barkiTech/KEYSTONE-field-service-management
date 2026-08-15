package com.keystone.backend.controller;

import com.keystone.backend.dto.request.AssignEngineerRequest;
import com.keystone.backend.dto.request.ServiceRequestRequest;
import com.keystone.backend.dto.request.StatusTransitionRequest;
import com.keystone.backend.dto.request.WorkOrderListFilter;
import com.keystone.backend.dto.response.ServiceRequestResponse;
import com.keystone.backend.dto.response.WorkOrderStatusHistoryResponse;
import com.keystone.backend.service.ServiceRequestService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Official work-order API (/api/work-orders) with /api/service-requests compatibility alias.
 */
@RestController
@RequestMapping({"/api/work-orders", "/api/service-requests"})
public class ServiceRequestController {

    private final ServiceRequestService serviceRequestService;

    public ServiceRequestController(ServiceRequestService serviceRequestService) {
        this.serviceRequestService = serviceRequestService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','CUSTOMER')")
    public ServiceRequestResponse createServiceRequest(
            @Valid @RequestBody ServiceRequestRequest request) {
        return serviceRequestService.createServiceRequest(request);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','TECHNICIAN','CUSTOMER')")
    public Page<ServiceRequestResponse> getAllServiceRequests(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) Long engineerId,
            @PageableDefault(size = 50) Pageable pageable) {
        WorkOrderListFilter filter = new WorkOrderListFilter();
        filter.setSearch(search);
        filter.setStatus(status);
        filter.setPriority(priority);
        filter.setCustomerId(customerId);
        filter.setEngineerId(engineerId);
        return serviceRequestService.getServiceRequests(pageable, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','TECHNICIAN','CUSTOMER')")
    public ServiceRequestResponse getServiceRequestById(@PathVariable Long id) {
        return serviceRequestService.getServiceRequestById(id);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','TECHNICIAN','CUSTOMER')")
    public ServiceRequestResponse updateServiceRequest(
            @PathVariable Long id,
            @Valid @RequestBody ServiceRequestRequest request) {
        return serviceRequestService.updateServiceRequest(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public void deleteServiceRequest(@PathVariable Long id) {
        serviceRequestService.deleteServiceRequest(id);
    }

    @PutMapping("/{id}/assign-engineer")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER')")
    public ServiceRequestResponse assignEngineer(
            @PathVariable Long id,
            @RequestBody AssignEngineerRequest request) {
        return serviceRequestService.assignEngineer(id, request);
    }

    @PostMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','TECHNICIAN')")
    public ServiceRequestResponse transitionStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusTransitionRequest request) {
        return serviceRequestService.transitionStatus(id, request);
    }

    @GetMapping("/{id}/history")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','TECHNICIAN','CUSTOMER')")
    public List<WorkOrderStatusHistoryResponse> getHistory(@PathVariable Long id) {
        return serviceRequestService.getStatusHistory(id);
    }
}
