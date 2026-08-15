-- Official KEYSTONE roles: add DISPATCHER (do not remove existing roles).
INSERT INTO roles (name)
SELECT 'DISPATCHER'
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'DISPATCHER');
