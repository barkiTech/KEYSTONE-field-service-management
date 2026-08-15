CREATE TABLE IF NOT EXISTS parts (
    id BIGSERIAL PRIMARY KEY,
    sku VARCHAR(100) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    quantity_on_hand INTEGER NOT NULL DEFAULT 0,
    unit_cost NUMERIC(12, 2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS part_usages (
    id BIGSERIAL PRIMARY KEY,
    service_request_id BIGINT NOT NULL,
    part_id BIGINT NOT NULL,
    quantity INTEGER NOT NULL,
    CONSTRAINT fk_part_usage_request
        FOREIGN KEY (service_request_id)
        REFERENCES service_requests(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_part_usage_part
        FOREIGN KEY (part_id)
        REFERENCES parts(id)
);

CREATE TABLE IF NOT EXISTS time_logs (
    id BIGSERIAL PRIMARY KEY,
    service_request_id BIGINT NOT NULL,
    engineer_id BIGINT NOT NULL,
    minutes INTEGER NOT NULL,
    note TEXT,
    logged_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_time_log_request
        FOREIGN KEY (service_request_id)
        REFERENCES service_requests(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_time_log_engineer
        FOREIGN KEY (engineer_id)
        REFERENCES engineers(id)
);

INSERT INTO parts (sku, name, quantity_on_hand, unit_cost)
SELECT 'FLT-001', 'HVAC Air Filter', 50, 12.50
WHERE NOT EXISTS (SELECT 1 FROM parts WHERE sku = 'FLT-001');

INSERT INTO parts (sku, name, quantity_on_hand, unit_cost)
SELECT 'BRK-010', 'Circuit Breaker 20A', 30, 18.00
WHERE NOT EXISTS (SELECT 1 FROM parts WHERE sku = 'BRK-010');

INSERT INTO parts (sku, name, quantity_on_hand, unit_cost)
SELECT 'PIP-025', 'Copper Pipe Fitting', 100, 4.75
WHERE NOT EXISTS (SELECT 1 FROM parts WHERE sku = 'PIP-025');
