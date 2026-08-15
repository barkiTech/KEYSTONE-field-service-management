-- Work-order lifecycle fields on service_requests (official WorkOrder).
ALTER TABLE service_requests
    ADD COLUMN IF NOT EXISTS code VARCHAR(32);

ALTER TABLE service_requests
    ADD COLUMN IF NOT EXISTS sla_due_at TIMESTAMP;

ALTER TABLE service_requests
    ADD COLUMN IF NOT EXISTS sla_breached BOOLEAN NOT NULL DEFAULT FALSE;

-- Unique code when present
CREATE UNIQUE INDEX IF NOT EXISTS uq_service_requests_code
    ON service_requests (code)
    WHERE code IS NOT NULL;

-- Normalize legacy UI statuses to official lifecycle values
UPDATE service_requests SET status = 'NEW' WHERE status IN ('Pending', 'OPEN', 'Open');
UPDATE service_requests SET status = 'IN_PROGRESS' WHERE status IN ('In Progress', 'IN PROGRESS');
UPDATE service_requests SET status = 'COMPLETED' WHERE status IN ('Completed');
UPDATE service_requests SET status = 'CLOSED' WHERE status IN ('CLOSED', 'Closed');
UPDATE service_requests SET status = 'CANCELLED' WHERE status IN ('Cancelled', 'CANCELLED');
UPDATE service_requests SET status = 'ON_HOLD' WHERE status IN ('On Hold', 'ON HOLD', 'Hold');
UPDATE service_requests SET status = 'ASSIGNED' WHERE status IN ('Assigned');
UPDATE service_requests SET status = 'NEW' WHERE status IS NULL OR status = '';

-- Backfill codes for existing rows
UPDATE service_requests
SET code = 'WO-' || LPAD(id::text, 6, '0')
WHERE code IS NULL;
