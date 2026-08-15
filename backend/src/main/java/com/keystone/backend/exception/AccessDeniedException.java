package com.keystone.backend.exception;

/**
 * Domain-level authorization failure. Mapped to HTTP 403.
 */
public class AccessDeniedException extends RuntimeException {

    public AccessDeniedException(String message) {
        super(message);
    }
}
