CREATE TABLE public.interest_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  institution text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.interest_submissions TO service_role;
ALTER TABLE public.interest_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX interest_submissions_created_at_idx ON public.interest_submissions (created_at DESC);
