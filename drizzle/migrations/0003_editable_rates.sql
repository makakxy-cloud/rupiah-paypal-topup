CREATE TABLE public.settings (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  topup_rate integer NOT NULL CHECK (topup_rate > 0 AND topup_rate <= 1000000),
  convert_rate_small integer NOT NULL CHECK (convert_rate_small > 0 AND convert_rate_small <= 1000000),
  convert_rate_large integer CHECK (convert_rate_large IS NULL OR (convert_rate_large > 0 AND convert_rate_large <= 1000000)),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.settings TO anon, authenticated;
GRANT UPDATE ON public.settings TO authenticated;
GRANT ALL ON public.settings TO service_role;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads rates" ON public.settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin updates rates" ON public.settings FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER settings_set_updated_at BEFORE UPDATE ON public.settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
INSERT INTO public.settings (id, topup_rate, convert_rate_small, convert_rate_large) VALUES (true, 18500, 14000, NULL);

ALTER TABLE public.transactions DROP CONSTRAINT transactions_rate_idr_check;
ALTER TABLE public.transactions DROP CONSTRAINT transactions_total_idr_check;
ALTER TABLE public.transactions ADD CONSTRAINT transactions_rate_idr_check CHECK (rate_idr >= 0);
ALTER TABLE public.transactions ADD CONSTRAINT transactions_total_idr_check CHECK (total_idr >= 0);

-- The rate always comes from settings; the p_rate_idr argument is kept for compatibility and ignored.
CREATE OR REPLACE FUNCTION public.create_order(
  p_name text, p_whatsapp text, p_paypal_email text, p_payment_method text,
  p_amount_usd numeric, p_rate_idr integer
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_id text;
  v_rate integer;
BEGIN
  SELECT topup_rate INTO v_rate FROM public.settings WHERE id;
  IF v_rate IS NULL THEN RAISE EXCEPTION 'Rate belum diatur'; END IF;
  IF p_amount_usd IS NULL OR p_amount_usd <= 0 OR p_amount_usd > 100000 THEN
    RAISE EXCEPTION 'Nominal tidak valid';
  END IF;
  IF length(trim(coalesce(p_name, ''))) < 2 OR length(p_name) > 120 THEN
    RAISE EXCEPTION 'Nama tidak valid';
  END IF;
  IF trim(coalesce(p_whatsapp, '')) !~ '^\+?[0-9 -]{8,20}$' THEN
    RAISE EXCEPTION 'Nomor WhatsApp tidak valid';
  END IF;
  IF length(p_paypal_email) > 254 OR trim(coalesce(p_paypal_email, '')) !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'Email PayPal tidak valid';
  END IF;
  IF length(trim(coalesce(p_payment_method, ''))) < 2 OR length(p_payment_method) > 40 THEN
    RAISE EXCEPTION 'Metode pembayaran tidak valid';
  END IF;
  LOOP
    v_id := 'TC-' || upper(substr(md5(gen_random_uuid()::text), 1, 8));
    EXIT WHEN NOT EXISTS (SELECT 1 FROM public.transactions WHERE id = v_id);
  END LOOP;
  INSERT INTO public.transactions (id, user_id, customer_name, whatsapp, paypal_email, payment_method, amount_usd, rate_idr, total_idr)
  VALUES (v_id, auth.uid(), trim(p_name), trim(p_whatsapp), lower(trim(p_paypal_email)), trim(p_payment_method),
          round(p_amount_usd, 2), v_rate, round(round(p_amount_usd, 2) * v_rate));
  RETURN v_id;
END $$;

CREATE OR REPLACE FUNCTION public.create_convert_order(
  p_name text, p_whatsapp text, p_paypal_email text, p_payout_method text, p_payout_account text,
  p_amount_usd numeric, p_rate_idr integer
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_id text;
  v_rate integer;
BEGIN
  IF p_amount_usd IS NULL OR p_amount_usd <= 0 OR p_amount_usd > 100000 THEN
    RAISE EXCEPTION 'Nominal tidak valid';
  END IF;
  -- From $100 the rate is the large-amount rate; when the admin has not set one it stays 0 until confirmed.
  SELECT CASE WHEN p_amount_usd >= 100 THEN coalesce(convert_rate_large, 0) ELSE convert_rate_small END
    INTO v_rate FROM public.settings WHERE id;
  IF v_rate IS NULL THEN RAISE EXCEPTION 'Rate belum diatur'; END IF;
  IF length(trim(coalesce(p_name, ''))) < 2 OR length(p_name) > 120 THEN
    RAISE EXCEPTION 'Nama tidak valid';
  END IF;
  IF trim(coalesce(p_whatsapp, '')) !~ '^\+?[0-9 -]{8,20}$' THEN
    RAISE EXCEPTION 'Nomor WhatsApp tidak valid';
  END IF;
  IF length(p_paypal_email) > 254 OR trim(coalesce(p_paypal_email, '')) !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'Email PayPal tidak valid';
  END IF;
  IF length(trim(coalesce(p_payout_method, ''))) < 2 OR length(p_payout_method) > 40 THEN
    RAISE EXCEPTION 'Metode pencairan tidak valid';
  END IF;
  IF trim(coalesce(p_payout_account, '')) !~ '^[0-9 -]{5,30}$' THEN
    RAISE EXCEPTION 'Nomor rekening tidak valid';
  END IF;
  LOOP
    v_id := 'TC-' || upper(substr(md5(gen_random_uuid()::text), 1, 8));
    EXIT WHEN NOT EXISTS (SELECT 1 FROM public.transactions WHERE id = v_id);
  END LOOP;
  INSERT INTO public.transactions (id, user_id, service, customer_name, whatsapp, paypal_email, payment_method, payout_account, amount_usd, rate_idr, total_idr)
  VALUES (v_id, auth.uid(), 'convert', trim(p_name), trim(p_whatsapp), lower(trim(p_paypal_email)), trim(p_payout_method), trim(p_payout_account),
          round(p_amount_usd, 2), v_rate, round(round(p_amount_usd, 2) * v_rate));
  RETURN v_id;
END $$;