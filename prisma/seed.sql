-- Users
INSERT INTO "User" (id, email, password, name, role, active, created_at, updated_at)
VALUES 
  ('1', 'admin@ita.gov.jm', '$2b$10$EpRnTzVlqHNP0.fUbXUwSOyuiXe/QLSUG6xNekdHgTGmrpHEfIoxm', 'Admin User', 'ADMIN', true, NOW(), NOW()),
  ('2', 'dao@ita.gov.jm', '$2b$10$EpRnTzVlqHNP0.fUbXUwSOyuiXe/QLSUG6xNekdHgTGmrpHEfIoxm', 'DAO User', 'DAO', true, NOW(), NOW()),
  ('3', 'examiner@ita.gov.jm', '$2b$10$EpRnTzVlqHNP0.fUbXUwSOyuiXe/QLSUG6xNekdHgTGmrpHEfIoxm', 'Examiner User', 'EXAMINER', true, NOW(), NOW()),
  ('4', 'suspension@ita.gov.jm', '$2b$10$EpRnTzVlqHNP0.fUbXUwSOyuiXe/QLSUG6xNekdHgTGmrpHEfIoxm', 'Suspension Officer', 'SUSPENSION_OFFICER', true, NOW(), NOW());

-- Candidates
INSERT INTO "Candidate" (id, email, password, first_name, last_name, date_of_birth, address, phone_number, trn, active, created_at, updated_at)
VALUES 
  ('1', 'john.doe@example.com', '$2b$10$EpRnTzVlqHNP0.fUbXUwSOyuiXe/QLSUG6xNekdHgTGmrpHEfIoxm', 'John', 'Doe', '1990-01-15', '123 Main St, Kingston, Jamaica', '876-555-1234', '123-456-789', true, NOW(), NOW()),
  ('2', 'jane.smith@example.com', '$2b$10$EpRnTzVlqHNP0.fUbXUwSOyuiXe/QLSUG6xNekdHgTGmrpHEfIoxm', 'Jane', 'Smith', '1995-05-20', '456 Oak Ave, Montego Bay, Jamaica', '876-555-5678', '987-654-321', true, NOW(), NOW());

-- Medical Records
INSERT INTO "MedicalRecord" (id, candidate_id, type, issue_date, expiry_date, status, document_path, created_at, updated_at)
VALUES 
  ('1', '1', 'MC1', NOW(), NOW() + INTERVAL '1 year', 'APPROVED', 'medical/john-doe-mc1.pdf', NOW(), NOW()),
  ('2', '2', 'MC2', NOW(), NOW() + INTERVAL '1 year', 'APPROVED', 'medical/jane-smith-mc2.pdf', NOW(), NOW());

-- Documents
INSERT INTO "Document" (id, candidate_id, type, upload_date, status, file_path, verified_by, verified_at, created_at, updated_at)
VALUES 
  ('1', '1', 'ID_CARD', NOW(), 'VERIFIED', 'documents/john-doe-id.pdf', '2', NOW(), NOW(), NOW()),
  ('2', '2', 'ID_CARD', NOW(), 'PENDING', 'documents/jane-smith-id.pdf', NULL, NULL, NOW(), NOW());

-- Licences
INSERT INTO "Licence" (id, candidate_id, licence_number, type, issue_date, expiry_date, status, created_at, updated_at)
VALUES 
  ('1', '1', 'L-12345-B', 'CLASS_B', NOW() - INTERVAL '6 months', NOW() + INTERVAL '3 years', 'ACTIVE', NOW(), NOW()),
  ('2', '2', 'L-67890-A', 'CLASS_A', NOW() - INTERVAL '1 month', NOW() + INTERVAL '3 years', 'ACTIVE', NOW(), NOW());

-- Test Items
INSERT INTO "TestItem" (id, question, options, correct_option, category, difficulty, licence_type, created_at, updated_at)
VALUES 
  ('1', 'What does a red traffic light mean?', ARRAY['Stop', 'Go', 'Slow down', 'Proceed with caution'], 0, 'TRAFFIC_SIGNS', 'EASY', 'ALL', NOW(), NOW()),
  ('2', 'What is the speed limit in a school zone?', ARRAY['30 km/h', '50 km/h', '80 km/h', '100 km/h'], 0, 'SPEED_LIMITS', 'EASY', 'ALL', NOW(), NOW()),
  ('3', 'When approaching a roundabout, you should:', ARRAY['Give way to traffic from the right', 'Always stop before entering', 'Accelerate to merge with traffic', 'Sound your horn to alert other drivers'], 0, 'ROAD_RULES', 'MEDIUM', 'ALL', NOW(), NOW());

-- System Config
INSERT INTO "SystemConfig" (id, key, value, description, created_at, updated_at)
VALUES 
  ('1', 'LICENCE_RULES', '{"PROVISIONAL":{"minAge":17,"prerequisite":null,"medicalType":"MC1","waitingPeriod":0},"CLASS_A":{"minAge":17,"prerequisite":null,"medicalType":"MC1","waitingPeriod":0},"CLASS_B":{"minAge":17,"prerequisite":"PROVISIONAL","medicalType":"MC1","waitingPeriod":180},"CLASS_C":{"minAge":18,"prerequisite":"CLASS_B","medicalType":"MC2","waitingPeriod":0}}', 'Licence issuance and upgrade rules', NOW(), NOW());