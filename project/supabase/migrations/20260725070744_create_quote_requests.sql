/*
# Create quote_requests table (single-tenant, no auth)

1. New Tables
- `quote_requests`
  - `id` (uuid, primary key)
  - `business_name` (text, not null) — name of the inquirer's business/shop
  - `owner_name` (text, not null) — contact person's name
  - `mobile` (text, not null) — contact mobile number
  - `city` (text, not null) — delivery city
  - `product_requirement` (text, not null) — products the buyer needs
  - `quantity` (text, not null) — approximate quantity in pieces/units
  - `message` (text, nullable) — optional additional message
  - `status` (text, default 'new') — inquiry status for the business to track
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `quote_requests`.
- INSERT: open to anon + authenticated so any visitor can submit a quotation request
  from the website without signing in.
- SELECT / UPDATE / DELETE: restricted to authenticated only. The business owner
  reviews inquiries in the Supabase dashboard; visitor submissions stay private.
  The public frontend never reads this table, so anon read access is intentionally
  NOT granted (these contain customer contact details).
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name text NOT NULL,
  owner_name text NOT NULL,
  mobile text NOT NULL,
  city text NOT NULL,
  product_requirement text NOT NULL,
  quantity text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_quote_requests" ON quote_requests;
CREATE POLICY "anon_insert_quote_requests"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "auth_select_quote_requests" ON quote_requests;
CREATE POLICY "auth_select_quote_requests"
ON quote_requests FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "auth_update_quote_requests" ON quote_requests;
CREATE POLICY "auth_update_quote_requests"
ON quote_requests FOR UPDATE
TO authenticated
USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_quote_requests" ON quote_requests;
CREATE POLICY "auth_delete_quote_requests"
ON quote_requests FOR DELETE
TO authenticated
USING (true);
