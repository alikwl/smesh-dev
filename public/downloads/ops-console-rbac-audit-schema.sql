-- Smesh.dev — Starter Internal Ops Console Schema (PostgreSQL)
-- Companion SQL for: https://smesh.dev/blog/internal-ops-console-what-to-replace-first/
-- Pure portable PostgreSQL. Enforces strict roles, indexed daily queue, and immutable audit trail.

CREATE TABLE IF NOT EXISTS orgs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id       UUID NOT NULL REFERENCES orgs(id) ON DELETE RESTRICT,
  email        TEXT NOT NULL UNIQUE,
  full_name    TEXT NOT NULL,
  role         TEXT NOT NULL CHECK (role IN ('owner', 'manager', 'operator', 'viewer')),
  active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS work_items (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id       UUID NOT NULL REFERENCES orgs(id) ON DELETE RESTRICT,
  reference    TEXT NOT NULL, -- e.g. ORD-2026-0142
  title        TEXT NOT NULL,
  status       TEXT NOT NULL CHECK (status IN ('new', 'in_review', 'approved', 'rejected', 'done')),
  priority     TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high')),
  owner_id     UUID REFERENCES users(id) ON DELETE SET NULL,
  amount_cents BIGINT CHECK (amount_cents IS NULL OR amount_cents >= 0),
  reject_note  TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT reject_requires_note CHECK (status <> 'rejected' OR (reject_note IS NOT NULL AND length(trim(reject_note)) >= 5))
);

-- Keep the primary daily queue fast from day one
CREATE INDEX IF NOT EXISTS idx_work_items_queue
  ON work_items (org_id, status, priority, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_work_items_owner
  ON work_items (org_id, owner_id, status);

-- Immutable audit trail for sensitive mutations (approvals, price edits, role changes)
CREATE TABLE IF NOT EXISTS audit_events (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id       UUID NOT NULL REFERENCES orgs(id) ON DELETE RESTRICT,
  actor_id     UUID REFERENCES users(id) ON DELETE SET NULL,
  entity_type  TEXT NOT NULL,
  entity_id    UUID NOT NULL,
  action       TEXT NOT NULL,
  before_state JSONB,
  after_state  JSONB,
  reason       TEXT,
  request_id   TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_entity_time
  ON audit_events (org_id, entity_type, entity_id, created_at DESC);

-- Prevent accidental edits/deletes to audit records at the database layer
CREATE OR REPLACE FUNCTION prevent_audit_mutation()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'audit_events is append-only';
END;
$$;

DROP TRIGGER IF EXISTS trg_audit_no_update ON audit_events;
CREATE TRIGGER trg_audit_no_update
  BEFORE UPDATE OR DELETE ON audit_events
  FOR EACH ROW EXECUTE FUNCTION prevent_audit_mutation();
