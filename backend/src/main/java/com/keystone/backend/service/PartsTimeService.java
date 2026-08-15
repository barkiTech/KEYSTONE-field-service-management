package com.keystone.backend.service;

import com.keystone.backend.dto.request.PartRequest;
import com.keystone.backend.dto.request.PartUsageRequest;
import com.keystone.backend.dto.request.TimeLogRequest;
import com.keystone.backend.dto.response.PartResponse;

import java.util.List;

public interface PartsTimeService {

    List<PartResponse> listParts();

    PartResponse createPart(PartRequest request);

    PartResponse updatePart(Long id, PartRequest request);

    PartResponse consumePart(Long workOrderId, PartUsageRequest request);

    void logTime(Long workOrderId, TimeLogRequest request);
}
