-- Phase C1: User ownership links for CUSTOMER and TECHNICIAN isolation.
-- CUSTOMER users: customer_id set, engineer_id null
-- TECHNICIAN users: engineer_id set (unique), customer_id null
-- ADMIN / MANAGER: both nullable
-- Dispatcher experience maps to MANAGER role (no DISPATCHER DB role).

ALTER TABLE users
    ADD COLUMN customer_id BIGINT NULL;

ALTER TABLE users
    ADD COLUMN engineer_id BIGINT NULL;

ALTER TABLE users
    ADD CONSTRAINT fk_user_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(id);

ALTER TABLE users
    ADD CONSTRAINT fk_user_engineer
        FOREIGN KEY (engineer_id)
        REFERENCES engineers(id);

-- One engineer maps to at most one technician login
ALTER TABLE users
    ADD CONSTRAINT uq_users_engineer_id UNIQUE (engineer_id);
