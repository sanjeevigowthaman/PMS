-- Default Super Admin user
-- Password is 'admin123' (hashed using bcrypt)
INSERT INTO users (name, email, phone, password, role_name, department, status) 
VALUES ('Super Admin', 'admin@pms.com', '1234567890', '$2a$10$wB5y0l/45i96x/5rCgMyCO69rU8F2pS.aU/fQ9w4w474bKkY1fA/W', 'Super Admin', 'Management', 'active');
