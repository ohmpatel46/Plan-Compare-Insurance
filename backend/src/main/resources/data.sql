-- Seed data for PlanCompare demo

-- Insert Drugs (with conflict handling for idempotent inserts)
INSERT INTO drugs (name, ndc, therapeutic_class) VALUES
('Lisinopril 10mg', '68180-1234-01', 'ACE Inhibitor'),
('Metformin 500mg', '68180-5678-01', 'Antidiabetic'),
('Atorvastatin 20mg', '68180-9012-01', 'Statin'),
('Amlodipine 5mg', '68180-3456-01', 'Calcium Channel Blocker'),
('Omeprazole 20mg', '68180-7890-01', 'PPI'),
('Levothyroxine 50mcg', '68180-2468-01', 'Thyroid Hormone'),
('Albuterol Inhaler', '68180-1357-01', 'Bronchodilator'),
('Sertraline 50mg', '68180-3691-01', 'SSRI'),
('Warfarin 5mg', '68180-4826-01', 'Anticoagulant'),
('Furosemide 40mg', '68180-5927-01', 'Diuretic')
ON CONFLICT (name) DO NOTHING;

-- Insert Plans (with conflict handling for idempotent inserts)
INSERT INTO plans (name, carrier, plan_type, description) VALUES
('BlueCross Basic HMO', 'BlueCross', 'HMO', 'Basic HMO plan with standard formulary coverage'),
('BlueCross Premium PPO', 'BlueCross', 'PPO', 'Premium PPO plan with expanded formulary'),
('Aetna Standard', 'Aetna', 'PPO', 'Standard PPO plan from Aetna'),
('Aetna Value HMO', 'Aetna', 'HMO', 'Value-oriented HMO plan'),
('Cigna HDHP', 'Cigna', 'HDHP', 'High-deductible health plan')
ON CONFLICT (name) DO NOTHING;

-- Insert Formulary Entries for BlueCross Basic HMO (Plan 1) - Balanced Plan
-- 90% coverage, moderate copays, some PA/ST requirements
INSERT INTO formulary_entries (plan_id, drug_id, tier, copay, coinsurance, prior_authorization, step_therapy, covered) VALUES
(1, 1, 1, 15.00, NULL, false, false, true),  -- Lisinopril
(1, 2, 1, 15.00, NULL, false, false, true),  -- Metformin
(1, 3, 2, 30.00, NULL, false, false, true),  -- Atorvastatin
(1, 4, 1, 15.00, NULL, false, false, true),  -- Amlodipine
(1, 5, 2, 30.00, NULL, false, false, true),  -- Omeprazole
(1, 6, 1, 15.00, NULL, false, false, true),  -- Levothyroxine
(1, 7, 3, 60.00, NULL, true, false, true),   -- Albuterol (PA required)
(1, 8, 2, 30.00, NULL, false, true, true),   -- Sertraline (ST required)
(1, 9, 3, 60.00, NULL, true, false, true),    -- Warfarin (PA required)
(1, 10, 1, 15.00, NULL, false, false, true) -- Furosemide
ON CONFLICT (plan_id, drug_id) DO NOTHING;

-- Insert Formulary Entries for BlueCross Premium PPO (Plan 2) - Premium Plan
-- 100% coverage, lowest copays, NO PA/ST restrictions (best access)
INSERT INTO formulary_entries (plan_id, drug_id, tier, copay, coinsurance, prior_authorization, step_therapy, covered) VALUES
(2, 1, 1, 10.00, NULL, false, false, true),  -- Lisinopril
(2, 2, 1, 10.00, NULL, false, false, true),   -- Metformin
(2, 3, 1, 10.00, NULL, false, false, true),   -- Atorvastatin (Tier 1 - better than others)
(2, 4, 1, 10.00, NULL, false, false, true),   -- Amlodipine
(2, 5, 1, 10.00, NULL, false, false, true),   -- Omeprazole (Tier 1 - better than others)
(2, 6, 1, 10.00, NULL, false, false, true),   -- Levothyroxine
(2, 7, 2, 20.00, NULL, false, false, true),  -- Albuterol (NO PA - better than others)
(2, 8, 1, 10.00, NULL, false, false, true),   -- Sertraline (NO ST - better than others)
(2, 9, 2, 20.00, NULL, false, false, true),   -- Warfarin (NO PA - better than others)
(2, 10, 1, 10.00, NULL, false, false, true) -- Furosemide
ON CONFLICT (plan_id, drug_id) DO NOTHING;

