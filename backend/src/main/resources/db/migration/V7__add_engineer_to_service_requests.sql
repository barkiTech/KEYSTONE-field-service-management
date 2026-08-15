ALTER TABLE service_requests
ADD COLUMN engineer_id BIGINT;

ALTER TABLE service_requests
ADD CONSTRAINT fk_service_request_engineer
FOREIGN KEY (engineer_id)
REFERENCES engineers(id);