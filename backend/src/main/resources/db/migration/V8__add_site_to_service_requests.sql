ALTER TABLE service_requests
ADD COLUMN site_id BIGINT;

ALTER TABLE service_requests
ADD CONSTRAINT fk_service_request_site
FOREIGN KEY (site_id)
REFERENCES sites(id);
