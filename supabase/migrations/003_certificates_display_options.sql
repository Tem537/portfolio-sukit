-- Add display options for certificates images
-- Run this after 002_additional_content_tables.sql

ALTER TABLE certificates
  ADD COLUMN IF NOT EXISTS display_mode TEXT DEFAULT 'contain',
  ADD COLUMN IF NOT EXISTS rotation INTEGER DEFAULT 0;

