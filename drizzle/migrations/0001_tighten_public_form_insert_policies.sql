DROP POLICY IF EXISTS "Public can submit appointment requests" ON public.appointment_requests;
CREATE POLICY "Public can submit appointment requests" ON public.appointment_requests
FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(btrim(phone)) BETWEEN 6 AND 30
  AND (email IS NULL OR char_length(email) <= 255)
  AND location = 'HSR Layout, Bangalore'
  AND (service IS NULL OR char_length(service) <= 100)
  AND (preferred_date IS NULL OR char_length(preferred_date) <= 50)
  AND (preferred_time IS NULL OR char_length(preferred_time) <= 50)
  AND (notes IS NULL OR char_length(notes) <= 1000)
);

DROP POLICY IF EXISTS "Public can submit franchise enquiries" ON public.franchise_enquiries;
CREATE POLICY "Public can submit franchise enquiries" ON public.franchise_enquiries
FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(btrim(phone)) BETWEEN 6 AND 30
  AND (email IS NULL OR char_length(email) <= 255)
  AND (city IS NULL OR char_length(city) <= 100)
  AND (investment_interest IS NULL OR char_length(investment_interest) <= 100)
  AND (message IS NULL OR char_length(message) <= 2000)
);