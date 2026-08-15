-- SLA at-risk flag and breach-notification idempotency (F7).
-- Brief does not define a numeric at-risk threshold; see README / SlaCalculator.
ALTER TABLE service_requests
    ADD COLUMN IF NOT EXISTS sla_at_risk BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE service_requests
    ADD COLUMN IF NOT EXISTS sla_breach_notified BOOLEAN NOT NULL DEFAULT FALSE;
