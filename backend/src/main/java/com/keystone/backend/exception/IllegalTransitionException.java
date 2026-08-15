package com.keystone.backend.exception;

/**
 * Illegal work-order lifecycle transition. Mapped to HTTP 409.
 */
public class IllegalTransitionException extends RuntimeException {

    public IllegalTransitionException(String message) {
        super(message);
    }
}
