CREATE OR REPLACE FUNCTION public.validate_contact_disposition()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.disqualified_reason IS NOT NULL
     AND NEW.disqualified_reason NOT IN ('financially_not_qualified', 'not_looking_to_grow', 'wrong_industry', 'retiring_or_closed') THEN
    RAISE EXCEPTION 'Invalid disqualified_reason: %', NEW.disqualified_reason;
  END IF;

  IF NEW.dnc_reason IS NOT NULL
     AND NEW.dnc_reason NOT IN ('requested_removal', 'abusive_or_hostile', 'wrong_number_repeat', 'other') THEN
    RAISE EXCEPTION 'Invalid dnc_reason: %', NEW.dnc_reason;
  END IF;

  -- Auto-stamp timestamps when flags flip on
  IF NEW.disqualified = true AND (TG_OP = 'INSERT' OR OLD.disqualified = false) AND NEW.disqualified_at IS NULL THEN
    NEW.disqualified_at := now();
  END IF;
  IF NEW.disqualified = false THEN
    NEW.disqualified_at := NULL;
    NEW.disqualified_reason := NULL;
    NEW.disqualified_notes := NULL;
  END IF;

  IF NEW.is_dnc = true AND (TG_OP = 'INSERT' OR OLD.is_dnc = false) AND NEW.dnc_recorded_at IS NULL THEN
    NEW.dnc_recorded_at := now();
  END IF;
  IF NEW.is_dnc = false THEN
    NEW.dnc_recorded_at := NULL;
    NEW.dnc_reason := NULL;
    NEW.dnc_notes := NULL;
  END IF;

  -- Validate agency services subset
  IF NEW.existing_agency_services IS NOT NULL AND array_length(NEW.existing_agency_services, 1) > 0 THEN
    IF EXISTS (
      SELECT 1
      FROM unnest(NEW.existing_agency_services) AS s
      WHERE s NOT IN ('seo', 'google_ads', 'meta_ads', 'website', 'other')
    ) THEN
      RAISE EXCEPTION 'Invalid existing_agency_services entry';
    END IF;
  END IF;

  RETURN NEW;
END;
$function$;