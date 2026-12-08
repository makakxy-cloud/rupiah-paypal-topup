ALTER TABLE public.transactions
  ADD COLUMN service text NOT NULL DEFAULT 'topup' CHECK (service IN ('topup', 'convert')),
  ADD COLUMN payout_account text NOT NULL DEFAULT '' CHECK (length(payout_account) <= 60);

CREATE OR REPLACE FUNCTION public.create_convert_order(
  p_name text, p_whatsapp text, p_paypal_email text, p_payout_method text, p_payout_account text,
  p_amount_usd numeric, p_rate_idr integer
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_id text;
BEGIN
  IF p_amount_usd IS NULL OR p_amount_usd <= 0 OR p_amount_usd > 100000 THEN
    RAISE EXCEPTION 'Nominal tidak valid';
  END IF;
  IF p_rate_idr IS NULL OR p_rate_idr <= 0 OR p_rate_idr > 1000000 THEN
    RAISE EXCEPTION 'Rate tidak valid';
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
          round(p_amount_usd, 2), p_rate_idr, round(round(p_amount_usd, 2) * p_rate_idr));
  RETURN v_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.create_convert_order(text, text, text, text, text, numeric, integer) FROM public;
GRANT EXECUTE ON FUNCTION public.create_convert_order(text, text, text, text, text, numeric, integer) TO anon, authenticated, service_role;

DROP FUNCTION public.track_order(text);
CREATE FUNCTION public.track_order(p_id text)
RETURNS TABLE (id text, service text, status text, amount_usd numeric, total_idr bigint, payment_method text,
               paypal_email_masked text, admin_note text, created_at timestamptz, updated_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT t.id, t.service, t.status, t.amount_usd, t.total_idr, t.payment_method,
         left(t.paypal_email, 2) || '***@' || split_part(t.paypal_email, '@', 2),
         t.admin_note, t.created_at, t.updated_at
  FROM public.transactions t
  WHERE t.id = upper(trim(p_id))
$$;
REVOKE EXECUTE ON FUNCTION public.track_order(text) FROM public;
GRANT EXECUTE ON FUNCTION public.track_order(text) TO anon, authenticated, service_role;