package com.keystone.backend.service;

import com.keystone.backend.dto.request.AssignEngineerRequest;
import com.keystone.backend.dto.request.ServiceRequestRequest;
import com.keystone.backend.dto.request.StatusTransitionRequest;
import com.keystone.backend.dto.request.WorkOrderListFilter;
import com.keystone.backend.dto.response.ServiceRequestResponse;
import com.keystone.backend.dto.response.WorkOrderStatusHistoryResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ServiceRequestService {

    ServiceRequestResponse createServiceRequest(ServiceRequestRequest request);

    List<ServiceRequestResponse> getAllServiceRequests();

    Page<ServiceRequestResponse> getServiceRequests(Pageable pageable);

    Page<ServiceRequestResponse> getServiceRequests(Pageable pageable, WorkOrderListFilter filter);

    ServiceRequestResponse getServiceRequestById(Long id);

    ServiceRequestResponse updateServiceRequest(Long id, ServiceRequestRequest request);

    void deleteServiceRequest(Long id);

    ServiceRequestResponse assignEngineer(Long serviceRequestId, AssignEngineerRequest request);

    ServiceRequestResponse transitionStatus(Long id, StatusTransitionRequest request);

    List<WorkOrderStatusHistoryResponse> getStatusHistory(Long id);
}
