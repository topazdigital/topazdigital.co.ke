-- Upgrade: application details and uploaded files
ALTER TABLE applications
  ADD COLUMN customer_email VARCHAR(191) NULL AFTER customer_phone,
  ADD COLUMN details LONGTEXT NULL AFTER notes,
  ADD COLUMN files LONGTEXT NULL AFTER details;