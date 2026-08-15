package com.keystone.backend.controller;

import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.exception.ResourceNotFoundException;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.util.Set;
import java.util.UUID;

/**
 * Authenticated file upload with optional work-order linkage and role checks.
 */
@RestController
@RequestMapping("/api/files")
public class FileUploadController {

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
            "jpg", "jpeg", "png", "gif", "webp", "pdf", "txt", "doc", "docx");

    private final ServiceRequestRepository serviceRequestRepository;

    public FileUploadController(ServiceRequestRepository serviceRequestRepository) {
        this.serviceRequestRepository = serviceRequestRepository;
    }

    @PostMapping("/upload")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "workOrderId", required = false) Long workOrderId) {

        try {
            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest().body("Upload failed: empty file");
            }

            if (file.getSize() > 10 * 1024 * 1024) {
                return ResponseEntity.badRequest().body("Upload failed: file exceeds 10MB");
            }

            if (workOrderId != null) {
                assertWorkOrderAccess(workOrderId);
            }

            String uploadPath = System.getProperty("user.dir") + File.separator + "uploads";
            File uploadDir = new File(uploadPath);
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }

            String original = file.getOriginalFilename();
            if (original == null || original.isBlank()) {
                return ResponseEntity.badRequest().body("Upload failed: missing filename");
            }

            original = new File(original).getName();
            String ext = "";
            int dot = original.lastIndexOf('.');
            if (dot >= 0) {
                ext = original.substring(dot + 1).toLowerCase();
            }
            if (!ext.isBlank() && !ALLOWED_EXTENSIONS.contains(ext)) {
                return ResponseEntity.badRequest().body("Upload failed: file type not allowed");
            }

            String storedName = UUID.randomUUID() + (ext.isBlank() ? "" : "." + ext);
            if (workOrderId != null) {
                storedName = "wo-" + workOrderId + "-" + storedName;
            }

            File destination = new File(uploadDir, storedName);
            file.transferTo(destination);

            return ResponseEntity.ok("File uploaded successfully: " + storedName);

        } catch (AccessDeniedException | ResourceNotFoundException ex) {
            throw ex;
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Upload failed: " + e.getMessage());
        }
    }

    private void assertWorkOrderAccess(Long workOrderId) {
        UserPrincipal user = SecurityUtils.currentUser();
        if (user.isOperationalStaff()) {
            if (!serviceRequestRepository.existsById(workOrderId)) {
                throw new ResourceNotFoundException("Work order not found");
            }
            return;
        }
        if (user.isTechnician()) {
            serviceRequestRepository.findByIdAndEngineerId(workOrderId, user.getEngineerId())
                    .orElseThrow(() -> new AccessDeniedException("Access denied"));
            return;
        }
        if (user.isCustomer()) {
            serviceRequestRepository.findByIdAndCustomerId(workOrderId, user.getCustomerId())
                    .orElseThrow(() -> new AccessDeniedException("Access denied"));
            return;
        }
        throw new AccessDeniedException("Access denied");
    }
}
