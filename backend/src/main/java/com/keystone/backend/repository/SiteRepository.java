package com.keystone.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.keystone.backend.entity.Site;

@Repository
public interface SiteRepository extends JpaRepository<Site, Long> {

    List<Site> findByCustomerId(Long customerId);

    Optional<Site> findByIdAndCustomerId(Long id, Long customerId);

    @Query("""
            SELECT s FROM Site s
            WHERE (:customerId IS NULL OR s.customer.id = :customerId)
              AND (:search IS NULL OR :search = '' OR
                   LOWER(s.siteName) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(COALESCE(s.address, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(COALESCE(s.city, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(COALESCE(s.state, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(COALESCE(s.pincode, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(s.customer.companyName) LIKE LOWER(CONCAT('%', :search, '%')))
            """)
    Page<Site> search(
            @Param("search") String search,
            @Param("customerId") Long customerId,
            Pageable pageable);

    @Query("""
            SELECT s FROM Site s
            WHERE s.customer.id = :customerId
              AND (:search IS NULL OR :search = '' OR
                   LOWER(s.siteName) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(COALESCE(s.address, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(COALESCE(s.city, '')) LIKE LOWER(CONCAT('%', :search, '%')))
            """)
    Page<Site> searchForCustomer(
            @Param("customerId") Long customerId,
            @Param("search") String search,
            Pageable pageable);
}
