-- ============================================================
--  Rama Travels Rwanda – PostgreSQL Schema
--  Run:  node src/db/migrate.js
-- ============================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── ENUM types ──────────────────────────────────────────────
CREATE TYPE user_role      AS ENUM ('client', 'staff', 'admin');
CREATE TYPE user_status    AS ENUM ('pending', 'active', 'suspended');
CREATE TYPE service_type   AS ENUM ('study_visa', 'work_visa', 'tourist_visa', 'tours', 'flight', 'other');
CREATE TYPE app_status     AS ENUM ('draft', 'submitted', 'in_review', 'approved', 'rejected', 'cancelled');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled', 'completed');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'refunded', 'failed');

-- ── USERS ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id                  UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name          VARCHAR(80) NOT NULL,
  last_name           VARCHAR(80) NOT NULL,
  email               VARCHAR(255) NOT NULL UNIQUE,
  phone               VARCHAR(30),
  nationality         VARCHAR(5),
  country_of_residence VARCHAR(5),
  service_interest    service_type,
  password_hash       TEXT        NOT NULL,
  role                user_role   NOT NULL DEFAULT 'client',
  status              user_status NOT NULL DEFAULT 'pending',
  email_verified      BOOLEAN     NOT NULL DEFAULT FALSE,
  email_verify_token  TEXT,
  email_verify_expiry TIMESTAMPTZ,
  reset_token         TEXT,
  reset_token_expiry  TIMESTAMPTZ,
  refresh_token       TEXT,
  last_login          TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email  ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role   ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);

