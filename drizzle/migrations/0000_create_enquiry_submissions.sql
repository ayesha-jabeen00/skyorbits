CREATE TABLE public.enquiry_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_type text NOT NULL DEFAULT 'quote' CHECK (enquiry_type IN ('quote', 'contact', 'callback')),
  name text NOT NULL,
  company text,
  phone text NOT NULL,
  email text,
  pickup text,
  dropoff text,
  requested_date date,
  requested_time time,
  vehicle_type text,
  passengers integer,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.enquiry_submissions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.enquiry_submissions FROM anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.enquiry_submissions TO service_role;
CREATE INDEX enquiry_submissions_created_at_idx ON public.enquiry_submissions (created_at DESC);