-- Restrict inserts into public.discovery_requests to the server (service_role).
--
-- Why: the website writes enquiries only from its server function, using the
-- service_role key over PostgREST (src/lib/discovery.functions.ts). service_role
-- bypasses RLS and keeps its own grant. The always-true INSERT policy and the
-- INSERT grant to anon and authenticated (migration 20260816210627) are not used
-- by the site. Where they are live, anyone holding the project's public anon key
-- can insert rows directly and skip the honeypot, timing check and rate limit.
--
-- Scope: this table only. RLS stays enabled. service_role keeps its grant.
-- Existing rows, other privileges, other policies and other tables are untouched.
--
-- Before applying: run the read-only checks in docs/security.md ("Supabase
-- access and RLS") against project oaietorabulvhdknxpzw. If anon or authenticated
-- hold other privileges that RLS does not govern (TRUNCATE, REFERENCES, TRIGGER),
-- revoke those in a separate, reviewed migration.

BEGIN;

DROP POLICY IF EXISTS "Anyone can submit a discovery request" ON public.discovery_requests;

REVOKE INSERT ON public.discovery_requests FROM anon, authenticated;

COMMIT;

-- Rollback (restores the 20260816210627 behaviour exactly):
-- BEGIN;
-- GRANT INSERT ON public.discovery_requests TO anon, authenticated;
-- CREATE POLICY "Anyone can submit a discovery request" ON public.discovery_requests
--   FOR INSERT TO anon, authenticated WITH CHECK (true);
-- COMMIT;