-- ── VISA APPLICATIONS ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS visa_applications (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_type    service_type NOT NULL,
  destination     VARCHAR(100) NOT NULL,
  travel_date     DATE,
  notes           TEXT,
  status          app_status  NOT NULL DEFAULT 'draft',
  assigned_to     UUID        REFERENCES users(id) ON DELETE SET NULL,  -- staff member
  admin_notes     TEXT,
  submitted_at    TIMESTAMPTZ,
  resolved_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_visa_apps_user   ON visa_applications(user_id);
CREATE INDEX IF NOT EXISTS idx_visa_apps_status ON visa_applications(status);
CREATE INDEX IF NOT EXISTS idx_visa_apps_type   ON visa_applications(service_type);

-- ── APPLICATION DOCUMENTS ────────────────────────────────────
CREATE TABLE IF NOT EXISTS application_documents (
  id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID        NOT NULL REFERENCES visa_applications(id) ON DELETE CASCADE,
  document_type  VARCHAR(100) NOT NULL,   -- e.g. "passport", "bank_statement"
  file_name      VARCHAR(255) NOT NULL,
  file_url       TEXT        NOT NULL,
  uploaded_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── TOUR BOOKINGS ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tour_bookings (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tour_name     VARCHAR(200) NOT NULL,
  tour_category VARCHAR(80),              -- rwanda, africa, europe, asia
  travel_date   DATE        NOT NULL,
  num_travelers INTEGER     NOT NULL DEFAULT 1,
  special_requests TEXT,
  status        booking_status NOT NULL DEFAULT 'pending',
  total_price   NUMERIC(10,2),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── FLIGHT BOOKINGS ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS flight_bookings (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  origin           VARCHAR(100) NOT NULL,
  destination      VARCHAR(100) NOT NULL,
  departure_date   DATE        NOT NULL,
  return_date      DATE,
  passengers       INTEGER     NOT NULL DEFAULT 1,
  cabin_class      VARCHAR(30) NOT NULL DEFAULT 'economy',
  special_requests TEXT,
  status           booking_status NOT NULL DEFAULT 'pending',
  total_price      NUMERIC(10,2),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── PAYMENTS ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS payments (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reference_type   VARCHAR(50) NOT NULL,  -- 'visa_application' | 'tour_booking' | 'flight_booking'
  reference_id     UUID        NOT NULL,
  amount           NUMERIC(10,2) NOT NULL,
  currency         VARCHAR(10) NOT NULL DEFAULT 'USD',
  payment_method   VARCHAR(50),           -- 'card', 'momo', 'bank_transfer'
  transaction_id   VARCHAR(200),
  status           payment_status NOT NULL DEFAULT 'pending',
  paid_at          TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payments_user ON payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_ref  ON payments(reference_id);

-- ── CONTACT MESSAGES ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_messages (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(160) NOT NULL,
  email       VARCHAR(255) NOT NULL,
  phone       VARCHAR(30),
  subject     VARCHAR(255),
  message     TEXT        NOT NULL,
  service_type service_type,
  is_read     BOOLEAN     NOT NULL DEFAULT FALSE,
  replied_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── NOTIFICATIONS ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title      VARCHAR(255) NOT NULL,
  body       TEXT        NOT NULL,
  type       VARCHAR(50),              -- 'visa_update', 'booking_confirmed', etc.
  is_read    BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifs_user ON notifications(user_id, is_read);

-- ── NEWSLETTER SUBSCRIBERS ───────────────────────────────────
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  email           VARCHAR(255) NOT NULL UNIQUE,
  status          VARCHAR(20) NOT NULL DEFAULT 'active',   -- active, unsubscribed
  confirm_token   TEXT,
  confirmed_at    TIMESTAMPTZ,
  unsubscribed_at TIMESTAMPTZ,
  subscribed_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_newsletter_email  ON newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_status ON newsletter_subscribers(status);

-- ── Auto-update updated_at ────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['users','visa_applications','tour_bookings','flight_bookings']
  LOOP
    EXECUTE format('
      DROP TRIGGER IF EXISTS trg_%I_updated_at ON %I;
      CREATE TRIGGER trg_%I_updated_at
        BEFORE UPDATE ON %I
        FOR EACH ROW EXECUTE FUNCTION update_updated_at();
    ', t, t, t, t);
  END LOOP;
END;
$$;

-- ── CLIENT REVIEWS / TESTIMONIALS ────────────────────────────
CREATE TABLE IF NOT EXISTS reviews (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name         VARCHAR(120) NOT NULL,
  email        VARCHAR(255),
  service_type VARCHAR(50),             -- 'study_visa', 'work_visa', 'tours', etc.
  destination  VARCHAR(120),            -- e.g. "University of Toronto, Canada"
  rating       SMALLINT    NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  quote        TEXT        NOT NULL,
  is_approved  BOOLEAN     NOT NULL DEFAULT FALSE,
  is_featured  BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_approved ON reviews(is_approved, is_featured);

-- ── SEED DEFAULT TESTIMONIALS ────────────────────────────────
INSERT INTO reviews (name, service_type, destination, rating, quote, is_approved, is_featured) VALUES
('Jean Paul Nkurunziza', 'study_visa', 'University of Toronto, Canada', 5,
 'Rama Travels made my dream of studying in Canada a reality. Their guidance throughout the entire visa and admission process was absolutely exceptional. I''m now studying at the University of Toronto!',
 TRUE, TRUE),
('Claudine Mukamana', 'tourist_visa', 'Schengen Area, Europe', 5,
 'I was nervous about my first Schengen visa application. The team prepared all my documents perfectly and coached me before the interview. Got approved first try — couldn''t believe it!',
 TRUE, TRUE),
('Eric Habimana', 'work_visa', 'Berlin, Germany', 5,
 'Within 3 months of joining Rama Travels'' work abroad program, I had a signed contract with a German company. They handled everything from job matching to relocation support.',
 TRUE, TRUE),
('Aline Uwase', 'tours', 'Dubai & Abu Dhabi, UAE', 5,
 'Our family trip to Dubai was perfect from start to finish. Hotel, transfers, activities — all perfectly organised. Will definitely book our next trip through Rama Travels again!',
 TRUE, TRUE),
('Patrick Bizimana', 'study_visa', 'University of Melbourne, Australia', 5,
 'The scholarship guidance alone was worth every franc. Rama Travels found me a partial scholarship I didn''t even know existed. Now studying engineering in Melbourne!',
 TRUE, TRUE),
('Marie Claire Ingabire', 'work_visa', 'London, United Kingdom', 5,
 'Professional, honest, and genuinely caring. My UK skilled worker visa was approved in 3 weeks. Rama Travels'' knowledge of immigration requirements is unmatched.',
 TRUE, TRUE)
ON CONFLICT DO NOTHING;

-- ── TOURS (admin-managed) ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS tours (
  id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  title       VARCHAR(200) NOT NULL,
  category    VARCHAR(60)  NOT NULL,           -- 'rwanda','africa','europe','asia','middle_east'
  description TEXT,
  duration    VARCHAR(40),                     -- e.g. '3 Days'
  max_people  VARCHAR(30),                     -- e.g. 'Max 8 People'
  location    VARCHAR(120),                    -- e.g. 'Volcanoes NP'
  price       NUMERIC(10,2) NOT NULL,
  price_note  VARCHAR(60)  NOT NULL DEFAULT 'per person',
  image_url   TEXT,
  badge       VARCHAR(40),                     -- 'Best Seller', 'Popular', 'Premium'
  includes    JSONB,                           -- array of included items
  highlights  JSONB,                           -- array of highlight bullets
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order  INT     NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tours_category ON tours(category, is_active);
CREATE INDEX IF NOT EXISTS idx_tours_featured ON tours(is_featured, is_active);

-- ── SEED DEFAULT TOURS ────────────────────────────────────────
INSERT INTO tours (title, category, description, duration, max_people, location, price, price_note, image_url, badge, is_featured, sort_order) VALUES
('Rwanda Gorilla Trekking', 'rwanda', 'An extraordinary encounter with mountain gorillas in their natural habitat. Includes guided trekking, accommodation, and all meals in Volcanoes National Park.', '3 Days', 'Max 8 People', 'Volcanoes NP', 1850.00, '/ person', 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=82', 'Best Seller', TRUE, 1),
('Kigali Cultural Experience', 'rwanda', 'Immerse yourself in Rwanda''s vibrant culture, history, and stunning landscapes. Visit genocide memorials, traditional villages, and local markets.', '5 Days', 'Max 15 People', 'Kigali & Beyond', 950.00, '/ person', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=82', 'Popular', TRUE, 2),
('Akagera Wildlife Safari', 'rwanda', 'Experience the Big Five in Rwanda''s premier savannah national park. Game drives, boat safaris, and luxury tented camp accommodation included.', '4 Days', 'Max 12 People', 'Akagera NP', 1200.00, '/ person', 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=82', 'Wildlife', TRUE, 3),
('Europe Grand Tour', 'europe', 'Experience the best of Europe — Paris, Rome, Amsterdam, Barcelona and Prague. Includes flights, 4-star hotels, guided tours, and all major entrance fees.', '15 Days', 'Max 20 People', '5 Countries', 3500.00, '/ person', 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=82', 'Premium', TRUE, 4),
('Kenya Maasai Mara Safari', 'africa', 'Witness the Great Migration and explore Kenya''s iconic savannah. Luxury lodge accommodation, daily game drives, and bush dinners under the stars.', '7 Days', 'Max 10 People', 'Nairobi & Mara', 2800.00, '/ person', 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=82', 'Luxury', TRUE, 5),
('Dubai & UAE Discovery', 'asia', 'Experience the glamour of Dubai — Burj Khalifa, desert safaris, gold souk, and Abu Dhabi''s Sheikh Zayed Mosque. Luxury hotels and full-board meals.', '8 Days', 'Max 20 People', 'Dubai & Abu Dhabi', 2200.00, '/ person', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=82', 'Exotic', TRUE, 6),
('Zanzibar Island Escape', 'africa', 'Unwind on pristine white-sand beaches, explore historic Stone Town, and enjoy spice farm tours on Tanzania''s iconic island paradise.', '6 Days', 'Max 16 People', 'Stone Town & Beaches', 1650.00, '/ person', 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1200&q=82', 'Relaxation', FALSE, 7)
ON CONFLICT DO NOTHING;

-- ── OPPORTUNITIES (jobs & scholarships, admin-managed) ────────
CREATE TABLE IF NOT EXISTS opportunities (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  type            VARCHAR(30) NOT NULL,         -- 'job', 'scholarship'
  title           VARCHAR(200) NOT NULL,
  country         VARCHAR(100) NOT NULL,
  organization    VARCHAR(200),
  deadline        DATE,
  description     TEXT,
  requirements    TEXT,
  benefits        TEXT,
  application_url TEXT,
  is_featured     BOOLEAN     NOT NULL DEFAULT FALSE,
  is_active       BOOLEAN     NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_opps_type    ON opportunities(type, is_active);
CREATE INDEX IF NOT EXISTS idx_opps_country ON opportunities(country, is_active);

-- ── SEED DEFAULT OPPORTUNITIES ────────────────────────────────
INSERT INTO opportunities (type, title, country, organization, description, requirements, benefits, is_featured) VALUES
('scholarship', 'DAAD Scholarships for Development', 'Germany', 'German Academic Exchange Service (DAAD)', 'Full scholarships for postgraduate study in Germany for students from developing countries.', 'Bachelor''s degree, 2+ years work experience, English/German proficiency', 'Full tuition, monthly stipend €934, travel allowance, health insurance', TRUE),
('scholarship', 'Chevening Scholarship', 'United Kingdom', 'UK Foreign Commonwealth & Development Office', 'UK government''s global scholarship programme — fully-funded master''s degrees at top UK universities.', 'Bachelor''s degree, 2+ years work experience, English IELTS 6.5+', 'Full tuition, living allowance, flights, visa costs covered', TRUE),
('scholarship', 'Eiffel Excellence Scholarship', 'France', 'French Ministry for Europe and Foreign Affairs', 'Scholarships for high-achieving international students for master''s and PhD programs in France.', 'Excellent academic record, under 30 years old for master''s', 'Monthly allowance €1,181–1,400, one-way ticket, health insurance', FALSE),
('scholarship', 'CSC Scholarship (China)', 'China', 'Chinese Scholarship Council', 'Full Chinese government scholarships for bachelor, master and doctoral programs at Chinese universities.', 'High school or bachelor diploma, under 35 years old, good health', 'Tuition waiver, accommodation, monthly stipend, medical insurance', TRUE),
('job', 'Skilled Nurse Placement — Germany', 'Germany', 'German Healthcare Recruitment Network', 'Placement programme for registered nurses in German hospitals and care facilities.', 'Registered nurse diploma, German B1 language, 2+ years experience', 'Competitive salary €2,500–3,800/month, accommodation support, work permit sponsorship', TRUE),
('job', 'IT Engineer Opportunities — Canada', 'Canada', 'Canadian Tech Employers Network', 'Full-time software engineering and IT positions at Canadian companies with work permit support.', 'Computer science degree or equivalent, 3+ years experience, English proficiency', 'Salary CAD 70,000–120,000/year, employer-sponsored work permit, relocation support', TRUE),
('job', 'Hospitality & F&B Positions — UAE', 'United Arab Emirates', 'Dubai Hospitality Group', 'Multiple openings in hotels, restaurants and resorts across Dubai and Abu Dhabi.', 'Hospitality diploma or 2+ years experience, basic English', 'Salary AED 3,000–6,000/month, visa + accommodation provided, return ticket', FALSE)
ON CONFLICT DO NOTHING;
