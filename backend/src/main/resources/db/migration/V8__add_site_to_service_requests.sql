CREATE TABLE IF NOT EXISTS sites (
    id BIGSERIAL PRIMARY KEY,
    site_name VARCHAR(255) NOT NULL,
    address VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(20),
    customer_id BIGINT NOT NULL,
    CONSTRAINT fk_sites_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(id)
);

ALTER TABLE service_requests
ADD COLUMN site_id BIGINT;

ALTER TABLE service_requests
ADD CONSTRAINT fk_service_request_site
FOREIGN KEY (site_id)
REFERENCES sites(id);
