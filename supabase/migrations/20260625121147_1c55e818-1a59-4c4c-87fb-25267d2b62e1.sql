
CREATE TYPE public.lead_interest AS ENUM ('vendors','customers','careers','other');

CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  interest public.lead_interest NOT NULL,
  note text,
  source text NOT NULL DEFAULT 'chatbot',
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.leads TO authenticated;
GRANT INSERT ON public.leads TO anon, authenticated;
GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead" ON public.leads FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(email) <= 320 AND char_length(coalesce(note,'')) <= 2000);

CREATE POLICY "Admins can view leads" ON public.leads FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(),'admin'));