-- Insert Formulary Entries for Aetna Standard (Plan 3) - Standard Plan
-- 80% coverage, higher copays, more PA/ST requirements
INSERT INTO formulary_entries (plan_id, drug_id, tier, copay, coinsurance, prior_authorization, step_therapy, covered) VALUES
(3, 1, 1, 20.00, NULL, false, false, true),   -- Lisinopril
(3, 2, 1, 20.00, NULL, false, false, true),   -- Metformin
(3, 3, 3, 50.00, NULL, false, false, true),   -- Atorvastatin (Tier 3 - worse than others)
(3, 4, 1, 20.00, NULL, false, false, true),  -- Amlodipine
(3, 5, 3, 50.00, NULL, false, false, true),  -- Omeprazole (Tier 3 - worse than others)
(3, 6, 1, 20.00, NULL, false, false, true),  -- Levothyroxine
(3, 7, 4, 80.00, NULL, true, true, true),    -- Albuterol (PA + ST required)
(3, 8, 2, 40.00, NULL, false, true, true),     -- Sertraline (ST required)
(3, 9, 4, 80.00, NULL, true, true, true),     -- Warfarin (PA + ST required)
(3, 10, 1, 20.00, NULL, false, false, true) -- Furosemide
ON CONFLICT (plan_id, drug_id) DO NOTHING;

-- Insert Formulary Entries for Aetna Value HMO (Plan 4) - Budget Plan
-- 70% coverage (3 drugs NOT covered), highest copays, most restrictions
INSERT INTO formulary_entries (plan_id, drug_id, tier, copay, coinsurance, prior_authorization, step_therapy, covered) VALUES
(4, 1, 1, 25.00, NULL, false, false, true),  -- Lisinopril
(4, 2, 1, 25.00, NULL, false, false, true),  -- Metformin
(4, 3, 3, 60.00, NULL, false, false, true),  -- Atorvastatin
(4, 4, 1, 25.00, NULL, false, false, true),  -- Amlodipine
(4, 5, 3, 60.00, NULL, false, false, true),  -- Omeprazole
(4, 6, 1, 25.00, NULL, false, false, true),  -- Levothyroxine
(4, 7, 99, NULL, NULL, false, false, false), -- Albuterol NOT COVERED (tier 99 = not covered)
(4, 8, 99, NULL, NULL, false, false, false),  -- Sertraline NOT COVERED (tier 99 = not covered)
(4, 9, 99, NULL, NULL, false, false, false), -- Warfarin NOT COVERED (tier 99 = not covered)
(4, 10, 1, 25.00, NULL, false, false, true) -- Furosemide
ON CONFLICT (plan_id, drug_id) DO NOTHING;

-- Insert Formulary Entries for Cigna HDHP (Plan 5) - High Deductible Plan
-- 80% coverage (2 drugs NOT covered), coinsurance-based, some PA/ST
INSERT INTO formulary_entries (plan_id, drug_id, tier, copay, coinsurance, prior_authorization, step_therapy, covered) VALUES
(5, 1, 1, NULL, 0.15, false, false, true),   -- Lisinopril (15% coinsurance)
(5, 2, 1, NULL, 0.15, false, false, true),   -- Metformin (15% coinsurance)
(5, 3, 2, NULL, 0.25, false, false, true),   -- Atorvastatin (25% coinsurance)
(5, 4, 1, NULL, 0.15, false, false, true),   -- Amlodipine (15% coinsurance)
(5, 5, 2, NULL, 0.25, false, false, true),   -- Omeprazole (25% coinsurance)
(5, 6, 1, NULL, 0.15, false, false, true),   -- Levothyroxine (15% coinsurance)
(5, 7, 99, NULL, NULL, false, false, false), -- Albuterol NOT COVERED (tier 99 = not covered)
(5, 8, 2, NULL, 0.25, false, true, true),     -- Sertraline (25% coinsurance, ST)
(5, 9, 99, NULL, NULL, false, false, false), -- Warfarin NOT COVERED (tier 99 = not covered)
(5, 10, 1, NULL, 0.15, false, false, true) -- Furosemide (15% coinsurance)
ON CONFLICT (plan_id, drug_id) DO NOTHING;

