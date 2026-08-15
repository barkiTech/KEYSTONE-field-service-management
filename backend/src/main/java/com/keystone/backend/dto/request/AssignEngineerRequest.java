package com.keystone.backend.dto.request;

public class AssignEngineerRequest {

    private Long engineerId;

    public AssignEngineerRequest() {
    }

    public Long getEngineerId() {
        return engineerId;
    }

    public void setEngineerId(Long engineerId) {
        this.engineerId = engineerId;
    }
}