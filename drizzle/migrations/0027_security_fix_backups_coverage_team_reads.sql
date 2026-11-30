DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'backup_setup_split_20261119','pipeline_items_dupe_backup_20261117','backup_is_qualified_20261123',
    'pipeline_items_reason_backup_20261117','pipeline_items_pitch_backup_20261117','backup_pipeline_fixes_20261123b',
    'backup_contacts_source_20261119','backup_srr_close_20261119','backup_precision_contact_20261123',
    'backup_outcome_reason_20261123','backup_precision_20261123','backup_client_deals_20261119',
    'backup_pipeline_item_2w_20261123','backup_pipeline_fixes_20261123c']
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
  END LOOP;
END $$;

ALTER FUNCTION public.get_contact_detail_coverage() SECURITY INVOKER;
REVOKE EXECUTE ON FUNCTION public.get_contact_detail_coverage() FROM PUBLIC, anon;

DROP POLICY "Authenticated can view budget" ON public.enrichment_ai_budget;
CREATE POLICY "Team members can view budget" ON public.enrichment_ai_budget
  FOR SELECT TO authenticated
  USING ((select public.is_team_member((select auth.uid()))));

DROP POLICY "Authenticated users can view performance targets" ON public.performance_targets;
CREATE POLICY "Team members can view performance targets" ON public.performance_targets
  FOR SELECT TO authenticated
  USING ((select public.is_team_member((select auth.uid()))));