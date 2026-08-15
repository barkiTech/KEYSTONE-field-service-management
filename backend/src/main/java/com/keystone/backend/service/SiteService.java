package com.keystone.backend.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.keystone.backend.dto.request.SiteRequest;
import com.keystone.backend.dto.response.SiteResponse;

public interface SiteService {

    SiteResponse createSite(SiteRequest request);

    List<SiteResponse> getAllSites();

    Page<SiteResponse> searchSites(String search, Long customerId, Pageable pageable);

    SiteResponse getSiteById(Long id);

    SiteResponse updateSite(Long id, SiteRequest request);

    void deleteSite(Long id);
}
