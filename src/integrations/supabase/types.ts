export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      ad_spend: {
        Row: {
          brand: string
          campaign_id: string | null
          campaign_name: string
          created_at: string
          date: string
          id: string
          impressions: number
          link_clicks: number
          platform: string
          spend: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand?: string
          campaign_id?: string | null
          campaign_name: string
          created_at?: string
          date: string
          id?: string
          impressions?: number
          link_clicks?: number
          platform?: string
          spend?: number
          updated_at?: string
        }
        Update: {
          brand?: string
          campaign_id?: string | null
          campaign_name?: string
          created_at?: string
          date?: string
          id?: string
          impressions?: number
          link_clicks?: number
          platform?: string
          spend?: number
          updated_at?: string
        }
        Relationships: []
      }
      archived_no_web_backup: {
        Row: {
          archived_at: string | null
          business_name: string | null
          id: string | null
          lead_source: string | null
          lead_type: string | null
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          business_name?: string | null
          id?: string | null
          lead_source?: string | null
          lead_type?: string | null
          phone?: string | null
        }
        Update: {
          archived_at?: string | null
          business_name?: string | null
          id?: string | null
          lead_source?: string | null
          lead_type?: string | null
          phone?: string | null
        }
        Relationships: []
      }
      au_locality_state: {
        Row: {
          locality: string
          state: string
        }
        ComputedFields: never
        Insert: {
          locality: string
          state: string
        }
        Update: {
          locality?: string
          state?: string
        }
        Relationships: []
      }
      backup_client_deals_20261119: {
        Row: {
          amount: number | null
          billing_period: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          end_date: string | null
          first_month_amount: number | null
          gst: boolean | null
          id: string | null
          notes: string | null
          paused_at: string | null
          start_date: string | null
          status: string | null
          stream: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          billing_period?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          end_date?: string | null
          first_month_amount?: number | null
          gst?: boolean | null
          id?: string | null
          notes?: string | null
          paused_at?: string | null
          start_date?: string | null
          status?: string | null
          stream?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number | null
          billing_period?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          end_date?: string | null
          first_month_amount?: number | null
          gst?: boolean | null
          id?: string | null
          notes?: string | null
          paused_at?: string | null
          start_date?: string | null
          status?: string | null
          stream?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      backup_contacts_source_20261119: {
        Row: {
          business_name: string | null
          id: string | null
          lead_channel: string | null
          lead_source: string | null
          lead_type: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          id?: string | null
          lead_channel?: string | null
          lead_source?: string | null
          lead_type?: string | null
        }
        Update: {
          business_name?: string | null
          id?: string | null
          lead_channel?: string | null
          lead_source?: string | null
          lead_type?: string | null
        }
        Relationships: []
      }
      backup_is_qualified_20261123: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          backed_up_at: string | null
          dq_reason: string | null
          id: string | null
          is_qualified: boolean | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          backed_up_at?: string | null
          dq_reason?: string | null
          id?: string | null
          is_qualified?: boolean | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          backed_up_at?: string | null
          dq_reason?: string | null
          id?: string | null
          is_qualified?: boolean | null
        }
        Relationships: []
      }
      backup_meetings_20261126: {
        Row: {
          at: string | null
          data: Json | null
          kind: string | null
          row_id: string | null
        }
        ComputedFields: never
        Insert: {
          at?: string | null
          data?: Json | null
          kind?: string | null
          row_id?: string | null
        }
        Update: {
          at?: string | null
          data?: Json | null
          kind?: string | null
          row_id?: string | null
        }
        Relationships: []
      }
      backup_noshow_fix_20261126: {
        Row: {
          at: string | null
          data: Json | null
          kind: string | null
          row_id: string | null
        }
        ComputedFields: never
        Insert: {
          at?: string | null
          data?: Json | null
          kind?: string | null
          row_id?: string | null
        }
        Update: {
          at?: string | null
          data?: Json | null
          kind?: string | null
          row_id?: string | null
        }
        Relationships: []
      }
      backup_outcome_reason_20261123: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          backed_up_at: string | null
          id: string | null
          outcome_reason: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          backed_up_at?: string | null
          id?: string | null
          outcome_reason?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          backed_up_at?: string | null
          id?: string | null
          outcome_reason?: string | null
        }
        Relationships: []
      }
      backup_pipeline_fixes_20261123b: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string | null
          billing_start_date: string | null
          booking_method: string | null
          booking_tier: string | null
          booking_tier_source: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string | null
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string | null
          is_qualified: boolean | null
          meeting_format: string | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"] | null
          pitched: boolean | null
          proposal_sent_date: string | null
          proposal_status: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number | null
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      backup_pipeline_fixes_20261123c: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string | null
          billing_start_date: string | null
          booking_method: string | null
          booking_tier: string | null
          booking_tier_source: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string | null
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string | null
          is_qualified: boolean | null
          meeting_format: string | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"] | null
          pitched: boolean | null
          proposal_sent_date: string | null
          proposal_status: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number | null
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      backup_pipeline_item_2w_20261123: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string | null
          billing_start_date: string | null
          booking_method: string | null
          booking_tier: string | null
          booking_tier_source: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string | null
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string | null
          is_qualified: boolean | null
          meeting_format: string | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"] | null
          pitched: boolean | null
          proposal_sent_date: string | null
          proposal_status: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number | null
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      backup_pipeline_item_gv_20261130: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string | null
          billing_start_date: string | null
          booking_method: string | null
          booking_tier: string | null
          booking_tier_source: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string | null
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string | null
          is_qualified: boolean | null
          meeting_format: string | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"] | null
          pitched: boolean | null
          proposal_sent_date: string | null
          proposal_status: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number | null
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      backup_precision_20261123: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string | null
          billing_start_date: string | null
          booking_method: string | null
          booking_tier: string | null
          booking_tier_source: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string | null
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string | null
          is_qualified: boolean | null
          meeting_format: string | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"] | null
          pitched: boolean | null
          proposal_sent_date: string | null
          proposal_status: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number | null
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      backup_precision_contact_20261123: {
        Row: {
          contact_person: string | null
          id: string | null
        }
        ComputedFields: never
        Insert: {
          contact_person?: string | null
          id?: string | null
        }
        Update: {
          contact_person?: string | null
          id?: string | null
        }
        Relationships: []
      }
      backup_setup_split_20261119: {
        Row: {
          amount: number | null
          billing_period: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          end_date: string | null
          first_month_amount: number | null
          gst: boolean | null
          id: string | null
          notes: string | null
          paid_on: string | null
          paused_at: string | null
          pay_amount: number | null
          pay_id: string | null
          pay_note: string | null
          start_date: string | null
          status: string | null
          stream: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          billing_period?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          end_date?: string | null
          first_month_amount?: number | null
          gst?: boolean | null
          id?: string | null
          notes?: string | null
          paid_on?: string | null
          paused_at?: string | null
          pay_amount?: number | null
          pay_id?: string | null
          pay_note?: string | null
          start_date?: string | null
          status?: string | null
          stream?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number | null
          billing_period?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          end_date?: string | null
          first_month_amount?: number | null
          gst?: boolean | null
          id?: string | null
          notes?: string | null
          paid_on?: string | null
          paused_at?: string | null
          pay_amount?: number | null
          pay_id?: string | null
          pay_note?: string | null
          start_date?: string | null
          status?: string | null
          stream?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      backup_srr_close_20261119: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string | null
          billing_start_date: string | null
          booking_method: string | null
          booking_tier: string | null
          booking_tier_source: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string | null
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string | null
          is_qualified: boolean | null
          meeting_format: string | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"] | null
          pitched: boolean | null
          proposal_sent_date: string | null
          proposal_status: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number | null
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      benchmark_segments: {
        Row: {
          color: string | null
          created_at: string
          created_by: string
          filters: NonNullable<Json>
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          created_by: string
          filters?: NonNullable<Json>
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          created_by?: string
          filters?: NonNullable<Json>
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      booking_ratings: {
        Row: {
          pipeline_item_id: string
          rating: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          pipeline_item_id: string
          rating: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          pipeline_item_id?: string
          rating?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_ratings_pipeline_item_id_fkey"
            columns: ["pipeline_item_id"]
            isOneToOne: true
            referencedRelation: "pipeline_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_ratings_pipeline_item_id_fkey"
            columns: ["pipeline_item_id"]
            isOneToOne: true
            referencedRelation: "v_verbal_signed_paid"
            referencedColumns: ["pipeline_item_id"]
          },
        ]
      }
      call_coaching: {
        Row: {
          call_log_id: string
          coaching: NonNullable<Json>
          contact_id: string | null
          created_at: string
          id: string
          model: string | null
          outcome: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          call_log_id: string
          coaching: NonNullable<Json>
          contact_id?: string | null
          created_at?: string
          id?: string
          model?: string | null
          outcome?: string | null
          user_id: string
        }
        Update: {
          call_log_id?: string
          coaching?: NonNullable<Json>
          contact_id?: string | null
          created_at?: string
          id?: string
          model?: string | null
          outcome?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_coaching_call_log_id_fkey"
            columns: ["call_log_id"]
            isOneToOne: true
            referencedRelation: "call_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_coaching_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      call_logs: {
        Row: {
          contact_id: string
          created_at: string
          dialpad_call_id: string | null
          dialpad_summary: string | null
          dialpad_talk_time_seconds: number | null
          dialpad_total_duration_seconds: number | null
          dialpad_transcript: string | null
          drop_off_reason: string | null
          exit_reason_booking: string | null
          exit_reason_commitment: string | null
          exit_reason_connection: string | null
          exit_reason_notes: string | null
          exit_reason_problem: string | null
          exit_reason_solution: string | null
          follow_up_date: string | null
          id: string
          notes: string | null
          opener_used_id: string | null
          outcome: Database["public"]["Enums"]["call_outcome"]
          reached_commitment: boolean
          reached_connection: boolean
          reached_problem_awareness: boolean
          reached_solution_awareness: boolean
          transcript_synced_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          dialpad_call_id?: string | null
          dialpad_summary?: string | null
          dialpad_talk_time_seconds?: number | null
          dialpad_total_duration_seconds?: number | null
          dialpad_transcript?: string | null
          drop_off_reason?: string | null
          exit_reason_booking?: string | null
          exit_reason_commitment?: string | null
          exit_reason_connection?: string | null
          exit_reason_notes?: string | null
          exit_reason_problem?: string | null
          exit_reason_solution?: string | null
          follow_up_date?: string | null
          id?: string
          notes?: string | null
          opener_used_id?: string | null
          outcome: Database["public"]["Enums"]["call_outcome"]
          reached_commitment?: boolean
          reached_connection?: boolean
          reached_problem_awareness?: boolean
          reached_solution_awareness?: boolean
          transcript_synced_at?: string | null
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          dialpad_call_id?: string | null
          dialpad_summary?: string | null
          dialpad_talk_time_seconds?: number | null
          dialpad_total_duration_seconds?: number | null
          dialpad_transcript?: string | null
          drop_off_reason?: string | null
          exit_reason_booking?: string | null
          exit_reason_commitment?: string | null
          exit_reason_connection?: string | null
          exit_reason_notes?: string | null
          exit_reason_problem?: string | null
          exit_reason_solution?: string | null
          follow_up_date?: string | null
          id?: string
          notes?: string | null
          opener_used_id?: string | null
          outcome?: Database["public"]["Enums"]["call_outcome"]
          reached_commitment?: boolean
          reached_connection?: boolean
          reached_problem_awareness?: boolean
          reached_solution_awareness?: boolean
          transcript_synced_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_logs_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_logs_opener_used_id_fkey"
            columns: ["opener_used_id"]
            isOneToOne: false
            referencedRelation: "call_openers"
            referencedColumns: ["id"]
          },
        ]
      }
      call_logs_removed_phantom: {
        Row: {
          contact_id: string
          created_at: string
          dialpad_call_id: string | null
          dialpad_summary: string | null
          dialpad_talk_time_seconds: number | null
          dialpad_total_duration_seconds: number | null
          dialpad_transcript: string | null
          drop_off_reason: string | null
          exit_reason_booking: string | null
          exit_reason_commitment: string | null
          exit_reason_connection: string | null
          exit_reason_notes: string | null
          exit_reason_problem: string | null
          exit_reason_solution: string | null
          follow_up_date: string | null
          id: string
          notes: string | null
          opener_used_id: string | null
          outcome: Database["public"]["Enums"]["call_outcome"]
          reached_commitment: boolean
          reached_connection: boolean
          reached_problem_awareness: boolean
          reached_solution_awareness: boolean
          removed_at: string
          removed_reason: string
          transcript_synced_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          dialpad_call_id?: string | null
          dialpad_summary?: string | null
          dialpad_talk_time_seconds?: number | null
          dialpad_total_duration_seconds?: number | null
          dialpad_transcript?: string | null
          drop_off_reason?: string | null
          exit_reason_booking?: string | null
          exit_reason_commitment?: string | null
          exit_reason_connection?: string | null
          exit_reason_notes?: string | null
          exit_reason_problem?: string | null
          exit_reason_solution?: string | null
          follow_up_date?: string | null
          id?: string
          notes?: string | null
          opener_used_id?: string | null
          outcome: Database["public"]["Enums"]["call_outcome"]
          reached_commitment?: boolean
          reached_connection?: boolean
          reached_problem_awareness?: boolean
          reached_solution_awareness?: boolean
          removed_at?: string
          removed_reason: string
          transcript_synced_at?: string | null
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          dialpad_call_id?: string | null
          dialpad_summary?: string | null
          dialpad_talk_time_seconds?: number | null
          dialpad_total_duration_seconds?: number | null
          dialpad_transcript?: string | null
          drop_off_reason?: string | null
          exit_reason_booking?: string | null
          exit_reason_commitment?: string | null
          exit_reason_connection?: string | null
          exit_reason_notes?: string | null
          exit_reason_problem?: string | null
          exit_reason_solution?: string | null
          follow_up_date?: string | null
          id?: string
          notes?: string | null
          opener_used_id?: string | null
          outcome?: Database["public"]["Enums"]["call_outcome"]
          reached_commitment?: boolean
          reached_connection?: boolean
          reached_problem_awareness?: boolean
          reached_solution_awareness?: boolean
          removed_at?: string
          removed_reason?: string
          transcript_synced_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      call_openers: {
        Row: {
          created_at: string
          created_by: string
          id: string
          is_active: boolean
          name: string
          script: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          is_active?: boolean
          name: string
          script?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          is_active?: boolean
          name?: string
          script?: string
          updated_at?: string
        }
        Relationships: []
      }
      call_reviews: {
        Row: {
          call_log_id: string
          created_at: string
          id: string
          improve: string | null
          pillar_scores: Json | null
          rep_user_id: string
          reviewed_at: string | null
          reviewer_id: string | null
          score: number | null
          seen_at: string | null
          self_improve: string | null
          self_score: number | null
          self_went_well: string | null
          stage_problem_solution: boolean | null
          stage_showed_qualified: boolean | null
          stage_solution_commit: boolean | null
          status: string
          submitted_at: string | null
          updated_at: string
          went_well: string | null
        }
        ComputedFields: never
        Insert: {
          call_log_id: string
          created_at?: string
          id?: string
          improve?: string | null
          pillar_scores?: Json | null
          rep_user_id: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          score?: number | null
          seen_at?: string | null
          self_improve?: string | null
          self_score?: number | null
          self_went_well?: string | null
          stage_problem_solution?: boolean | null
          stage_showed_qualified?: boolean | null
          stage_solution_commit?: boolean | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          went_well?: string | null
        }
        Update: {
          call_log_id?: string
          created_at?: string
          id?: string
          improve?: string | null
          pillar_scores?: Json | null
          rep_user_id?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          score?: number | null
          seen_at?: string | null
          self_improve?: string | null
          self_score?: number | null
          self_went_well?: string | null
          stage_problem_solution?: boolean | null
          stage_showed_qualified?: boolean | null
          stage_solution_commit?: boolean | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          went_well?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "call_reviews_call_log_id_fkey"
            columns: ["call_log_id"]
            isOneToOne: true
            referencedRelation: "call_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      call_scores: {
        Row: {
          booking_blocker: string | null
          broke_down_at: string | null
          call_log_id: string | null
          contact_id: string
          created_at: string
          dialpad_call_id: string | null
          id: string
          overall_score: number
          scorecard: NonNullable<Json>
          stage_problem_solution: boolean | null
          stage_showed_qualified: boolean | null
          stage_solution_commit: boolean | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_blocker?: string | null
          broke_down_at?: string | null
          call_log_id?: string | null
          contact_id: string
          created_at?: string
          dialpad_call_id?: string | null
          id?: string
          overall_score?: number
          scorecard: NonNullable<Json>
          stage_problem_solution?: boolean | null
          stage_showed_qualified?: boolean | null
          stage_solution_commit?: boolean | null
          updated_at?: string
        }
        Update: {
          booking_blocker?: string | null
          broke_down_at?: string | null
          call_log_id?: string | null
          contact_id?: string
          created_at?: string
          dialpad_call_id?: string | null
          id?: string
          overall_score?: number
          scorecard?: NonNullable<Json>
          stage_problem_solution?: boolean | null
          stage_showed_qualified?: boolean | null
          stage_solution_commit?: boolean | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_scores_call_log_id_fkey"
            columns: ["call_log_id"]
            isOneToOne: false
            referencedRelation: "call_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_scores_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      call_study_notes: {
        Row: {
          call_log_id: string
          created_at: string
          updated_at: string
          use_next: string | null
          user_id: string
          worked: string | null
        }
        ComputedFields: never
        Insert: {
          call_log_id: string
          created_at?: string
          updated_at?: string
          use_next?: string | null
          user_id?: string
          worked?: string | null
        }
        Update: {
          call_log_id?: string
          created_at?: string
          updated_at?: string
          use_next?: string | null
          user_id?: string
          worked?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "call_study_notes_call_log_id_fkey"
            columns: ["call_log_id"]
            isOneToOne: false
            referencedRelation: "call_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      call_study_sources: {
        Row: {
          created_at: string
          created_by: string | null
          rep_user_id: string
          source_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          rep_user_id: string
          source_user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          rep_user_id?: string
          source_user_id?: string
        }
        Relationships: []
      }
      caller_id_pool: {
        Row: {
          area_code: string | null
          attested_at: string | null
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          label: string | null
          owned_attested: boolean
          phone_number: string
          position: number
          region: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          area_code?: string | null
          attested_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          label?: string | null
          owned_attested?: boolean
          phone_number: string
          position?: number
          region?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          area_code?: string | null
          attested_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          label?: string | null
          owned_attested?: boolean
          phone_number?: string
          position?: number
          region?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      client_deal_payments: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          deal_id: string
          id: string
          note: string | null
          paid_on: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          deal_id: string
          id?: string
          note?: string | null
          paid_on: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          deal_id?: string
          id?: string
          note?: string | null
          paid_on?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_deal_payments_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "client_deals"
            referencedColumns: ["id"]
          },
        ]
      }
      client_deals: {
        Row: {
          amount: number
          billing_period: string
          contact_id: string
          created_at: string
          created_by: string | null
          end_date: string | null
          first_month_amount: number | null
          gst: boolean
          id: string
          notes: string | null
          paused_at: string | null
          start_date: string
          status: string
          stream: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing_period: string
          contact_id: string
          created_at?: string
          created_by?: string | null
          end_date?: string | null
          first_month_amount?: number | null
          gst?: boolean
          id?: string
          notes?: string | null
          paused_at?: string | null
          start_date: string
          status?: string
          stream: string
          updated_at?: string
        }
        Update: {
          amount?: number
          billing_period?: string
          contact_id?: string
          created_at?: string
          created_by?: string | null
          end_date?: string | null
          first_month_amount?: number | null
          gst?: boolean
          id?: string
          notes?: string | null
          paused_at?: string | null
          start_date?: string
          status?: string
          stream?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_deals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      client_errors: {
        Row: {
          created_at: string
          detail: Json | null
          id: string
          kind: string
          message: string | null
          path: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: Json | null
          id?: string
          kind: string
          message?: string | null
          path?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Update: {
          created_at?: string
          detail?: Json | null
          id?: string
          kind?: string
          message?: string | null
          path?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      client_meetings: {
        Row: {
          contact_id: string
          created_at: string
          fathom_url: string
          id: string
          kind: string
          meeting_date: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          fathom_url: string
          id?: string
          kind?: string
          meeting_date?: string | null
          title: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          fathom_url?: string
          id?: string
          kind?: string
          meeting_date?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_meetings_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_audit: {
        Row: {
          changed_at: string
          changed_by: string | null
          changes: NonNullable<Json>
          contact_id: string
          id: number
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          changes: NonNullable<Json>
          contact_id: string
          id?: never
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          changes?: NonNullable<Json>
          contact_id?: string
          id?: never
        }
        Relationships: []
      }
      contact_notes: {
        Row: {
          contact_id: string
          content: string
          created_at: string
          created_by: string
          dialpad_call_id: string | null
          ghl_next_retry_at: string
          ghl_note_id: string | null
          ghl_sync_attempts: number
          ghl_sync_enrolled: boolean
          ghl_sync_error: string | null
          ghl_synced_at: string | null
          id: string
          source: Database["public"]["Enums"]["contact_note_source"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          content: string
          created_at?: string
          created_by: string
          dialpad_call_id?: string | null
          ghl_next_retry_at?: string
          ghl_note_id?: string | null
          ghl_sync_attempts?: number
          ghl_sync_enrolled?: boolean
          ghl_sync_error?: string | null
          ghl_synced_at?: string | null
          id?: string
          source: Database["public"]["Enums"]["contact_note_source"]
          updated_at?: string
        }
        Update: {
          contact_id?: string
          content?: string
          created_at?: string
          created_by?: string
          dialpad_call_id?: string | null
          ghl_next_retry_at?: string
          ghl_note_id?: string | null
          ghl_sync_attempts?: number
          ghl_sync_enrolled?: boolean
          ghl_sync_error?: string | null
          ghl_synced_at?: string | null
          id?: string
          source?: Database["public"]["Enums"]["contact_note_source"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_notes_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_person_backfill_20261111: {
        Row: {
          id: string | null
          old_contact_person: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          old_contact_person?: string | null
        }
        Update: {
          id?: string | null
          old_contact_person?: string | null
        }
        Relationships: []
      }
      contacts: {
        Row: {
          abn: string | null
          abr_attempted: boolean
          address1: string | null
          agency_satisfaction: string | null
          agreed_next_steps: string | null
          annual_revenue: string | null
          appointment_status: string | null
          authority_level: string | null
          best_route_to_decision_maker: string | null
          best_time_to_call: string | null
          booking_tier: string | null
          brand: string | null
          budget_indication: string | null
          business_name: string
          business_size: string | null
          buying_signal_strength: string | null
          buying_timeline: string | null
          call_attempt_count: number
          call_intel_at: string | null
          call_intel_source: string | null
          call_intel_summary: string | null
          callback_date: string | null
          city: string | null
          client_follow_up_date: string | null
          client_follow_up_note: string | null
          competitive_intel: string | null
          contact_person: string | null
          contact_type: string | null
          contract_lockin_status: string | null
          country: string | null
          created_at: string
          current_marketing_channels: string | null
          current_monthly_ad_spend: string | null
          current_solution_satisfaction: string | null
          date_of_birth: string | null
          deep_crawl_attempted: boolean
          disqualified: boolean
          disqualified_at: string | null
          disqualified_notes: string | null
          disqualified_reason: string | null
          dm_email: string | null
          dm_enrich_attempted: boolean
          dm_enrich_source: string | null
          dm_enriched_at: string | null
          dm_linkedin: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_blocklist: string[]
          dm_phone_preferred: string | null
          dm_phone_type: string | null
          dm_phone_verified: boolean
          dm_phone_verified_at: string | null
          dm_role: string | null
          dnc_notes: string | null
          dnc_reason: string | null
          dnc_recorded_at: string | null
          email: string | null
          eod_email_flagged_at: string | null
          eod_email_flagged_by: string | null
          eod_email_sent_at: string | null
          estimated_annual_revenue: string | null
          existing_agency_name: string | null
          existing_agency_notes: string | null
          existing_agency_services: string[]
          facebook_ads_manager_id: string | null
          fbclid: string | null
          follow_up_note: string | null
          gatekeeper_name: string | null
          gatekeeper_notes: string | null
          gatekeeper_role: string | null
          gbp_rating: number | null
          gbraid: string | null
          gclid: string | null
          ghl_contact_id: string | null
          ghl_contact_id_legacy: string | null
          gmb_link: string | null
          gmb_lookup_at: string | null
          gmb_lookup_attempted: boolean
          google_last_review_date: string | null
          google_rating: number | null
          google_review_count: number | null
          has_existing_agency: boolean | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          has_seo: string | null
          id: string
          import_batch: string | null
          industry: string
          is_archived: boolean
          is_dnc: boolean
          job_role: string | null
          key_objection: string | null
          key_quote: string | null
          landing_page_url: string | null
          last_appointment_calendar: string | null
          last_call_sentiment: string | null
          last_called_at: string | null
          last_outcome: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at: string | null
          latest_appointment_scheduled_for: string | null
          lead_channel: string | null
          lead_ref: string | null
          lead_source: string | null
          lead_source_dependency: string | null
          lead_status: string | null
          lead_type: string
          lifecycle_reason: string | null
          lifecycle_stage: string
          marketing_pain_points: string | null
          meeting_booked_date: string | null
          merged_into_contact_id: string | null
          mobile_reaches_gatekeeper: boolean
          monthly_retainer_value: number | null
          monthly_revenue: number | null
          monthly_revenue_evidence: string | null
          monthly_revenue_set_at: string | null
          monthly_revenue_source: string | null
          need_identified: string | null
          next_followup_date: string | null
          noshow_count: number | null
          number_of_trucks_vans: number | null
          nurture_last_email: number | null
          objection_notes: string | null
          owner_id: string | null
          phone: string
          phone_e164: string | null
          phone_number_quality: Database["public"]["Enums"]["phone_number_quality"]
          phone_type: string | null
          postal_code: string | null
          preferred_contact_method: string | null
          problem_resonance: string | null
          proposal_format: string | null
          prospect_tier: string | null
          qualified: boolean
          qualified_at: string | null
          rep_coaching_notes: string | null
          review_count: number | null
          revival_date: string | null
          segment: string | null
          segment_changed_at: string | null
          seo_visibility: string | null
          service_area: string | null
          service_type: string[] | null
          social_media_presence: string | null
          stakeholders: string | null
          state: string | null
          state_backfill_at: string | null
          state_backfill_attempted: boolean
          state_backfill_result: string | null
          status: string
          student_email: string | null
          student_first_name: string | null
          student_last_name: string | null
          student_outreach_email: string | null
          student_purchased_from_list: string | null
          tags: string[]
          team_size: number | null
          team_size_evidence: string | null
          team_size_set_at: string | null
          team_size_source: string | null
          timezone: string | null
          trade_type: string | null
          updated_at: string
          uploaded_by: string | null
          utm_ad_name: string | null
          utm_ad_set: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          vertical: string | null
          voicemail_count: number
          wbraid: string | null
          website: string | null
          website_quality: string | null
          work_type: string | null
          years_in_business: number | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          abr_attempted?: boolean
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name: string
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean
          disqualified?: boolean
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[]
          dm_phone_preferred?: string | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[]
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean
          google_last_review_date?: string | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string
          import_batch?: string | null
          industry: string
          is_archived?: boolean
          is_dnc?: boolean
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string
          lifecycle_reason?: string | null
          lifecycle_stage?: string
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone: string
          phone_e164?: string | null
          phone_number_quality?: Database["public"]["Enums"]["phone_number_quality"]
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean
          state_backfill_result?: string | null
          status?: string
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[]
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Update: {
          abn?: string | null
          abr_attempted?: boolean
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean
          disqualified?: boolean
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[]
          dm_phone_preferred?: string | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[]
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean
          google_last_review_date?: string | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string
          import_batch?: string | null
          industry?: string
          is_archived?: boolean
          is_dnc?: boolean
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string
          lifecycle_reason?: string | null
          lifecycle_stage?: string
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string
          phone_e164?: string | null
          phone_number_quality?: Database["public"]["Enums"]["phone_number_quality"]
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean
          state_backfill_result?: string | null
          status?: string
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[]
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "contacts_merged_into_contact_id_fkey"
            columns: ["merged_into_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts_backup_20261111_intel: {
        Row: {
          abn: string | null
          abr_attempted: boolean | null
          agency_satisfaction: string | null
          agreed_next_steps: string | null
          authority_level: string | null
          best_route_to_decision_maker: string | null
          best_time_to_call: string | null
          budget_indication: string | null
          business_name: string | null
          business_size: string | null
          buying_signal_strength: string | null
          buying_timeline: string | null
          call_attempt_count: number | null
          call_intel_at: string | null
          call_intel_source: string | null
          call_intel_summary: string | null
          city: string | null
          client_follow_up_date: string | null
          client_follow_up_note: string | null
          competitive_intel: string | null
          contact_person: string | null
          contract_lockin_status: string | null
          created_at: string | null
          current_marketing_channels: string | null
          current_monthly_ad_spend: string | null
          current_solution_satisfaction: string | null
          deep_crawl_attempted: boolean | null
          disqualified: boolean | null
          disqualified_at: string | null
          disqualified_notes: string | null
          disqualified_reason: string | null
          dm_email: string | null
          dm_enrich_attempted: boolean | null
          dm_enrich_source: string | null
          dm_enriched_at: string | null
          dm_linkedin: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_blocklist: string[] | null
          dm_phone_type: string | null
          dm_phone_verified: boolean | null
          dm_phone_verified_at: string | null
          dm_role: string | null
          dnc_notes: string | null
          dnc_reason: string | null
          dnc_recorded_at: string | null
          email: string | null
          eod_email_flagged_at: string | null
          eod_email_flagged_by: string | null
          eod_email_sent_at: string | null
          estimated_annual_revenue: string | null
          existing_agency_name: string | null
          existing_agency_notes: string | null
          existing_agency_services: string[] | null
          fbclid: string | null
          follow_up_note: string | null
          gatekeeper_name: string | null
          gatekeeper_notes: string | null
          gatekeeper_role: string | null
          gbp_rating: number | null
          gbraid: string | null
          gclid: string | null
          ghl_contact_id: string | null
          ghl_contact_id_legacy: string | null
          gmb_link: string | null
          gmb_lookup_at: string | null
          gmb_lookup_attempted: boolean | null
          google_rating: number | null
          google_review_count: number | null
          has_existing_agency: boolean | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          has_seo: string | null
          id: string | null
          industry: string | null
          is_archived: boolean | null
          is_dnc: boolean | null
          key_objection: string | null
          key_quote: string | null
          landing_page_url: string | null
          last_call_sentiment: string | null
          last_called_at: string | null
          last_outcome: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at: string | null
          latest_appointment_scheduled_for: string | null
          lead_channel: string | null
          lead_ref: string | null
          lead_source: string | null
          lead_source_dependency: string | null
          lead_type: string | null
          lifecycle_reason: string | null
          lifecycle_stage: string | null
          marketing_pain_points: string | null
          meeting_booked_date: string | null
          merged_into_contact_id: string | null
          mobile_reaches_gatekeeper: boolean | null
          need_identified: string | null
          next_followup_date: string | null
          number_of_trucks_vans: number | null
          objection_notes: string | null
          owner_id: string | null
          phone: string | null
          phone_e164: string | null
          phone_number_quality:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type: string | null
          preferred_contact_method: string | null
          problem_resonance: string | null
          prospect_tier: string | null
          qualified: boolean | null
          qualified_at: string | null
          review_count: number | null
          service_area: string | null
          state: string | null
          state_backfill_at: string | null
          state_backfill_attempted: boolean | null
          state_backfill_result: string | null
          status: string | null
          tags: string[] | null
          team_size: number | null
          team_size_evidence: string | null
          team_size_set_at: string | null
          team_size_source: string | null
          trade_type: string | null
          updated_at: string | null
          uploaded_by: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          voicemail_count: number | null
          wbraid: string | null
          website: string | null
          work_type: string | null
          years_in_business: number | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          abr_attempted?: boolean | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contract_lockin_status?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          need_identified?: string | null
          next_followup_date?: string | null
          number_of_trucks_vans?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          review_count?: number | null
          service_area?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Update: {
          abn?: string | null
          abr_attempted?: boolean | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contract_lockin_status?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          need_identified?: string | null
          next_followup_date?: string | null
          number_of_trucks_vans?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          review_count?: number | null
          service_area?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Relationships: []
      }
      contacts_backup_20261123_names: {
        Row: {
          backed_up_at: string
          contact_id: string
          row: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          contact_id: string
          row: NonNullable<Json>
        }
        Update: {
          backed_up_at?: string
          contact_id?: string
          row?: NonNullable<Json>
        }
        Relationships: []
      }
      contacts_backup_intel_weekly: {
        Row: {
          backed_up_at: string
          contact_id: string
          row: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          contact_id: string
          row: NonNullable<Json>
        }
        Update: {
          backed_up_at?: string
          contact_id?: string
          row?: NonNullable<Json>
        }
        Relationships: []
      }
      contacts_bss_none_reset_20261111: {
        Row: {
          id: string | null
          reset_at: string | null
          value_before_reset: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          reset_at?: string | null
          value_before_reset?: string | null
        }
        Update: {
          id?: string | null
          reset_at?: string | null
          value_before_reset?: string | null
        }
        Relationships: []
      }
      contacts_dir_bleed_backup_20261102: {
        Row: {
          ab_n: number | null
          abn: string | null
          backed_up_at: string | null
          bare: boolean | null
          best_route_to_decision_maker: string | null
          business_name: string | null
          buying_signal_strength: string | null
          clr_abn: boolean | null
          clr_email: boolean | null
          clr_fb: boolean | null
          clr_gads: boolean | null
          clr_name: boolean | null
          clr_phone: boolean | null
          clr_site: boolean | null
          clr_years: boolean | null
          deep_crawl_attempted: boolean | null
          dm_email: string | null
          dm_enrich_attempted: boolean | null
          dm_enrich_source: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_type: string | null
          dm_role: string | null
          em_n: number | null
          gf_f: number | null
          gf_g: number | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          host: string | null
          id: string | null
          is_dir: boolean | null
          nm_n: number | null
          ph_n: number | null
          website: string | null
          years_in_business: number | null
          yi_n: number | null
        }
        ComputedFields: never
        Insert: {
          ab_n?: number | null
          abn?: string | null
          backed_up_at?: string | null
          bare?: boolean | null
          best_route_to_decision_maker?: string | null
          business_name?: string | null
          buying_signal_strength?: string | null
          clr_abn?: boolean | null
          clr_email?: boolean | null
          clr_fb?: boolean | null
          clr_gads?: boolean | null
          clr_name?: boolean | null
          clr_phone?: boolean | null
          clr_site?: boolean | null
          clr_years?: boolean | null
          deep_crawl_attempted?: boolean | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
          dm_role?: string | null
          em_n?: number | null
          gf_f?: number | null
          gf_g?: number | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          host?: string | null
          id?: string | null
          is_dir?: boolean | null
          nm_n?: number | null
          ph_n?: number | null
          website?: string | null
          years_in_business?: number | null
          yi_n?: number | null
        }
        Update: {
          ab_n?: number | null
          abn?: string | null
          backed_up_at?: string | null
          bare?: boolean | null
          best_route_to_decision_maker?: string | null
          business_name?: string | null
          buying_signal_strength?: string | null
          clr_abn?: boolean | null
          clr_email?: boolean | null
          clr_fb?: boolean | null
          clr_gads?: boolean | null
          clr_name?: boolean | null
          clr_phone?: boolean | null
          clr_site?: boolean | null
          clr_years?: boolean | null
          deep_crawl_attempted?: boolean | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
          dm_role?: string | null
          em_n?: number | null
          gf_f?: number | null
          gf_g?: number | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          host?: string | null
          id?: string | null
          is_dir?: boolean | null
          nm_n?: number | null
          ph_n?: number | null
          website?: string | null
          years_in_business?: number | null
          yi_n?: number | null
        }
        Relationships: []
      }
      contacts_tier_backup_20261118: {
        Row: {
          backed_up_at: string | null
          id: string | null
          monthly_revenue: number | null
          monthly_revenue_evidence: string | null
          monthly_revenue_set_at: string | null
          monthly_revenue_source: string | null
          team_size: number | null
          team_size_evidence: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          id?: string | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          team_size?: number | null
          team_size_evidence?: string | null
        }
        Update: {
          backed_up_at?: string | null
          id?: string | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          team_size?: number | null
          team_size_evidence?: string | null
        }
        Relationships: []
      }
      deal_audit: {
        Row: {
          changed_at: string
          changed_by: string | null
          changes: NonNullable<Json>
          contact_id: string | null
          deal_id: string
          id: number
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          changes: NonNullable<Json>
          contact_id?: string | null
          deal_id: string
          id?: never
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          changes?: NonNullable<Json>
          contact_id?: string | null
          deal_id?: string
          id?: never
        }
        Relationships: []
      }
      dialer_lead_locks: {
        Row: {
          contact_id: string
          created_at: string
          expires_at: string
          id: string
          industry: string | null
          session_id: string
          state: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          expires_at: string
          id?: string
          industry?: string | null
          session_id: string
          state?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          industry?: string | null
          session_id?: string
          state?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dialer_lead_locks_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      dialpad_backfill_days: {
        Row: {
          day: string
          requested_at: string | null
        }
        ComputedFields: never
        Insert: {
          day: string
          requested_at?: string | null
        }
        Update: {
          day?: string
          requested_at?: string | null
        }
        Relationships: []
      }
      dialpad_calls: {
        Row: {
          call_log_id: string | null
          call_state: string | null
          contact_id: string | null
          created_at: string
          dialpad_call_id: string
          dialpad_summary: string | null
          direction: string | null
          ended_at: string | null
          external_number: string | null
          id: string
          is_connected: boolean
          recording_id: string | null
          recording_share_created_at: string | null
          recording_share_link: string | null
          recording_share_link_id: string | null
          recording_type: string | null
          recording_url: string | null
          started_at: string | null
          sync_error: string | null
          sync_status: string
          talk_time_seconds: number | null
          total_duration_seconds: number | null
          transcript: string | null
          transcript_synced_at: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          call_log_id?: string | null
          call_state?: string | null
          contact_id?: string | null
          created_at?: string
          dialpad_call_id: string
          dialpad_summary?: string | null
          direction?: string | null
          ended_at?: string | null
          external_number?: string | null
          id?: string
          is_connected?: boolean
          recording_id?: string | null
          recording_share_created_at?: string | null
          recording_share_link?: string | null
          recording_share_link_id?: string | null
          recording_type?: string | null
          recording_url?: string | null
          started_at?: string | null
          sync_error?: string | null
          sync_status?: string
          talk_time_seconds?: number | null
          total_duration_seconds?: number | null
          transcript?: string | null
          transcript_synced_at?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          call_log_id?: string | null
          call_state?: string | null
          contact_id?: string | null
          created_at?: string
          dialpad_call_id?: string
          dialpad_summary?: string | null
          direction?: string | null
          ended_at?: string | null
          external_number?: string | null
          id?: string
          is_connected?: boolean
          recording_id?: string | null
          recording_share_created_at?: string | null
          recording_share_link?: string | null
          recording_share_link_id?: string | null
          recording_type?: string | null
          recording_url?: string | null
          started_at?: string | null
          sync_error?: string | null
          sync_status?: string
          talk_time_seconds?: number | null
          total_duration_seconds?: number | null
          transcript?: string | null
          transcript_synced_at?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dialpad_calls_call_log_id_fkey"
            columns: ["call_log_id"]
            isOneToOne: true
            referencedRelation: "call_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dialpad_calls_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      dialpad_settings: {
        Row: {
          active_caller_id: string | null
          caller_id_checked_at: string | null
          caller_id_error: string | null
          caller_id_set_at: string | null
          created_at: string
          dialpad_phone_number: string | null
          dialpad_user_id: string
          id: string
          is_active: boolean
          rotation_dial_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_caller_id?: string | null
          caller_id_checked_at?: string | null
          caller_id_error?: string | null
          caller_id_set_at?: string | null
          created_at?: string
          dialpad_phone_number?: string | null
          dialpad_user_id: string
          id?: string
          is_active?: boolean
          rotation_dial_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          active_caller_id?: string | null
          caller_id_checked_at?: string | null
          caller_id_error?: string | null
          caller_id_set_at?: string | null
          created_at?: string
          dialpad_phone_number?: string | null
          dialpad_user_id?: string
          id?: string
          is_active?: boolean
          rotation_dial_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      dialpad_sync_state: {
        Row: {
          cursor: string | null
          done: boolean
          key: string
          last_error: string | null
          last_linked: number | null
          last_pulled: number | null
          last_run_at: string | null
          last_synced_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cursor?: string | null
          done?: boolean
          key: string
          last_error?: string | null
          last_linked?: number | null
          last_pulled?: number | null
          last_run_at?: string | null
          last_synced_at?: string | null
          updated_at?: string
        }
        Update: {
          cursor?: string | null
          done?: boolean
          key?: string
          last_error?: string | null
          last_linked?: number | null
          last_pulled?: number | null
          last_run_at?: string | null
          last_synced_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      dm_bleed_backup_20260915: {
        Row: {
          backed_up_at: string
          best_route_to_decision_maker: string | null
          business_name: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_type: string | null
          id: string | null
          phone: string | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          best_route_to_decision_maker?: string | null
          business_name?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
          id?: string | null
          phone?: string | null
          reason?: string | null
        }
        Update: {
          backed_up_at?: string
          best_route_to_decision_maker?: string | null
          business_name?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
          id?: string | null
          phone?: string | null
          reason?: string | null
        }
        Relationships: []
      }
      dm_name_cleanup_backup: {
        Row: {
          backed_up_at: string | null
          business_name: string | null
          id: string | null
          old_dm_name: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          business_name?: string | null
          id?: string | null
          old_dm_name?: string | null
        }
        Update: {
          backed_up_at?: string | null
          business_name?: string | null
          id?: string | null
          old_dm_name?: string | null
        }
        Relationships: []
      }
      dm_phone_dedupe_backup: {
        Row: {
          backed_up_at: string | null
          best_route_to_decision_maker: string | null
          dm_phone: string | null
          dm_phone_type: string | null
          id: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          best_route_to_decision_maker?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
          id?: string | null
        }
        Update: {
          backed_up_at?: string | null
          best_route_to_decision_maker?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
          id?: string | null
        }
        Relationships: []
      }
      dm_selfdup_backup: {
        Row: {
          backed_up_at: string | null
          contact_id: string | null
          dm_phone: string | null
          dm_phone_type: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          contact_id?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
        }
        Update: {
          backed_up_at?: string | null
          contact_id?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
        }
        Relationships: []
      }
      dup_merge_backup_20260805: {
        Row: {
          abn: string | null
          abr_attempted: boolean | null
          agreed_next_steps: string | null
          authority_level: string | null
          backed_up_at: string | null
          best_route_to_decision_maker: string | null
          best_time_to_call: string | null
          budget_indication: string | null
          business_name: string | null
          business_size: string | null
          buying_signal_strength: string | null
          buying_timeline: string | null
          call_attempt_count: number | null
          city: string | null
          client_follow_up_date: string | null
          client_follow_up_note: string | null
          contact_person: string | null
          created_at: string | null
          deep_crawl_attempted: boolean | null
          disqualified: boolean | null
          disqualified_at: string | null
          disqualified_notes: string | null
          disqualified_reason: string | null
          dm_email: string | null
          dm_enrich_attempted: boolean | null
          dm_enrich_source: string | null
          dm_enriched_at: string | null
          dm_linkedin: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_type: string | null
          dm_role: string | null
          dnc_notes: string | null
          dnc_reason: string | null
          dnc_recorded_at: string | null
          email: string | null
          existing_agency_name: string | null
          existing_agency_notes: string | null
          existing_agency_services: string[] | null
          follow_up_note: string | null
          gatekeeper_name: string | null
          gatekeeper_notes: string | null
          gbp_rating: number | null
          ghl_contact_id: string | null
          ghl_contact_id_legacy: string | null
          gmb_link: string | null
          google_rating: number | null
          google_review_count: number | null
          has_existing_agency: boolean | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          has_seo: string | null
          id: string | null
          industry: string | null
          is_archived: boolean | null
          is_dnc: boolean | null
          key_quote: string | null
          last_call_sentiment: string | null
          last_called_at: string | null
          last_outcome: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at: string | null
          latest_appointment_scheduled_for: string | null
          lead_channel: string | null
          lead_source: string | null
          lead_type: string | null
          lifecycle_reason: string | null
          lifecycle_stage: string | null
          meeting_booked_date: string | null
          merged_into_contact_id: string | null
          mobile_reaches_gatekeeper: boolean | null
          next_followup_date: string | null
          owner_id: string | null
          phone: string | null
          phone_e164: string | null
          phone_number_quality:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type: string | null
          prospect_tier: string | null
          review_count: number | null
          state: string | null
          status: string | null
          tags: string[] | null
          trade_type: string | null
          updated_at: string | null
          uploaded_by: string | null
          voicemail_count: number | null
          website: string | null
          work_type: string | null
          years_in_business: number | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          abr_attempted?: boolean | null
          agreed_next_steps?: string | null
          authority_level?: string | null
          backed_up_at?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          contact_person?: string | null
          created_at?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gbp_rating?: number | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          key_quote?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_source?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          next_followup_date?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          prospect_tier?: string | null
          review_count?: number | null
          state?: string | null
          status?: string | null
          tags?: string[] | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          voicemail_count?: number | null
          website?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Update: {
          abn?: string | null
          abr_attempted?: boolean | null
          agreed_next_steps?: string | null
          authority_level?: string | null
          backed_up_at?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          contact_person?: string | null
          created_at?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_type?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gbp_rating?: number | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          key_quote?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_source?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          next_followup_date?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          prospect_tier?: string | null
          review_count?: number | null
          state?: string | null
          status?: string | null
          tags?: string[] | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          voicemail_count?: number | null
          website?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Relationships: []
      }
      dup_merge_plan_20260805: {
        Row: {
          business_name: string | null
          call_attempt_count: number | null
          city: string | null
          created_at: string | null
          dm_key: string | null
          dm_name: string | null
          dm_phone: string | null
          dup_key: string | null
          email: string | null
          ghl_contact_id: string | null
          id: string | null
          industry: string | null
          is_dnc: boolean | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          lifecycle_stage: string | null
          name_key: string | null
          phone_e164: string | null
          prospect_tier: string | null
          rn: number | null
          score: number | null
          state: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          call_attempt_count?: number | null
          city?: string | null
          created_at?: string | null
          dm_key?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dup_key?: string | null
          email?: string | null
          ghl_contact_id?: string | null
          id?: string | null
          industry?: string | null
          is_dnc?: boolean | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          lifecycle_stage?: string | null
          name_key?: string | null
          phone_e164?: string | null
          prospect_tier?: string | null
          rn?: number | null
          score?: number | null
          state?: string | null
          website?: string | null
        }
        Update: {
          business_name?: string | null
          call_attempt_count?: number | null
          city?: string | null
          created_at?: string | null
          dm_key?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dup_key?: string | null
          email?: string | null
          ghl_contact_id?: string | null
          id?: string | null
          industry?: string | null
          is_dnc?: boolean | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          lifecycle_stage?: string | null
          name_key?: string | null
          phone_e164?: string | null
          prospect_tier?: string | null
          rn?: number | null
          score?: number | null
          state?: string | null
          website?: string | null
        }
        Relationships: []
      }
      dup_merge_safe_20260805: {
        Row: {
          business_name: string | null
          call_attempt_count: number | null
          city: string | null
          created_at: string | null
          dm_key: string | null
          dm_name: string | null
          dm_phone: string | null
          dup_key: string | null
          email: string | null
          ghl_contact_id: string | null
          id: string | null
          industry: string | null
          is_dnc: boolean | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          lifecycle_stage: string | null
          name_key: string | null
          phone_e164: string | null
          prospect_tier: string | null
          rn: number | null
          score: number | null
          state: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          call_attempt_count?: number | null
          city?: string | null
          created_at?: string | null
          dm_key?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dup_key?: string | null
          email?: string | null
          ghl_contact_id?: string | null
          id?: string | null
          industry?: string | null
          is_dnc?: boolean | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          lifecycle_stage?: string | null
          name_key?: string | null
          phone_e164?: string | null
          prospect_tier?: string | null
          rn?: number | null
          score?: number | null
          state?: string | null
          website?: string | null
        }
        Update: {
          business_name?: string | null
          call_attempt_count?: number | null
          city?: string | null
          created_at?: string | null
          dm_key?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dup_key?: string | null
          email?: string | null
          ghl_contact_id?: string | null
          id?: string | null
          industry?: string | null
          is_dnc?: boolean | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          lifecycle_stage?: string | null
          name_key?: string | null
          phone_e164?: string | null
          prospect_tier?: string | null
          rn?: number | null
          score?: number | null
          state?: string | null
          website?: string | null
        }
        Relationships: []
      }
      enrichment_ai_budget: {
        Row: {
          calls_used: number
          created_at: string
          daily_cap: number
          day: string
          id: string
          kind: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calls_used?: number
          created_at?: string
          daily_cap?: number
          day?: string
          id?: string
          kind?: string
          updated_at?: string
        }
        Update: {
          calls_used?: number
          created_at?: string
          daily_cap?: number
          day?: string
          id?: string
          kind?: string
          updated_at?: string
        }
        Relationships: []
      }
      eod_reports: {
        Row: {
          auto_metrics: Json | null
          commitments: string[]
          created_at: string
          do_differently: string | null
          energy_rating: number | null
          flagged_metric: Json | null
          flagged_response: string | null
          id: string
          manager_comment: string | null
          manager_commented_at: string | null
          manager_id: string | null
          precall_checklist_done: boolean | null
          recordings_reviewed: number | null
          report_date: string
          right_headspace: boolean | null
          script_reviewed_morning: boolean | null
          script_reviewed_tonight: boolean | null
          submitted_at: string
          takeaways: string[]
          updated_at: string
          user_id: string
          went_well: string | null
        }
        ComputedFields: never
        Insert: {
          auto_metrics?: Json | null
          commitments?: string[]
          created_at?: string
          do_differently?: string | null
          energy_rating?: number | null
          flagged_metric?: Json | null
          flagged_response?: string | null
          id?: string
          manager_comment?: string | null
          manager_commented_at?: string | null
          manager_id?: string | null
          precall_checklist_done?: boolean | null
          recordings_reviewed?: number | null
          report_date: string
          right_headspace?: boolean | null
          script_reviewed_morning?: boolean | null
          script_reviewed_tonight?: boolean | null
          submitted_at?: string
          takeaways?: string[]
          updated_at?: string
          user_id: string
          went_well?: string | null
        }
        Update: {
          auto_metrics?: Json | null
          commitments?: string[]
          created_at?: string
          do_differently?: string | null
          energy_rating?: number | null
          flagged_metric?: Json | null
          flagged_response?: string | null
          id?: string
          manager_comment?: string | null
          manager_commented_at?: string | null
          manager_id?: string | null
          precall_checklist_done?: boolean | null
          recordings_reviewed?: number | null
          report_date?: string
          right_headspace?: boolean | null
          script_reviewed_morning?: boolean | null
          script_reviewed_tonight?: boolean | null
          submitted_at?: string
          takeaways?: string[]
          updated_at?: string
          user_id?: string
          went_well?: string | null
        }
        Relationships: []
      }
      fathom_connections: {
        Row: {
          api_key: string
          created_at: string
          last_error: string | null
          last_synced_at: string | null
          status: string
          updated_at: string
          user_id: string
          webhook_secret: string | null
        }
        ComputedFields: never
        Insert: {
          api_key: string
          created_at?: string
          last_error?: string | null
          last_synced_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
          webhook_secret?: string | null
        }
        Update: {
          api_key?: string
          created_at?: string
          last_error?: string | null
          last_synced_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          webhook_secret?: string | null
        }
        Relationships: []
      }
      fathom_meetings: {
        Row: {
          attendees: NonNullable<Json>
          created_at: string
          end_at: string | null
          fathom_id: string
          match_confidence: string | null
          pipeline_item_id: string | null
          share_url: string | null
          start_at: string | null
          summary: string | null
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attendees?: NonNullable<Json>
          created_at?: string
          end_at?: string | null
          fathom_id: string
          match_confidence?: string | null
          pipeline_item_id?: string | null
          share_url?: string | null
          start_at?: string | null
          summary?: string | null
          title?: string | null
          user_id: string
        }
        Update: {
          attendees?: NonNullable<Json>
          created_at?: string
          end_at?: string | null
          fathom_id?: string
          match_confidence?: string | null
          pipeline_item_id?: string | null
          share_url?: string | null
          start_at?: string | null
          summary?: string | null
          title?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fathom_meetings_pipeline_item_id_fkey"
            columns: ["pipeline_item_id"]
            isOneToOne: false
            referencedRelation: "pipeline_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fathom_meetings_pipeline_item_id_fkey"
            columns: ["pipeline_item_id"]
            isOneToOne: false
            referencedRelation: "v_verbal_signed_paid"
            referencedColumns: ["pipeline_item_id"]
          },
        ]
      }
      ghl_appointments: {
        Row: {
          appointment_status: string | null
          attributed_at: string | null
          attributed_channel: string | null
          attributed_source: string | null
          booked_at: string | null
          calendar_id: string
          calendar_name: string | null
          contact_id: string | null
          created_at: string
          created_by_source: string | null
          end_time: string | null
          ghl_assigned_user_id: string | null
          ghl_contact_id: string | null
          ghl_event_id: string
          ghl_updated_at: string | null
          id: string
          meeting_link: string | null
          original_start_time: string | null
          outcome: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          outcome_recorded_by: string | null
          raw: Json | null
          reschedule_count: number
          start_time: string | null
          synced_at: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_status?: string | null
          attributed_at?: string | null
          attributed_channel?: string | null
          attributed_source?: string | null
          booked_at?: string | null
          calendar_id: string
          calendar_name?: string | null
          contact_id?: string | null
          created_at?: string
          created_by_source?: string | null
          end_time?: string | null
          ghl_assigned_user_id?: string | null
          ghl_contact_id?: string | null
          ghl_event_id: string
          ghl_updated_at?: string | null
          id?: string
          meeting_link?: string | null
          original_start_time?: string | null
          outcome?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          outcome_recorded_by?: string | null
          raw?: Json | null
          reschedule_count?: number
          start_time?: string | null
          synced_at?: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          appointment_status?: string | null
          attributed_at?: string | null
          attributed_channel?: string | null
          attributed_source?: string | null
          booked_at?: string | null
          calendar_id?: string
          calendar_name?: string | null
          contact_id?: string | null
          created_at?: string
          created_by_source?: string | null
          end_time?: string | null
          ghl_assigned_user_id?: string | null
          ghl_contact_id?: string | null
          ghl_event_id?: string
          ghl_updated_at?: string | null
          id?: string
          meeting_link?: string | null
          original_start_time?: string | null
          outcome?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          outcome_recorded_by?: string | null
          raw?: Json | null
          reschedule_count?: number
          start_time?: string | null
          synced_at?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ghl_calls: {
        Row: {
          alt_id: string
          conversation_id: string | null
          created_at: string
          direction: string | null
          duration_seconds: number
          ghl_contact_id: string | null
          ghl_message_id: string | null
          ghl_user_id: string | null
          id: string
          occurred_at: string
          raw: Json | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt_id: string
          conversation_id?: string | null
          created_at?: string
          direction?: string | null
          duration_seconds?: number
          ghl_contact_id?: string | null
          ghl_message_id?: string | null
          ghl_user_id?: string | null
          id?: string
          occurred_at: string
          raw?: Json | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          alt_id?: string
          conversation_id?: string | null
          created_at?: string
          direction?: string | null
          duration_seconds?: number
          ghl_contact_id?: string | null
          ghl_message_id?: string | null
          ghl_user_id?: string | null
          id?: string
          occurred_at?: string
          raw?: Json | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ghl_contact_push_log_20261123: {
        Row: {
          attempts: number | null
          contact_id: string | null
          detail: string | null
          done_at: string | null
          enqueued_at: string | null
          ghl_contact_id: string | null
          kind: string | null
          new_number: string | null
          old_numbers: string[] | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          contact_id?: string | null
          detail?: string | null
          done_at?: string | null
          enqueued_at?: string | null
          ghl_contact_id?: string | null
          kind?: string | null
          new_number?: string | null
          old_numbers?: string[] | null
          status?: string | null
        }
        Update: {
          attempts?: number | null
          contact_id?: string | null
          detail?: string | null
          done_at?: string | null
          enqueued_at?: string | null
          ghl_contact_id?: string | null
          kind?: string | null
          new_number?: string | null
          old_numbers?: string[] | null
          status?: string | null
        }
        Relationships: []
      }
      ghl_contact_push_log_20261126: {
        Row: {
          attempts: number | null
          contact_id: string | null
          detail: string | null
          done_at: string | null
          enqueued_at: string | null
          ghl_contact_id: string | null
          kind: string | null
          new_number: string | null
          old_numbers: string[] | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          contact_id?: string | null
          detail?: string | null
          done_at?: string | null
          enqueued_at?: string | null
          ghl_contact_id?: string | null
          kind?: string | null
          new_number?: string | null
          old_numbers?: string[] | null
          status?: string | null
        }
        Update: {
          attempts?: number | null
          contact_id?: string | null
          detail?: string | null
          done_at?: string | null
          enqueued_at?: string | null
          ghl_contact_id?: string | null
          kind?: string | null
          new_number?: string | null
          old_numbers?: string[] | null
          status?: string | null
        }
        Relationships: []
      }
      ghl_contact_push_log_20261127: {
        Row: {
          attempts: number | null
          contact_id: string | null
          detail: string | null
          done_at: string | null
          enqueued_at: string | null
          ghl_contact_id: string | null
          kind: string | null
          new_number: string | null
          old_numbers: string[] | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          contact_id?: string | null
          detail?: string | null
          done_at?: string | null
          enqueued_at?: string | null
          ghl_contact_id?: string | null
          kind?: string | null
          new_number?: string | null
          old_numbers?: string[] | null
          status?: string | null
        }
        Update: {
          attempts?: number | null
          contact_id?: string | null
          detail?: string | null
          done_at?: string | null
          enqueued_at?: string | null
          ghl_contact_id?: string | null
          kind?: string | null
          new_number?: string | null
          old_numbers?: string[] | null
          status?: string | null
        }
        Relationships: []
      }
      ghl_contact_push_queue: {
        Row: {
          attempts: number
          contact_id: string
          detail: string | null
          done_at: string | null
          enqueued_at: string
          ghl_contact_id: string | null
          kind: string
          new_number: string | null
          old_numbers: string[]
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          contact_id: string
          detail?: string | null
          done_at?: string | null
          enqueued_at?: string
          ghl_contact_id?: string | null
          kind: string
          new_number?: string | null
          old_numbers?: string[]
          status?: string
        }
        Update: {
          attempts?: number
          contact_id?: string
          detail?: string | null
          done_at?: string | null
          enqueued_at?: string
          ghl_contact_id?: string | null
          kind?: string
          new_number?: string | null
          old_numbers?: string[]
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ghl_contact_push_queue_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      ghl_field_map: {
        Row: {
          dialer_column: string | null
          dialer_table: string | null
          ghl_data_type: string
          ghl_field_key: string
          ghl_folder: string
          ghl_label: string
          notes: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          dialer_column?: string | null
          dialer_table?: string | null
          ghl_data_type: string
          ghl_field_key: string
          ghl_folder: string
          ghl_label: string
          notes?: string | null
          status?: string
        }
        Update: {
          dialer_column?: string | null
          dialer_table?: string | null
          ghl_data_type?: string
          ghl_field_key?: string
          ghl_folder?: string
          ghl_label?: string
          notes?: string | null
          status?: string
        }
        Relationships: []
      }
      ghl_import_exclude: {
        Row: {
          ghl_id: string
        }
        ComputedFields: never
        Insert: {
          ghl_id: string
        }
        Update: {
          ghl_id?: string
        }
        Relationships: []
      }
      ghl_import_state: {
        Row: {
          cursor: Json | null
          done: boolean
          id: number
          imported: number
          skipped_dupe: number
          skipped_excluded: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cursor?: Json | null
          done?: boolean
          id?: number
          imported?: number
          skipped_dupe?: number
          skipped_excluded?: number
          updated_at?: string
        }
        Update: {
          cursor?: Json | null
          done?: boolean
          id?: number
          imported?: number
          skipped_dupe?: number
          skipped_excluded?: number
          updated_at?: string
        }
        Relationships: []
      }
      ghl_name_push_queue: {
        Row: {
          attempts: number
          contact_id: string
          done_at: string | null
          enqueued_at: string
          last_error: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          contact_id: string
          done_at?: string | null
          enqueued_at?: string
          last_error?: string | null
          status?: string
        }
        Update: {
          attempts?: number
          contact_id?: string
          done_at?: string | null
          enqueued_at?: string
          last_error?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ghl_name_push_queue_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      ghl_note_deletions: {
        Row: {
          attempt_count: number
          contact_note_id: string
          created_at: string
          ghl_contact_id: string
          ghl_note_id: string
          id: string
          last_error: string | null
          next_retry_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          contact_note_id: string
          created_at?: string
          ghl_contact_id: string
          ghl_note_id: string
          id?: string
          last_error?: string | null
          next_retry_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          contact_note_id?: string
          created_at?: string
          ghl_contact_id?: string
          ghl_note_id?: string
          id?: string
          last_error?: string | null
          next_retry_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ghl_sync_jobs: {
        Row: {
          batch_size: number
          created_at: string
          created_by: string
          current_offset: number
          delay_ms: number
          failed: number
          finished_at: string | null
          heartbeat_at: string
          id: string
          last_batch_ms: number
          last_error: string | null
          linked: number
          mode: string
          processed: number
          skipped: number
          started_at: string | null
          status: string
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_size?: number
          created_at?: string
          created_by: string
          current_offset?: number
          delay_ms?: number
          failed?: number
          finished_at?: string | null
          heartbeat_at?: string
          id?: string
          last_batch_ms?: number
          last_error?: string | null
          linked?: number
          mode: string
          processed?: number
          skipped?: number
          started_at?: string | null
          status?: string
          total?: number
          updated_at?: string
        }
        Update: {
          batch_size?: number
          created_at?: string
          created_by?: string
          current_offset?: number
          delay_ms?: number
          failed?: number
          finished_at?: string | null
          heartbeat_at?: string
          id?: string
          last_batch_ms?: number
          last_error?: string | null
          linked?: number
          mode?: string
          processed?: number
          skipped?: number
          started_at?: string | null
          status?: string
          total?: number
          updated_at?: string
        }
        Relationships: []
      }
      ghl_sync_state: {
        Row: {
          key: string
          last_error: string | null
          last_pulled: number | null
          last_run_at: string | null
          last_stored: number | null
          last_synced_at: string | null
          last_unmapped: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          key: string
          last_error?: string | null
          last_pulled?: number | null
          last_run_at?: string | null
          last_stored?: number | null
          last_synced_at?: string | null
          last_unmapped?: Json | null
          updated_at?: string
        }
        Update: {
          key?: string
          last_error?: string | null
          last_pulled?: number | null
          last_run_at?: string | null
          last_stored?: number | null
          last_synced_at?: string | null
          last_unmapped?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      ghl_users: {
        Row: {
          created_at: string
          email: string | null
          first_name: string | null
          ghl_role: string | null
          ghl_type: string | null
          ghl_user_id: string
          is_active: boolean
          is_deleted: boolean
          last_name: string | null
          name: string | null
          needs_dialpad: boolean
          phone: string | null
          provisioned_user_id: string | null
          synced_at: string
          takes_meetings: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          ghl_role?: string | null
          ghl_type?: string | null
          ghl_user_id: string
          is_active?: boolean
          is_deleted?: boolean
          last_name?: string | null
          name?: string | null
          needs_dialpad?: boolean
          phone?: string | null
          provisioned_user_id?: string | null
          synced_at?: string
          takes_meetings?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          ghl_role?: string | null
          ghl_type?: string | null
          ghl_user_id?: string
          is_active?: boolean
          is_deleted?: boolean
          last_name?: string | null
          name?: string | null
          needs_dialpad?: boolean
          phone?: string | null
          provisioned_user_id?: string | null
          synced_at?: string
          takes_meetings?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      junk_archive_preview: {
        Row: {
          business_name: string | null
          id: string | null
          lead_type: string | null
          phone: string | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          id?: string | null
          lead_type?: string | null
          phone?: string | null
          reason?: string | null
        }
        Update: {
          business_name?: string | null
          id?: string | null
          lead_type?: string | null
          phone?: string | null
          reason?: string | null
        }
        Relationships: []
      }
      kpi_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      lead_intel_source_20261111: {
        Row: {
          business_name: string | null
          calls: number | null
          contact_id: string
          slice: number
          transcripts: string
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          calls?: number | null
          contact_id: string
          slice: number
          transcripts: string
        }
        Update: {
          business_name?: string | null
          calls?: number | null
          contact_id?: string
          slice?: number
          transcripts?: string
        }
        Relationships: []
      }
      lead_intel_source_b2: {
        Row: {
          business_name: string | null
          calls: number | null
          contact_id: string
          kind: string | null
          slice: number
          transcripts: string
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          calls?: number | null
          contact_id: string
          kind?: string | null
          slice: number
          transcripts: string
        }
        Update: {
          business_name?: string | null
          calls?: number | null
          contact_id?: string
          kind?: string | null
          slice?: number
          transcripts?: string
        }
        Relationships: []
      }
      lead_intel_source_weekly: {
        Row: {
          business_name: string | null
          calls: number | null
          contact_id: string
          slice: number
          transcripts: string
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          calls?: number | null
          contact_id: string
          slice: number
          transcripts: string
        }
        Update: {
          business_name?: string | null
          calls?: number | null
          contact_id?: string
          slice?: number
          transcripts?: string
        }
        Relationships: []
      }
      lead_intel_staging_20261111: {
        Row: {
          brief: string | null
          classified_by: string | null
          contact_id: string
          created_at: string
          data: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          classified_by?: string | null
          contact_id: string
          created_at?: string
          data?: NonNullable<Json>
        }
        Update: {
          brief?: string | null
          classified_by?: string | null
          contact_id?: string
          created_at?: string
          data?: NonNullable<Json>
        }
        Relationships: []
      }
      lead_intel_staging_b2: {
        Row: {
          brief: string | null
          classified_by: string | null
          contact_id: string
          created_at: string
          data: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          classified_by?: string | null
          contact_id: string
          created_at?: string
          data?: NonNullable<Json>
        }
        Update: {
          brief?: string | null
          classified_by?: string | null
          contact_id?: string
          created_at?: string
          data?: NonNullable<Json>
        }
        Relationships: []
      }
      lead_intel_staging_weekly: {
        Row: {
          brief: string | null
          classified_by: string | null
          contact_id: string
          created_at: string
          data: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          classified_by?: string | null
          contact_id: string
          created_at?: string
          data?: NonNullable<Json>
        }
        Update: {
          brief?: string | null
          classified_by?: string | null
          contact_id?: string
          created_at?: string
          data?: NonNullable<Json>
        }
        Relationships: []
      }
      lead_name_source_20261123: {
        Row: {
          authority_level: string | null
          business_name: string | null
          contact_id: string
          contact_person: string | null
          slice: number
          transcripts: string
        }
        ComputedFields: never
        Insert: {
          authority_level?: string | null
          business_name?: string | null
          contact_id: string
          contact_person?: string | null
          slice: number
          transcripts: string
        }
        Update: {
          authority_level?: string | null
          business_name?: string | null
          contact_id?: string
          contact_person?: string | null
          slice?: number
          transcripts?: string
        }
        Relationships: []
      }
      lead_name_staging_20261123: {
        Row: {
          classified_by: string | null
          contact_id: string
          created_at: string
          dm_name: string | null
          dm_role: string | null
          evidence: string | null
        }
        ComputedFields: never
        Insert: {
          classified_by?: string | null
          contact_id: string
          created_at?: string
          dm_name?: string | null
          dm_role?: string | null
          evidence?: string | null
        }
        Update: {
          classified_by?: string | null
          contact_id?: string
          created_at?: string
          dm_name?: string | null
          dm_role?: string | null
          evidence?: string | null
        }
        Relationships: []
      }
      legacy_ghl_contacts: {
        Row: {
          company_name: string | null
          custom_fields: Json | null
          date_added: string | null
          dnd: boolean | null
          email: string | null
          fetched_at: string
          first_name: string | null
          id: string
          last_name: string | null
          phone: string | null
          raw: Json | null
          source: string | null
          tags: string[] | null
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          custom_fields?: Json | null
          date_added?: string | null
          dnd?: boolean | null
          email?: string | null
          fetched_at?: string
          first_name?: string | null
          id: string
          last_name?: string | null
          phone?: string | null
          raw?: Json | null
          source?: string | null
          tags?: string[] | null
        }
        Update: {
          company_name?: string | null
          custom_fields?: Json | null
          date_added?: string | null
          dnd?: boolean | null
          email?: string | null
          fetched_at?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          phone?: string | null
          raw?: Json | null
          source?: string | null
          tags?: string[] | null
        }
        Relationships: []
      }
      legacy_ghl_notes: {
        Row: {
          body: string | null
          contact_id: string | null
          created_at_ghl: string | null
          created_by: string | null
          fetched_at: string
          id: string
          raw: Json | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          contact_id?: string | null
          created_at_ghl?: string | null
          created_by?: string | null
          fetched_at?: string
          id: string
          raw?: Json | null
        }
        Update: {
          body?: string | null
          contact_id?: string | null
          created_at_ghl?: string | null
          created_by?: string | null
          fetched_at?: string
          id?: string
          raw?: Json | null
        }
        Relationships: []
      }
      legacy_ghl_opportunities: {
        Row: {
          assigned_to: string | null
          contact_email: string | null
          contact_id: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at_ghl: string | null
          custom_fields: Json | null
          fetched_at: string
          id: string
          lost_reason_id: string | null
          lost_reason_name: string | null
          monetary_value: number | null
          name: string | null
          pipeline_id: string | null
          pipeline_stage_id: string | null
          raw: Json | null
          source: string | null
          stage_name: string | null
          status: string | null
          tags: string[] | null
          updated_at_ghl: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          contact_email?: string | null
          contact_id?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at_ghl?: string | null
          custom_fields?: Json | null
          fetched_at?: string
          id: string
          lost_reason_id?: string | null
          lost_reason_name?: string | null
          monetary_value?: number | null
          name?: string | null
          pipeline_id?: string | null
          pipeline_stage_id?: string | null
          raw?: Json | null
          source?: string | null
          stage_name?: string | null
          status?: string | null
          tags?: string[] | null
          updated_at_ghl?: string | null
        }
        Update: {
          assigned_to?: string | null
          contact_email?: string | null
          contact_id?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at_ghl?: string | null
          custom_fields?: Json | null
          fetched_at?: string
          id?: string
          lost_reason_id?: string | null
          lost_reason_name?: string | null
          monetary_value?: number | null
          name?: string | null
          pipeline_id?: string | null
          pipeline_stage_id?: string | null
          raw?: Json | null
          source?: string | null
          stage_name?: string | null
          status?: string | null
          tags?: string[] | null
          updated_at_ghl?: string | null
        }
        Relationships: []
      }
      legacy_ghl_pipelines: {
        Row: {
          fetched_at: string
          id: string
          name: string | null
          raw: Json | null
          stages: Json | null
        }
        ComputedFields: never
        Insert: {
          fetched_at?: string
          id: string
          name?: string | null
          raw?: Json | null
          stages?: Json | null
        }
        Update: {
          fetched_at?: string
          id?: string
          name?: string | null
          raw?: Json | null
          stages?: Json | null
        }
        Relationships: []
      }
      lms_courses: {
        Row: {
          blurb: string | null
          cover_url: string | null
          created_at: string
          created_by: string | null
          id: string
          industry: string | null
          published: boolean
          slug: string
          sort: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blurb?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          industry?: string | null
          published?: boolean
          slug: string
          sort?: number
          title: string
          updated_at?: string
        }
        Update: {
          blurb?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          industry?: string | null
          published?: boolean
          slug?: string
          sort?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      lms_lesson_progress: {
        Row: {
          completed_at: string
          lesson_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          lesson_id: string
          user_id: string
        }
        Update: {
          completed_at?: string
          lesson_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lms_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lms_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_lessons: {
        Row: {
          body: string | null
          component: string | null
          course_id: string
          created_at: string
          created_by: string | null
          id: string
          loom_review_id: string | null
          published: boolean
          resources: NonNullable<Json>
          section: string
          sort: number
          title: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          component?: string | null
          course_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          loom_review_id?: string | null
          published?: boolean
          resources?: NonNullable<Json>
          section?: string
          sort?: number
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          body?: string | null
          component?: string | null
          course_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          loom_review_id?: string | null
          published?: boolean
          resources?: NonNullable<Json>
          section?: string
          sort?: number
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lms_lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "lms_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_lessons_loom_review_id_fkey"
            columns: ["loom_review_id"]
            isOneToOne: false
            referencedRelation: "loom_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_lessons_backup_20261031_ryder: {
        Row: {
          backed_up_at: string | null
          body: string | null
          component: string | null
          course_id: string | null
          created_at: string | null
          created_by: string | null
          id: string | null
          published: boolean | null
          resources: Json | null
          section: string | null
          sort: number | null
          title: string | null
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          body?: string | null
          component?: string | null
          course_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string | null
          published?: boolean | null
          resources?: Json | null
          section?: string | null
          sort?: number | null
          title?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          backed_up_at?: string | null
          body?: string | null
          component?: string | null
          course_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string | null
          published?: boolean | null
          resources?: Json | null
          section?: string | null
          sort?: number | null
          title?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      lms_lessons_backup_20261123: {
        Row: {
          body: string | null
          component: string | null
          course_id: string | null
          created_at: string | null
          created_by: string | null
          id: string | null
          loom_review_id: string | null
          published: boolean | null
          resources: Json | null
          section: string | null
          sort: number | null
          title: string | null
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          component?: string | null
          course_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string | null
          loom_review_id?: string | null
          published?: boolean | null
          resources?: Json | null
          section?: string | null
          sort?: number | null
          title?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          body?: string | null
          component?: string | null
          course_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string | null
          loom_review_id?: string | null
          published?: boolean | null
          resources?: Json | null
          section?: string | null
          sort?: number | null
          title?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      lms_lessons_backup_20261124_tiedown: {
        Row: {
          body: string | null
          component: string | null
          course_id: string | null
          created_at: string | null
          created_by: string | null
          id: string | null
          loom_review_id: string | null
          published: boolean | null
          resources: Json | null
          section: string | null
          sort: number | null
          title: string | null
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          component?: string | null
          course_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string | null
          loom_review_id?: string | null
          published?: boolean | null
          resources?: Json | null
          section?: string | null
          sort?: number | null
          title?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          body?: string | null
          component?: string | null
          course_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string | null
          loom_review_id?: string | null
          published?: boolean | null
          resources?: Json | null
          section?: string | null
          sort?: number | null
          title?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      loom_review_calls: {
        Row: {
          call_log_id: string | null
          id: string
          label: string | null
          note: string | null
          review_id: string
          sort: number
          url: string | null
        }
        ComputedFields: never
        Insert: {
          call_log_id?: string | null
          id?: string
          label?: string | null
          note?: string | null
          review_id: string
          sort?: number
          url?: string | null
        }
        Update: {
          call_log_id?: string | null
          id?: string
          label?: string | null
          note?: string | null
          review_id?: string
          sort?: number
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loom_review_calls_call_log_id_fkey"
            columns: ["call_log_id"]
            isOneToOne: false
            referencedRelation: "call_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loom_review_calls_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "loom_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      loom_review_recipients: {
        Row: {
          created_at: string
          review_id: string
          seen_at: string | null
          user_id: string
          watched_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          review_id: string
          seen_at?: string | null
          user_id: string
          watched_at?: string | null
        }
        Update: {
          created_at?: string
          review_id?: string
          seen_at?: string | null
          user_id?: string
          watched_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loom_review_recipients_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "loom_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      loom_reviews: {
        Row: {
          created_at: string
          created_by: string
          duration_seconds: number | null
          id: string
          loom_url: string
          notes: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          duration_seconds?: number | null
          id?: string
          loom_url: string
          notes?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          duration_seconds?: number | null
          id?: string
          loom_url?: string
          notes?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      manager_one_on_ones: {
        Row: {
          action_items: string | null
          created_at: string
          id: string
          manager_id: string
          meeting_date: string
          notes: string | null
          rep_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_items?: string | null
          created_at?: string
          id?: string
          manager_id?: string
          meeting_date?: string
          notes?: string | null
          rep_user_id: string
          updated_at?: string
        }
        Update: {
          action_items?: string | null
          created_at?: string
          id?: string
          manager_id?: string
          meeting_date?: string
          notes?: string | null
          rep_user_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      matteo_closed_plan_20261123: {
        Row: {
          abn: string | null
          abr_attempted: boolean | null
          address1: string | null
          agency_satisfaction: string | null
          agreed_next_steps: string | null
          annual_revenue: string | null
          appointment_status: string | null
          authority_level: string | null
          best_route_to_decision_maker: string | null
          best_time_to_call: string | null
          booking_tier: string | null
          brand: string | null
          budget_indication: string | null
          business_name: string | null
          business_size: string | null
          buying_signal_strength: string | null
          buying_timeline: string | null
          call_attempt_count: number | null
          call_intel_at: string | null
          call_intel_source: string | null
          call_intel_summary: string | null
          callback_date: string | null
          city: string | null
          client_follow_up_date: string | null
          client_follow_up_note: string | null
          competitive_intel: string | null
          contact_person: string | null
          contact_type: string | null
          contract_lockin_status: string | null
          country: string | null
          created_at: string | null
          current_marketing_channels: string | null
          current_monthly_ad_spend: string | null
          current_solution_satisfaction: string | null
          date_of_birth: string | null
          deep_crawl_attempted: boolean | null
          disqualified: boolean | null
          disqualified_at: string | null
          disqualified_notes: string | null
          disqualified_reason: string | null
          dm_email: string | null
          dm_enrich_attempted: boolean | null
          dm_enrich_source: string | null
          dm_enriched_at: string | null
          dm_linkedin: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_blocklist: string[] | null
          dm_phone_type: string | null
          dm_phone_verified: boolean | null
          dm_phone_verified_at: string | null
          dm_role: string | null
          dnc_notes: string | null
          dnc_reason: string | null
          dnc_recorded_at: string | null
          email: string | null
          eod_email_flagged_at: string | null
          eod_email_flagged_by: string | null
          eod_email_sent_at: string | null
          estimated_annual_revenue: string | null
          existing_agency_name: string | null
          existing_agency_notes: string | null
          existing_agency_services: string[] | null
          facebook_ads_manager_id: string | null
          fbclid: string | null
          follow_up_note: string | null
          gatekeeper_name: string | null
          gatekeeper_notes: string | null
          gatekeeper_role: string | null
          gbp_rating: number | null
          gbraid: string | null
          gclid: string | null
          ghl_contact_id: string | null
          ghl_contact_id_legacy: string | null
          gmb_link: string | null
          gmb_lookup_at: string | null
          gmb_lookup_attempted: boolean | null
          google_rating: number | null
          google_review_count: number | null
          has_existing_agency: boolean | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          has_seo: string | null
          id: string | null
          import_batch: string | null
          industry: string | null
          is_archived: boolean | null
          is_dnc: boolean | null
          job_role: string | null
          key_objection: string | null
          key_quote: string | null
          landing_page_url: string | null
          last_appointment_calendar: string | null
          last_call_sentiment: string | null
          last_called_at: string | null
          last_outcome: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at: string | null
          latest_appointment_scheduled_for: string | null
          lead_channel: string | null
          lead_ref: string | null
          lead_source: string | null
          lead_source_dependency: string | null
          lead_status: string | null
          lead_type: string | null
          lifecycle_reason: string | null
          lifecycle_stage: string | null
          marketing_pain_points: string | null
          meeting_booked_date: string | null
          merged_into_contact_id: string | null
          mobile_reaches_gatekeeper: boolean | null
          monthly_retainer_value: number | null
          monthly_revenue: number | null
          monthly_revenue_evidence: string | null
          monthly_revenue_set_at: string | null
          monthly_revenue_source: string | null
          need_identified: string | null
          next_followup_date: string | null
          noshow_count: number | null
          number_of_trucks_vans: number | null
          nurture_last_email: number | null
          objection_notes: string | null
          owner_id: string | null
          phone: string | null
          phone_e164: string | null
          phone_number_quality:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type: string | null
          postal_code: string | null
          preferred_contact_method: string | null
          problem_resonance: string | null
          proposal_format: string | null
          prospect_tier: string | null
          qualified: boolean | null
          qualified_at: string | null
          rep_coaching_notes: string | null
          review_count: number | null
          revival_date: string | null
          segment: string | null
          segment_changed_at: string | null
          seo_visibility: string | null
          service_area: string | null
          service_type: string[] | null
          social_media_presence: string | null
          stakeholders: string | null
          state: string | null
          state_backfill_at: string | null
          state_backfill_attempted: boolean | null
          state_backfill_result: string | null
          status: string | null
          student_email: string | null
          student_first_name: string | null
          student_last_name: string | null
          student_outreach_email: string | null
          student_purchased_from_list: string | null
          tags: string[] | null
          team_size: number | null
          team_size_evidence: string | null
          team_size_set_at: string | null
          team_size_source: string | null
          timezone: string | null
          trade_type: string | null
          updated_at: string | null
          uploaded_by: string | null
          utm_ad_name: string | null
          utm_ad_set: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          vertical: string | null
          voicemail_count: number | null
          wbraid: string | null
          website: string | null
          website_quality: string | null
          work_type: string | null
          years_in_business: number | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          abr_attempted?: boolean | null
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          import_batch?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Update: {
          abn?: string | null
          abr_attempted?: boolean | null
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          import_batch?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Relationships: []
      }
      matteo_dm_backup_20261123: {
        Row: {
          abn: string | null
          abr_attempted: boolean | null
          address1: string | null
          agency_satisfaction: string | null
          agreed_next_steps: string | null
          annual_revenue: string | null
          appointment_status: string | null
          authority_level: string | null
          best_route_to_decision_maker: string | null
          best_time_to_call: string | null
          booking_tier: string | null
          brand: string | null
          budget_indication: string | null
          business_name: string | null
          business_size: string | null
          buying_signal_strength: string | null
          buying_timeline: string | null
          call_attempt_count: number | null
          call_intel_at: string | null
          call_intel_source: string | null
          call_intel_summary: string | null
          callback_date: string | null
          city: string | null
          client_follow_up_date: string | null
          client_follow_up_note: string | null
          competitive_intel: string | null
          contact_person: string | null
          contact_type: string | null
          contract_lockin_status: string | null
          country: string | null
          created_at: string | null
          current_marketing_channels: string | null
          current_monthly_ad_spend: string | null
          current_solution_satisfaction: string | null
          date_of_birth: string | null
          deep_crawl_attempted: boolean | null
          disqualified: boolean | null
          disqualified_at: string | null
          disqualified_notes: string | null
          disqualified_reason: string | null
          dm_email: string | null
          dm_enrich_attempted: boolean | null
          dm_enrich_source: string | null
          dm_enriched_at: string | null
          dm_linkedin: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_blocklist: string[] | null
          dm_phone_type: string | null
          dm_phone_verified: boolean | null
          dm_phone_verified_at: string | null
          dm_role: string | null
          dnc_notes: string | null
          dnc_reason: string | null
          dnc_recorded_at: string | null
          email: string | null
          eod_email_flagged_at: string | null
          eod_email_flagged_by: string | null
          eod_email_sent_at: string | null
          estimated_annual_revenue: string | null
          existing_agency_name: string | null
          existing_agency_notes: string | null
          existing_agency_services: string[] | null
          facebook_ads_manager_id: string | null
          fbclid: string | null
          follow_up_note: string | null
          gatekeeper_name: string | null
          gatekeeper_notes: string | null
          gatekeeper_role: string | null
          gbp_rating: number | null
          gbraid: string | null
          gclid: string | null
          ghl_contact_id: string | null
          ghl_contact_id_legacy: string | null
          gmb_link: string | null
          gmb_lookup_at: string | null
          gmb_lookup_attempted: boolean | null
          google_rating: number | null
          google_review_count: number | null
          has_existing_agency: boolean | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          has_seo: string | null
          id: string | null
          import_batch: string | null
          industry: string | null
          is_archived: boolean | null
          is_dnc: boolean | null
          job_role: string | null
          key_objection: string | null
          key_quote: string | null
          landing_page_url: string | null
          last_appointment_calendar: string | null
          last_call_sentiment: string | null
          last_called_at: string | null
          last_outcome: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at: string | null
          latest_appointment_scheduled_for: string | null
          lead_channel: string | null
          lead_ref: string | null
          lead_source: string | null
          lead_source_dependency: string | null
          lead_status: string | null
          lead_type: string | null
          lifecycle_reason: string | null
          lifecycle_stage: string | null
          marketing_pain_points: string | null
          meeting_booked_date: string | null
          merged_into_contact_id: string | null
          mobile_reaches_gatekeeper: boolean | null
          monthly_retainer_value: number | null
          monthly_revenue: number | null
          monthly_revenue_evidence: string | null
          monthly_revenue_set_at: string | null
          monthly_revenue_source: string | null
          need_identified: string | null
          next_followup_date: string | null
          noshow_count: number | null
          number_of_trucks_vans: number | null
          nurture_last_email: number | null
          objection_notes: string | null
          owner_id: string | null
          phone: string | null
          phone_e164: string | null
          phone_number_quality:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type: string | null
          postal_code: string | null
          preferred_contact_method: string | null
          problem_resonance: string | null
          proposal_format: string | null
          prospect_tier: string | null
          qualified: boolean | null
          qualified_at: string | null
          rep_coaching_notes: string | null
          review_count: number | null
          revival_date: string | null
          segment: string | null
          segment_changed_at: string | null
          seo_visibility: string | null
          service_area: string | null
          service_type: string[] | null
          social_media_presence: string | null
          stakeholders: string | null
          state: string | null
          state_backfill_at: string | null
          state_backfill_attempted: boolean | null
          state_backfill_result: string | null
          status: string | null
          student_email: string | null
          student_first_name: string | null
          student_last_name: string | null
          student_outreach_email: string | null
          student_purchased_from_list: string | null
          tags: string[] | null
          team_size: number | null
          team_size_evidence: string | null
          team_size_set_at: string | null
          team_size_source: string | null
          timezone: string | null
          trade_type: string | null
          updated_at: string | null
          uploaded_by: string | null
          utm_ad_name: string | null
          utm_ad_set: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          vertical: string | null
          voicemail_count: number | null
          wbraid: string | null
          website: string | null
          website_quality: string | null
          work_type: string | null
          years_in_business: number | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          abr_attempted?: boolean | null
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          import_batch?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Update: {
          abn?: string | null
          abr_attempted?: boolean | null
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          import_batch?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Relationships: []
      }
      matteo_dm2_plan_20261123: {
        Row: {
          abn: string | null
          abr_attempted: boolean | null
          address1: string | null
          agency_satisfaction: string | null
          agreed_next_steps: string | null
          annual_revenue: string | null
          appointment_status: string | null
          authority_level: string | null
          best_route_to_decision_maker: string | null
          best_time_to_call: string | null
          booking_tier: string | null
          brand: string | null
          budget_indication: string | null
          business_name: string | null
          business_size: string | null
          buying_signal_strength: string | null
          buying_timeline: string | null
          call_attempt_count: number | null
          call_intel_at: string | null
          call_intel_source: string | null
          call_intel_summary: string | null
          callback_date: string | null
          city: string | null
          client_follow_up_date: string | null
          client_follow_up_note: string | null
          competitive_intel: string | null
          contact_person: string | null
          contact_type: string | null
          contract_lockin_status: string | null
          country: string | null
          created_at: string | null
          current_marketing_channels: string | null
          current_monthly_ad_spend: string | null
          current_solution_satisfaction: string | null
          date_of_birth: string | null
          deep_crawl_attempted: boolean | null
          disqualified: boolean | null
          disqualified_at: string | null
          disqualified_notes: string | null
          disqualified_reason: string | null
          dm_email: string | null
          dm_enrich_attempted: boolean | null
          dm_enrich_source: string | null
          dm_enriched_at: string | null
          dm_linkedin: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_blocklist: string[] | null
          dm_phone_type: string | null
          dm_phone_verified: boolean | null
          dm_phone_verified_at: string | null
          dm_role: string | null
          dnc_notes: string | null
          dnc_reason: string | null
          dnc_recorded_at: string | null
          email: string | null
          eod_email_flagged_at: string | null
          eod_email_flagged_by: string | null
          eod_email_sent_at: string | null
          estimated_annual_revenue: string | null
          existing_agency_name: string | null
          existing_agency_notes: string | null
          existing_agency_services: string[] | null
          facebook_ads_manager_id: string | null
          fbclid: string | null
          follow_up_note: string | null
          gatekeeper_name: string | null
          gatekeeper_notes: string | null
          gatekeeper_role: string | null
          gbp_rating: number | null
          gbraid: string | null
          gclid: string | null
          ghl_contact_id: string | null
          ghl_contact_id_legacy: string | null
          gmb_link: string | null
          gmb_lookup_at: string | null
          gmb_lookup_attempted: boolean | null
          google_last_review_date: string | null
          google_rating: number | null
          google_review_count: number | null
          has_existing_agency: boolean | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          has_seo: string | null
          id: string | null
          import_batch: string | null
          industry: string | null
          is_archived: boolean | null
          is_dnc: boolean | null
          job_role: string | null
          key_objection: string | null
          key_quote: string | null
          landing_page_url: string | null
          last_appointment_calendar: string | null
          last_call_sentiment: string | null
          last_called_at: string | null
          last_outcome: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at: string | null
          latest_appointment_scheduled_for: string | null
          lead_channel: string | null
          lead_ref: string | null
          lead_source: string | null
          lead_source_dependency: string | null
          lead_status: string | null
          lead_type: string | null
          lifecycle_reason: string | null
          lifecycle_stage: string | null
          marketing_pain_points: string | null
          meeting_booked_date: string | null
          merged_into_contact_id: string | null
          mobile_reaches_gatekeeper: boolean | null
          monthly_retainer_value: number | null
          monthly_revenue: number | null
          monthly_revenue_evidence: string | null
          monthly_revenue_set_at: string | null
          monthly_revenue_source: string | null
          need_identified: string | null
          new_mob: string | null
          next_followup_date: string | null
          noshow_count: number | null
          number_of_trucks_vans: number | null
          nurture_last_email: number | null
          objection_notes: string | null
          owner_id: string | null
          phone: string | null
          phone_e164: string | null
          phone_number_quality:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type: string | null
          postal_code: string | null
          preferred_contact_method: string | null
          problem_resonance: string | null
          proposal_format: string | null
          prospect_tier: string | null
          qualified: boolean | null
          qualified_at: string | null
          rep_coaching_notes: string | null
          review_count: number | null
          revival_date: string | null
          segment: string | null
          segment_changed_at: string | null
          seo_visibility: string | null
          service_area: string | null
          service_type: string[] | null
          social_media_presence: string | null
          stakeholders: string | null
          state: string | null
          state_backfill_at: string | null
          state_backfill_attempted: boolean | null
          state_backfill_result: string | null
          status: string | null
          student_email: string | null
          student_first_name: string | null
          student_last_name: string | null
          student_outreach_email: string | null
          student_purchased_from_list: string | null
          tags: string[] | null
          team_size: number | null
          team_size_evidence: string | null
          team_size_set_at: string | null
          team_size_source: string | null
          timezone: string | null
          trade_type: string | null
          updated_at: string | null
          uploaded_by: string | null
          utm_ad_name: string | null
          utm_ad_set: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          vertical: string | null
          voicemail_count: number | null
          wbraid: string | null
          website: string | null
          website_quality: string | null
          work_type: string | null
          years_in_business: number | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          abr_attempted?: boolean | null
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_last_review_date?: string | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          import_batch?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          new_mob?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Update: {
          abn?: string | null
          abr_attempted?: boolean | null
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_last_review_date?: string | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          import_batch?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          new_mob?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Relationships: []
      }
      matteo_industry_plan_20261124: {
        Row: {
          applied_at: string | null
          contact_id: string | null
          industry: string
          old_industry: string | null
          old_trade_type: string | null
          p: string
          trade_type: string
        }
        ComputedFields: never
        Insert: {
          applied_at?: string | null
          contact_id?: string | null
          industry: string
          old_industry?: string | null
          old_trade_type?: string | null
          p: string
          trade_type: string
        }
        Update: {
          applied_at?: string | null
          contact_id?: string | null
          industry?: string
          old_industry?: string | null
          old_trade_type?: string | null
          p?: string
          trade_type?: string
        }
        Relationships: []
      }
      matteo_load_20261123: {
        Row: {
          i: number
          r: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          i?: number
          r: NonNullable<Json>
        }
        Update: {
          i?: number
          r?: NonNullable<Json>
        }
        Relationships: []
      }
      matteo_names_plan_20261123: {
        Row: {
          abn: string | null
          abr_attempted: boolean | null
          address1: string | null
          agency_satisfaction: string | null
          agreed_next_steps: string | null
          annual_revenue: string | null
          appointment_status: string | null
          authority_level: string | null
          best_route_to_decision_maker: string | null
          best_time_to_call: string | null
          booking_tier: string | null
          brand: string | null
          budget_indication: string | null
          business_name: string | null
          business_size: string | null
          buying_signal_strength: string | null
          buying_timeline: string | null
          call_attempt_count: number | null
          call_intel_at: string | null
          call_intel_source: string | null
          call_intel_summary: string | null
          callback_date: string | null
          city: string | null
          client_follow_up_date: string | null
          client_follow_up_note: string | null
          competitive_intel: string | null
          contact_person: string | null
          contact_type: string | null
          contract_lockin_status: string | null
          country: string | null
          created_at: string | null
          current_marketing_channels: string | null
          current_monthly_ad_spend: string | null
          current_solution_satisfaction: string | null
          date_of_birth: string | null
          deep_crawl_attempted: boolean | null
          disqualified: boolean | null
          disqualified_at: string | null
          disqualified_notes: string | null
          disqualified_reason: string | null
          dm_email: string | null
          dm_enrich_attempted: boolean | null
          dm_enrich_source: string | null
          dm_enriched_at: string | null
          dm_linkedin: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_blocklist: string[] | null
          dm_phone_type: string | null
          dm_phone_verified: boolean | null
          dm_phone_verified_at: string | null
          dm_role: string | null
          dnc_notes: string | null
          dnc_reason: string | null
          dnc_recorded_at: string | null
          email: string | null
          eod_email_flagged_at: string | null
          eod_email_flagged_by: string | null
          eod_email_sent_at: string | null
          estimated_annual_revenue: string | null
          existing_agency_name: string | null
          existing_agency_notes: string | null
          existing_agency_services: string[] | null
          facebook_ads_manager_id: string | null
          fbclid: string | null
          follow_up_note: string | null
          gatekeeper_name: string | null
          gatekeeper_notes: string | null
          gatekeeper_role: string | null
          gbp_rating: number | null
          gbraid: string | null
          gclid: string | null
          ghl_contact_id: string | null
          ghl_contact_id_legacy: string | null
          gmb_link: string | null
          gmb_lookup_at: string | null
          gmb_lookup_attempted: boolean | null
          google_rating: number | null
          google_review_count: number | null
          has_existing_agency: boolean | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          has_seo: string | null
          id: string | null
          import_batch: string | null
          industry: string | null
          is_archived: boolean | null
          is_dnc: boolean | null
          job_role: string | null
          key_objection: string | null
          key_quote: string | null
          landing_page_url: string | null
          last_appointment_calendar: string | null
          last_call_sentiment: string | null
          last_called_at: string | null
          last_outcome: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at: string | null
          latest_appointment_scheduled_for: string | null
          lead_channel: string | null
          lead_ref: string | null
          lead_source: string | null
          lead_source_dependency: string | null
          lead_status: string | null
          lead_type: string | null
          lifecycle_reason: string | null
          lifecycle_stage: string | null
          marketing_pain_points: string | null
          meeting_booked_date: string | null
          merged_into_contact_id: string | null
          mobile_reaches_gatekeeper: boolean | null
          monthly_retainer_value: number | null
          monthly_revenue: number | null
          monthly_revenue_evidence: string | null
          monthly_revenue_set_at: string | null
          monthly_revenue_source: string | null
          need_identified: string | null
          new_dm_name: string | null
          next_followup_date: string | null
          noshow_count: number | null
          number_of_trucks_vans: number | null
          nurture_last_email: number | null
          objection_notes: string | null
          owner_id: string | null
          phone: string | null
          phone_e164: string | null
          phone_number_quality:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type: string | null
          postal_code: string | null
          preferred_contact_method: string | null
          problem_resonance: string | null
          proposal_format: string | null
          prospect_tier: string | null
          qualified: boolean | null
          qualified_at: string | null
          rep_coaching_notes: string | null
          review_count: number | null
          revival_date: string | null
          segment: string | null
          segment_changed_at: string | null
          seo_visibility: string | null
          service_area: string | null
          service_type: string[] | null
          social_media_presence: string | null
          stakeholders: string | null
          state: string | null
          state_backfill_at: string | null
          state_backfill_attempted: boolean | null
          state_backfill_result: string | null
          status: string | null
          student_email: string | null
          student_first_name: string | null
          student_last_name: string | null
          student_outreach_email: string | null
          student_purchased_from_list: string | null
          tags: string[] | null
          team_size: number | null
          team_size_evidence: string | null
          team_size_set_at: string | null
          team_size_source: string | null
          timezone: string | null
          trade_type: string | null
          updated_at: string | null
          uploaded_by: string | null
          utm_ad_name: string | null
          utm_ad_set: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          vertical: string | null
          voicemail_count: number | null
          wbraid: string | null
          website: string | null
          website_quality: string | null
          work_type: string | null
          years_in_business: number | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          abr_attempted?: boolean | null
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          import_batch?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          new_dm_name?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Update: {
          abn?: string | null
          abr_attempted?: boolean | null
          address1?: string | null
          agency_satisfaction?: string | null
          agreed_next_steps?: string | null
          annual_revenue?: string | null
          appointment_status?: string | null
          authority_level?: string | null
          best_route_to_decision_maker?: string | null
          best_time_to_call?: string | null
          booking_tier?: string | null
          brand?: string | null
          budget_indication?: string | null
          business_name?: string | null
          business_size?: string | null
          buying_signal_strength?: string | null
          buying_timeline?: string | null
          call_attempt_count?: number | null
          call_intel_at?: string | null
          call_intel_source?: string | null
          call_intel_summary?: string | null
          callback_date?: string | null
          city?: string | null
          client_follow_up_date?: string | null
          client_follow_up_note?: string | null
          competitive_intel?: string | null
          contact_person?: string | null
          contact_type?: string | null
          contract_lockin_status?: string | null
          country?: string | null
          created_at?: string | null
          current_marketing_channels?: string | null
          current_monthly_ad_spend?: string | null
          current_solution_satisfaction?: string | null
          date_of_birth?: string | null
          deep_crawl_attempted?: boolean | null
          disqualified?: boolean | null
          disqualified_at?: string | null
          disqualified_notes?: string | null
          disqualified_reason?: string | null
          dm_email?: string | null
          dm_enrich_attempted?: boolean | null
          dm_enrich_source?: string | null
          dm_enriched_at?: string | null
          dm_linkedin?: string | null
          dm_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_type?: string | null
          dm_phone_verified?: boolean | null
          dm_phone_verified_at?: string | null
          dm_role?: string | null
          dnc_notes?: string | null
          dnc_reason?: string | null
          dnc_recorded_at?: string | null
          email?: string | null
          eod_email_flagged_at?: string | null
          eod_email_flagged_by?: string | null
          eod_email_sent_at?: string | null
          estimated_annual_revenue?: string | null
          existing_agency_name?: string | null
          existing_agency_notes?: string | null
          existing_agency_services?: string[] | null
          facebook_ads_manager_id?: string | null
          fbclid?: string | null
          follow_up_note?: string | null
          gatekeeper_name?: string | null
          gatekeeper_notes?: string | null
          gatekeeper_role?: string | null
          gbp_rating?: number | null
          gbraid?: string | null
          gclid?: string | null
          ghl_contact_id?: string | null
          ghl_contact_id_legacy?: string | null
          gmb_link?: string | null
          gmb_lookup_at?: string | null
          gmb_lookup_attempted?: boolean | null
          google_rating?: number | null
          google_review_count?: number | null
          has_existing_agency?: boolean | null
          has_facebook_ads?: string | null
          has_google_ads?: string | null
          has_seo?: string | null
          id?: string | null
          import_batch?: string | null
          industry?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          job_role?: string | null
          key_objection?: string | null
          key_quote?: string | null
          landing_page_url?: string | null
          last_appointment_calendar?: string | null
          last_call_sentiment?: string | null
          last_called_at?: string | null
          last_outcome?: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at?: string | null
          latest_appointment_scheduled_for?: string | null
          lead_channel?: string | null
          lead_ref?: string | null
          lead_source?: string | null
          lead_source_dependency?: string | null
          lead_status?: string | null
          lead_type?: string | null
          lifecycle_reason?: string | null
          lifecycle_stage?: string | null
          marketing_pain_points?: string | null
          meeting_booked_date?: string | null
          merged_into_contact_id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          monthly_retainer_value?: number | null
          monthly_revenue?: number | null
          monthly_revenue_evidence?: string | null
          monthly_revenue_set_at?: string | null
          monthly_revenue_source?: string | null
          need_identified?: string | null
          new_dm_name?: string | null
          next_followup_date?: string | null
          noshow_count?: number | null
          number_of_trucks_vans?: number | null
          nurture_last_email?: number | null
          objection_notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
          postal_code?: string | null
          preferred_contact_method?: string | null
          problem_resonance?: string | null
          proposal_format?: string | null
          prospect_tier?: string | null
          qualified?: boolean | null
          qualified_at?: string | null
          rep_coaching_notes?: string | null
          review_count?: number | null
          revival_date?: string | null
          segment?: string | null
          segment_changed_at?: string | null
          seo_visibility?: string | null
          service_area?: string | null
          service_type?: string[] | null
          social_media_presence?: string | null
          stakeholders?: string | null
          state?: string | null
          state_backfill_at?: string | null
          state_backfill_attempted?: boolean | null
          state_backfill_result?: string | null
          status?: string | null
          student_email?: string | null
          student_first_name?: string | null
          student_last_name?: string | null
          student_outreach_email?: string | null
          student_purchased_from_list?: string | null
          tags?: string[] | null
          team_size?: number | null
          team_size_evidence?: string | null
          team_size_set_at?: string | null
          team_size_source?: string | null
          timezone?: string | null
          trade_type?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          utm_ad_name?: string | null
          utm_ad_set?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          vertical?: string | null
          voicemail_count?: number | null
          wbraid?: string | null
          website?: string | null
          website_quality?: string | null
          work_type?: string | null
          years_in_business?: number | null
        }
        Relationships: []
      }
      matteo_names_raw_20261123: {
        Row: {
          part: number
          t: string | null
        }
        ComputedFields: never
        Insert: {
          part: number
          t?: string | null
        }
        Update: {
          part?: number
          t?: string | null
        }
        Relationships: []
      }
      matteo_oldmobile_backup_20261123: {
        Row: {
          business_name: string | null
          dm_phone: string | null
          dm_phone_blocklist: string[] | null
          dm_phone_preferred: string | null
          id: string | null
          orig_dm_phone: string | null
          orig_phone: string | null
          phone: string | null
          phone_e164: string | null
          phone_number_quality:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_preferred?: string | null
          id?: string | null
          orig_dm_phone?: string | null
          orig_phone?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
        }
        Update: {
          business_name?: string | null
          dm_phone?: string | null
          dm_phone_blocklist?: string[] | null
          dm_phone_preferred?: string | null
          id?: string | null
          orig_dm_phone?: string | null
          orig_phone?: string | null
          phone?: string | null
          phone_e164?: string | null
          phone_number_quality?:
            | Database["public"]["Enums"]["phone_number_quality"]
            | null
          phone_type?: string | null
        }
        Relationships: []
      }
      matteo_requeue_backup_20261123: {
        Row: {
          id: string | null
          mobile_reaches_gatekeeper: boolean | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          status?: string | null
        }
        Update: {
          id?: string | null
          mobile_reaches_gatekeeper?: boolean | null
          status?: string | null
        }
        Relationships: []
      }
      matteo_review_backup_20261123: {
        Row: {
          id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      mcp_auth: {
        Row: {
          bearer_token: string
          created_at: string
          id: number
          label: string | null
        }
        ComputedFields: never
        Insert: {
          bearer_token: string
          created_at?: string
          id?: number
          label?: string | null
        }
        Update: {
          bearer_token?: string
          created_at?: string
          id?: number
          label?: string | null
        }
        Relationships: []
      }
      meeting_corrections: {
        Row: {
          corrected_by: string | null
          created_at: string | null
          evidence: string | null
          field: string
          from_value: string | null
          id: string
          pipeline_item_id: string | null
          to_value: string | null
        }
        ComputedFields: never
        Insert: {
          corrected_by?: string | null
          created_at?: string | null
          evidence?: string | null
          field: string
          from_value?: string | null
          id?: string
          pipeline_item_id?: string | null
          to_value?: string | null
        }
        Update: {
          corrected_by?: string | null
          created_at?: string | null
          evidence?: string | null
          field?: string
          from_value?: string | null
          id?: string
          pipeline_item_id?: string | null
          to_value?: string | null
        }
        Relationships: []
      }
      meeting_outcome_log: {
        Row: {
          appointment_id: string
          id: string
          notes: string | null
          outcome: string | null
          outcome_reason: string | null
          recorded_at: string
          recorded_by: string | null
          scheduled_for: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          id?: string
          notes?: string | null
          outcome?: string | null
          outcome_reason?: string | null
          recorded_at?: string
          recorded_by?: string | null
          scheduled_for?: string | null
          source?: string
        }
        Update: {
          appointment_id?: string
          id?: string
          notes?: string | null
          outcome?: string | null
          outcome_reason?: string | null
          recorded_at?: string
          recorded_by?: string | null
          scheduled_for?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_outcome_log_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "ghl_appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_reschedules: {
        Row: {
          contact_id: string | null
          created_at: string
          from_scheduled_for: string
          id: string
          kind: string
          moved_at: string
          moved_by: string | null
          notes: string | null
          pipeline_item_id: string
          reason: string | null
          source: string
          to_scheduled_for: string | null
        }
        ComputedFields: never
        Insert: {
          contact_id?: string | null
          created_at?: string
          from_scheduled_for: string
          id?: string
          kind?: string
          moved_at?: string
          moved_by?: string | null
          notes?: string | null
          pipeline_item_id: string
          reason?: string | null
          source?: string
          to_scheduled_for?: string | null
        }
        Update: {
          contact_id?: string | null
          created_at?: string
          from_scheduled_for?: string
          id?: string
          kind?: string
          moved_at?: string
          moved_by?: string | null
          notes?: string | null
          pipeline_item_id?: string
          reason?: string | null
          source?: string
          to_scheduled_for?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meeting_reschedules_pipeline_item_id_fkey"
            columns: ["pipeline_item_id"]
            isOneToOne: false
            referencedRelation: "pipeline_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meeting_reschedules_pipeline_item_id_fkey"
            columns: ["pipeline_item_id"]
            isOneToOne: false
            referencedRelation: "v_verbal_signed_paid"
            referencedColumns: ["pipeline_item_id"]
          },
        ]
      }
      no_show_revival_backup_20260804: {
        Row: {
          backed_up_at: string | null
          follow_up_note: string | null
          id: string | null
          lifecycle_stage: string | null
          next_followup_date: string | null
          prospect_tier: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          follow_up_note?: string | null
          id?: string | null
          lifecycle_stage?: string | null
          next_followup_date?: string | null
          prospect_tier?: string | null
          status?: string | null
        }
        Update: {
          backed_up_at?: string | null
          follow_up_note?: string | null
          id?: string | null
          lifecycle_stage?: string | null
          next_followup_date?: string | null
          prospect_tier?: string | null
          status?: string | null
        }
        Relationships: []
      }
      objection_bank: {
        Row: {
          booked_count: number
          call_log_id: string | null
          category: string
          contact_id: string | null
          created_at: string
          created_by: string | null
          example_responses: NonNullable<Json>
          id: string
          led_to_booking: boolean | null
          normalized_text: string | null
          objection_text: string
          source: string
          times_seen: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booked_count?: number
          call_log_id?: string | null
          category: string
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          example_responses?: NonNullable<Json>
          id?: string
          led_to_booking?: boolean | null
          normalized_text?: never
          objection_text: string
          source?: string
          times_seen?: number
          updated_at?: string
        }
        Update: {
          booked_count?: number
          call_log_id?: string | null
          category?: string
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          example_responses?: NonNullable<Json>
          id?: string
          led_to_booking?: boolean | null
          normalized_text?: never
          objection_text?: string
          source?: string
          times_seen?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "objection_bank_call_log_id_fkey"
            columns: ["call_log_id"]
            isOneToOne: false
            referencedRelation: "call_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "objection_bank_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      opener_confusion_daily: {
        Row: {
          confusion_calls: number
          day: string
          transcript_calls: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confusion_calls?: number
          day: string
          transcript_calls?: number
          updated_at?: string
        }
        Update: {
          confusion_calls?: number
          day?: string
          transcript_calls?: number
          updated_at?: string
        }
        Relationships: []
      }
      pending_ghl_pushes: {
        Row: {
          ai_fields: Json | null
          ai_note: string | null
          attempt_count: number
          contact_id: string
          created_at: string
          dialpad_call_id: string
          id: string
          last_error: string | null
          next_retry_at: string
          source: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_fields?: Json | null
          ai_note?: string | null
          attempt_count?: number
          contact_id: string
          created_at?: string
          dialpad_call_id: string
          id?: string
          last_error?: string | null
          next_retry_at?: string
          source?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_fields?: Json | null
          ai_note?: string | null
          attempt_count?: number
          contact_id?: string
          created_at?: string
          dialpad_call_id?: string
          id?: string
          last_error?: string | null
          next_retry_at?: string
          source?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pending_ghl_pushes_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      performance_targets: {
        Row: {
          created_at: string
          id: string
          metric_key: string
          period_type: string
          scope_type: string
          target_value: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metric_key: string
          period_type: string
          scope_type: string
          target_value?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          metric_key?: string
          period_type?: string
          scope_type?: string
          target_value?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      person_first_names: {
        Row: {
          name: string
          refreshed_at: string
          seen: number
        }
        ComputedFields: never
        Insert: {
          name: string
          refreshed_at?: string
          seen: number
        }
        Update: {
          name?: string
          refreshed_at?: string
          seen?: number
        }
        Relationships: []
      }
      pipeline_audit: {
        Row: {
          changed_at: string
          changed_by: string | null
          changes: NonNullable<Json>
          contact_id: string | null
          id: number
          pipeline_item_id: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          changes: NonNullable<Json>
          contact_id?: string | null
          id?: number
          pipeline_item_id?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          changes?: NonNullable<Json>
          contact_id?: string | null
          id?: number
          pipeline_item_id?: string | null
        }
        Relationships: []
      }
      pipeline_items: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string
          billing_start_date: string | null
          booking_method: string | null
          booking_tier: string | null
          booking_tier_source: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string
          created_at: string
          created_by: string
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string
          is_qualified: boolean | null
          meeting_format: string | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string
          outcome_notes: string
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"]
          pitched: boolean | null
          proposal_sent_date: string | null
          proposal_status: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"]
          updated_at: string
          verbal_at: string | null
          meeting_channel: string | null
          move_count: number | null
          resolved_bucket: string | null
        }
        ComputedFields: "meeting_channel" | "move_count" | "resolved_bucket"
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id: string
          created_at?: string
          created_by: string
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string
          outcome_notes?: string
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"]
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"]
          updated_at?: string
          verbal_at?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string
          billing_start_date?: string | null
          booking_method?: string | null
          booking_tier?: string | null
          booking_tier_source?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string
          created_at?: string
          created_by?: string
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string
          outcome_notes?: string
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"]
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"]
          updated_at?: string
          verbal_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_items_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_items_rescheduled_from_id_fkey"
            columns: ["rescheduled_from_id"]
            isOneToOne: false
            referencedRelation: "pipeline_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_items_rescheduled_from_id_fkey"
            columns: ["rescheduled_from_id"]
            isOneToOne: false
            referencedRelation: "v_verbal_signed_paid"
            referencedColumns: ["pipeline_item_id"]
          },
          {
            foreignKeyName: "pipeline_items_source_call_log_id_fkey"
            columns: ["source_call_log_id"]
            isOneToOne: false
            referencedRelation: "call_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_items_closer_backup_20261111: {
        Row: {
          backed_up_at: string | null
          id: string | null
          new_assigned_user_id: string | null
          old_assigned_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          id?: string | null
          new_assigned_user_id?: string | null
          old_assigned_user_id?: string | null
        }
        Update: {
          backed_up_at?: string | null
          id?: string | null
          new_assigned_user_id?: string | null
          old_assigned_user_id?: string | null
        }
        Relationships: []
      }
      pipeline_items_dupe_backup_20261111: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string | null
          backed_up_at: string | null
          billing_start_date: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string | null
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string | null
          is_qualified: boolean | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"] | null
          proposal_sent_date: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number | null
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at: string | null
          why: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          backed_up_at?: string | null
          billing_start_date?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          proposal_sent_date?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
          why?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          backed_up_at?: string | null
          billing_start_date?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          proposal_sent_date?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
          why?: string | null
        }
        Relationships: []
      }
      pipeline_items_dupe_backup_20261117: {
        Row: {
          appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id: string | null
          billing_start_date: string | null
          churn_date: string | null
          churn_reason: string | null
          client_deal_id: string | null
          closed_at: string | null
          commitment_type: string | null
          competing_agency: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string | null
          created_by: string | null
          deal_stage: string | null
          deal_type: string | null
          deal_value: number | null
          decision_makers_involved: number | null
          dq_reason: string | null
          expected_close_date: string | null
          follow_up_method: string | null
          ghl_stage_synced_at: string | null
          ghl_sync_error: string | null
          id: string | null
          is_qualified: boolean | null
          meeting_format: string | null
          meeting_ghl_opportunity_id: string | null
          meeting_ghl_stage_id: string | null
          minimum_term_months: number | null
          monthly_recurring_value: number | null
          notes: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          outcome_recorded_at: string | null
          phone_recording_url: string | null
          pipeline_type: Database["public"]["Enums"]["pipeline_type"] | null
          pitched: boolean | null
          proposal_sent_date: string | null
          proposal_status: string | null
          proposed_mrr: number | null
          recording_url: string | null
          reschedule_count: number | null
          rescheduled_from_id: string | null
          scheduled_for: string | null
          service_stream: string | null
          setup_fee: number | null
          source_call_log_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Update: {
          appointment_outcome?:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          assigned_user_id?: string | null
          billing_start_date?: string | null
          churn_date?: string | null
          churn_reason?: string | null
          client_deal_id?: string | null
          closed_at?: string | null
          commitment_type?: string | null
          competing_agency?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deal_stage?: string | null
          deal_type?: string | null
          deal_value?: number | null
          decision_makers_involved?: number | null
          dq_reason?: string | null
          expected_close_date?: string | null
          follow_up_method?: string | null
          ghl_stage_synced_at?: string | null
          ghl_sync_error?: string | null
          id?: string | null
          is_qualified?: boolean | null
          meeting_format?: string | null
          meeting_ghl_opportunity_id?: string | null
          meeting_ghl_stage_id?: string | null
          minimum_term_months?: number | null
          monthly_recurring_value?: number | null
          notes?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
          outcome_recorded_at?: string | null
          phone_recording_url?: string | null
          pipeline_type?: Database["public"]["Enums"]["pipeline_type"] | null
          pitched?: boolean | null
          proposal_sent_date?: string | null
          proposal_status?: string | null
          proposed_mrr?: number | null
          recording_url?: string | null
          reschedule_count?: number | null
          rescheduled_from_id?: string | null
          scheduled_for?: string | null
          service_stream?: string | null
          setup_fee?: number | null
          source_call_log_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      pipeline_items_pitch_backup_20261117: {
        Row: {
          id: string | null
          pitched: boolean | null
          proposal_status: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          pitched?: boolean | null
          proposal_status?: string | null
        }
        Update: {
          id?: string | null
          pitched?: boolean | null
          proposal_status?: string | null
        }
        Relationships: []
      }
      pipeline_items_reason_backup_20261117: {
        Row: {
          id: string | null
          outcome_notes: string | null
          outcome_reason: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
        }
        Update: {
          id?: string | null
          outcome_notes?: string | null
          outcome_reason?: string | null
        }
        Relationships: []
      }
      playbook_locks: {
        Row: {
          created_at: string
          id: string
          lock_key: string
          locked: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lock_key: string
          locked?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lock_key?: string
          locked?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          ghl_user_id: string | null
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          ghl_user_id?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          ghl_user_id?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      rep_coaching_profile: {
        Row: {
          calls_analyzed: number
          focus_areas: NonNullable<Json>
          strengths: NonNullable<Json>
          updated_at: string
          user_id: string
          window_days: number
        }
        ComputedFields: never
        Insert: {
          calls_analyzed?: number
          focus_areas?: NonNullable<Json>
          strengths?: NonNullable<Json>
          updated_at?: string
          user_id: string
          window_days?: number
        }
        Update: {
          calls_analyzed?: number
          focus_areas?: NonNullable<Json>
          strengths?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          window_days?: number
        }
        Relationships: []
      }
      rep_comp_plans: {
        Row: {
          active_from: string
          base_annual: number
          plan_key: string
          role: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_from?: string
          base_annual?: number
          plan_key?: string
          role: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          active_from?: string
          base_annual?: number
          plan_key?: string
          role?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      rep_dialer_restrictions: {
        Row: {
          active: boolean
          allowed_industries: string[]
          created_at: string
          note: string | null
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          allowed_industries?: string[]
          created_at?: string
          note?: string | null
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          active?: boolean
          allowed_industries?: string[]
          created_at?: string
          note?: string | null
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      rep_earning_targets: {
        Row: {
          kpis: NonNullable<Json>
          monthly_target: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          kpis?: NonNullable<Json>
          monthly_target?: number | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          kpis?: NonNullable<Json>
          monthly_target?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      retiring_closed_candidates_20261202: {
        Row: {
          business_name: string | null
          disqualified_reason: string | null
          id: string | null
          is_archived: boolean | null
          is_dnc: boolean | null
          lifecycle_stage: string | null
          rn: number | null
          s_intel: string | null
          s_lognote: string | null
          s_obj: string | null
          s_other: string | null
          s_tx: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          disqualified_reason?: string | null
          id?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          lifecycle_stage?: string | null
          rn?: number | null
          s_intel?: string | null
          s_lognote?: string | null
          s_obj?: string | null
          s_other?: string | null
          s_tx?: string | null
          status?: string | null
        }
        Update: {
          business_name?: string | null
          disqualified_reason?: string | null
          id?: string | null
          is_archived?: boolean | null
          is_dnc?: boolean | null
          lifecycle_stage?: string | null
          rn?: number | null
          s_intel?: string | null
          s_lognote?: string | null
          s_obj?: string | null
          s_other?: string | null
          s_tx?: string | null
          status?: string | null
        }
        Relationships: []
      }
      roleplay_rounds: {
        Row: {
          created_at: string
          failed_milestone: string | null
          id: string
          level: number
          milestones: Json | null
          mode: string
          passed: boolean | null
          persona: string | null
          transcript: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          failed_milestone?: string | null
          id?: string
          level?: number
          milestones?: Json | null
          mode?: string
          passed?: boolean | null
          persona?: string | null
          transcript?: Json | null
          user_id: string
        }
        Update: {
          created_at?: string
          failed_milestone?: string | null
          id?: string
          level?: number
          milestones?: Json | null
          mode?: string
          passed?: boolean | null
          persona?: string | null
          transcript?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      smart_lists: {
        Row: {
          created_at: string
          created_by: string | null
          filters: NonNullable<Json>
          id: string
          is_shared: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          filters: NonNullable<Json>
          id?: string
          is_shared?: boolean
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          filters?: NonNullable<Json>
          id?: string
          is_shared?: boolean
          name?: string
        }
        Relationships: []
      }
      solar_reclass_plan_20261126: {
        Row: {
          business_name: string | null
          id: string | null
          lifecycle_stage: string | null
          old_industry: string | null
          old_trade_type: string | null
          reason: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          id?: string | null
          lifecycle_stage?: string | null
          old_industry?: string | null
          old_trade_type?: string | null
          reason?: string | null
          status?: string | null
        }
        Update: {
          business_name?: string | null
          id?: string | null
          lifecycle_stage?: string | null
          old_industry?: string | null
          old_trade_type?: string | null
          reason?: string | null
          status?: string | null
        }
        Relationships: []
      }
      state_backfill_backup: {
        Row: {
          backed_up_at: string | null
          id: string | null
          old_state: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          id?: string | null
          old_state?: string | null
        }
        Update: {
          backed_up_at?: string | null
          id?: string | null
          old_state?: string | null
        }
        Relationships: []
      }
      state_label_fix_backup: {
        Row: {
          backed_up_at: string | null
          id: string | null
          state: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          id?: string | null
          state?: string | null
        }
        Update: {
          backed_up_at?: string | null
          id?: string | null
          state?: string | null
        }
        Relationships: []
      }
      state_match_work: {
        Row: {
          id: string | null
          state: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          state?: string | null
        }
        Update: {
          id?: string | null
          state?: string | null
        }
        Relationships: []
      }
      team_size_snippets_20261111: {
        Row: {
          business_name: string | null
          contact_id: string
          slice: number
          snippet: string
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          contact_id: string
          slice: number
          snippet: string
        }
        Update: {
          business_name?: string | null
          contact_id?: string
          slice?: number
          snippet?: string
        }
        Relationships: []
      }
      team_size_staging_20261111: {
        Row: {
          band: string
          classified_by: string | null
          confidence: string | null
          contact_id: string
          created_at: string
          evidence: string | null
          team_size: number | null
        }
        ComputedFields: never
        Insert: {
          band: string
          classified_by?: string | null
          confidence?: string | null
          contact_id: string
          created_at?: string
          evidence?: string | null
          team_size?: number | null
        }
        Update: {
          band?: string
          classified_by?: string | null
          confidence?: string | null
          contact_id?: string
          created_at?: string
          evidence?: string | null
          team_size?: number | null
        }
        Relationships: []
      }
      tracker_daily_inputs: {
        Row: {
          ad_spend: number | null
          clicks: number | null
          created_by: string | null
          day: string
          funnel: string
          id: string
          leads: number | null
          notes: string | null
          rostered_hours: number | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_spend?: number | null
          clicks?: number | null
          created_by?: string | null
          day: string
          funnel: string
          id?: string
          leads?: number | null
          notes?: string | null
          rostered_hours?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          ad_spend?: number | null
          clicks?: number | null
          created_by?: string | null
          day?: string
          funnel?: string
          id?: string
          leads?: number | null
          notes?: string | null
          rostered_hours?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      tracker_share_links: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          last_viewed_at: string | null
          revoked_at: string | null
          token: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          last_viewed_at?: string | null
          revoked_at?: string | null
          token?: string
          view_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          last_viewed_at?: string | null
          revoked_at?: string | null
          token?: string
          view_count?: number
        }
        Relationships: []
      }
      tracker_targets: {
        Row: {
          funnel: string
          id: string
          metric: string
          month: string
          updated_at: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          funnel: string
          id?: string
          metric: string
          month: string
          updated_at?: string | null
          value: number
        }
        Update: {
          funnel?: string
          id?: string
          metric?: string
          month?: string
          updated_at?: string | null
          value?: number
        }
        Relationships: []
      }
      training_progress: {
        Row: {
          completed_at: string
          id: string
          step_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          id?: string
          step_key: string
          user_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          step_key?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      verbal_commit_revival_backup_20260804: {
        Row: {
          backed_up_at: string | null
          follow_up_note: string | null
          id: string | null
          lifecycle_stage: string | null
          next_followup_date: string | null
          prospect_tier: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          follow_up_note?: string | null
          id?: string | null
          lifecycle_stage?: string | null
          next_followup_date?: string | null
          prospect_tier?: string | null
          status?: string | null
        }
        Update: {
          backed_up_at?: string | null
          follow_up_note?: string | null
          id?: string | null
          lifecycle_stage?: string | null
          next_followup_date?: string | null
          prospect_tier?: string | null
          status?: string | null
        }
        Relationships: []
      }
      westdistrict_fix_backup_20261127: {
        Row: {
          city: string | null
          dm_email: string | null
          follow_up_note: string | null
          id: string | null
          state: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          dm_email?: string | null
          follow_up_note?: string | null
          id?: string | null
          state?: string | null
          website?: string | null
        }
        Update: {
          city?: string | null
          dm_email?: string | null
          follow_up_note?: string | null
          id?: string | null
          state?: string | null
          website?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      v_ghl_show_rate: {
        Row: {
          avg_days_booked_ahead: number | null
          calendar_name: string | null
          cancelled: number | null
          ghl_assigned_user_id: string | null
          no_shows: number | null
          show_rate_pct: number | null
          showed: number | null
          undispositioned_past: number | null
          week: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_meetings_unified: {
        Row: {
          assigned_user_id: string | null
          booked_at: string | null
          business_name: string | null
          channel: string | null
          contact_id: string | null
          contact_person: string | null
          dialer_dispositioned: boolean | null
          first_deal_at: string | null
          ghl_user_id: string | null
          id: string | null
          is_linked: boolean | null
          led_to_deal: boolean | null
          lifecycle_stage: string | null
          meeting_link: string | null
          meeting_type: string | null
          mrr: number | null
          original_start_time: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          owner_id: string | null
          phone: string | null
          rep_name: string | null
          rep_user_id: string | null
          reschedule_count: number | null
          resolved_outcome: string | null
          source: string | null
          start_time: string | null
          stream: string | null
          title: string | null
          total_amount: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_reschedule_slots: {
        Row: {
          assigned_user_id: string | null
          booked_at: string | null
          business_name: string | null
          channel: string | null
          contact_id: string | null
          contact_person: string | null
          dialer_dispositioned: boolean | null
          first_deal_at: string | null
          ghl_user_id: string | null
          id: string | null
          is_linked: boolean | null
          led_to_deal: boolean | null
          lifecycle_stage: string | null
          meeting_link: string | null
          meeting_type: string | null
          mrr: number | null
          original_start_time: string | null
          outcome_notes: string | null
          outcome_reason: string | null
          owner_id: string | null
          phone: string | null
          rep_name: string | null
          rep_user_id: string | null
          reschedule_count: number | null
          resolved_outcome: string | null
          source: string | null
          start_time: string | null
          stream: string | null
          title: string | null
          total_amount: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "pipeline_items_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      v_team_members: {
        Row: {
          dialer_user_id: string | null
          email: string | null
          ghl_role: string | null
          ghl_user_id: string | null
          has_dialer_login: boolean | null
          has_dialpad_seat: boolean | null
          in_ghl: boolean | null
          is_active: boolean | null
          name: string | null
          needs_dialpad: boolean | null
          phone: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_verbal_signed_paid: {
        Row: {
          assigned_user_id: string | null
          business_name: string | null
          contact_id: string | null
          days_signed_to_paid: number | null
          days_verbal_to_paid: number | null
          days_verbal_to_signed: number | null
          lead_source: string | null
          meeting_date: string | null
          mrr: number | null
          outcome: string | null
          paid_date: string | null
          pipeline_item_id: string | null
          setter_user_id: string | null
          signed_date: string | null
          verbal_date: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "pipeline_items_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      admin_list_users_with_last_login: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          display_name: string
          email: string
          last_sign_in_at: string
          user_id: string
        }[]
      }
      admin_set_person_active: {
        Args: { _active: boolean; _ghl_user_id: string; _user_id: string }
        Returns: undefined
      }
      advance_contact_lifecycle: {
        Args: { _contact_id: string; _reason?: string; _target: string }
        Returns: undefined
      }
      bulk_update_google_reviews: { Args: { updates: Json }; Returns: Json }
      can_view_loom_review: { Args: { _review: string }; Returns: boolean }
      claim_dialer_leads: {
        Args: {
          _business_size?: string
          _buying_signal_strength?: string
          _call_recency?: string
          _claim_size?: number
          _contact_owner?: string
          _detail_filters?: Json
          _dnc_reasons?: string[]
          _dq_reasons?: string[]
          _existing_agency_services?: string[]
          _has_dm_phone?: boolean
          _has_existing_agency?: string
          _has_facebook_ads?: string
          _has_google_ads?: string
          _include_disqualified?: boolean
          _include_dnc?: boolean
          _industries?: string[]
          _lead_channel?: string
          _lead_source?: string
          _lead_type?: string
          _lock_minutes?: number
          _min_gbp_rating?: number
          _min_review_count?: number
          _mobile_gatekeeper?: string
          _phone_type?: string
          _prospect_tier?: string
          _session_id: string
          _states?: string[]
          _trade_types?: string[]
          _work_type?: string
        }
        Returns: Json
      }
      claim_dialer_leads_core: {
        Args: {
          _business_size?: string
          _buying_signal_strength?: string
          _call_recency?: string
          _claim_size?: number
          _contact_owner?: string
          _detail_filters?: Json
          _dnc_reasons?: string[]
          _dq_reasons?: string[]
          _existing_agency_services?: string[]
          _has_dm_phone?: boolean
          _has_existing_agency?: string
          _has_facebook_ads?: string
          _has_google_ads?: string
          _include_disqualified?: boolean
          _include_dnc?: boolean
          _industries?: string[]
          _lead_channel?: string
          _lead_source?: string
          _lead_type?: string
          _lock_minutes?: number
          _min_gbp_rating?: number
          _min_review_count?: number
          _mobile_gatekeeper?: string
          _phone_type?: string
          _prospect_tier?: string
          _session_id: string
          _states?: string[]
          _trade_types?: string[]
          _work_type?: string
        }
        Returns: Json
      }
      classify_au_phone_type: {
        Args: { phone_number: string }
        Returns: string
      }
      clean_person_name: {
        Args: { business?: string; raw: string }
        Returns: string
      }
      contact_channel: {
        Args: { _lead_channel: string; _lead_type: string }
        Returns: string
      }
      contacts_matching_details: {
        Args: { _detail_filters: Json }
        Returns: {
          abn: string | null
          abr_attempted: boolean
          address1: string | null
          agency_satisfaction: string | null
          agreed_next_steps: string | null
          annual_revenue: string | null
          appointment_status: string | null
          authority_level: string | null
          best_route_to_decision_maker: string | null
          best_time_to_call: string | null
          booking_tier: string | null
          brand: string | null
          budget_indication: string | null
          business_name: string
          business_size: string | null
          buying_signal_strength: string | null
          buying_timeline: string | null
          call_attempt_count: number
          call_intel_at: string | null
          call_intel_source: string | null
          call_intel_summary: string | null
          callback_date: string | null
          city: string | null
          client_follow_up_date: string | null
          client_follow_up_note: string | null
          competitive_intel: string | null
          contact_person: string | null
          contact_type: string | null
          contract_lockin_status: string | null
          country: string | null
          created_at: string
          current_marketing_channels: string | null
          current_monthly_ad_spend: string | null
          current_solution_satisfaction: string | null
          date_of_birth: string | null
          deep_crawl_attempted: boolean
          disqualified: boolean
          disqualified_at: string | null
          disqualified_notes: string | null
          disqualified_reason: string | null
          dm_email: string | null
          dm_enrich_attempted: boolean
          dm_enrich_source: string | null
          dm_enriched_at: string | null
          dm_linkedin: string | null
          dm_name: string | null
          dm_phone: string | null
          dm_phone_blocklist: string[]
          dm_phone_preferred: string | null
          dm_phone_type: string | null
          dm_phone_verified: boolean
          dm_phone_verified_at: string | null
          dm_role: string | null
          dnc_notes: string | null
          dnc_reason: string | null
          dnc_recorded_at: string | null
          email: string | null
          eod_email_flagged_at: string | null
          eod_email_flagged_by: string | null
          eod_email_sent_at: string | null
          estimated_annual_revenue: string | null
          existing_agency_name: string | null
          existing_agency_notes: string | null
          existing_agency_services: string[]
          facebook_ads_manager_id: string | null
          fbclid: string | null
          follow_up_note: string | null
          gatekeeper_name: string | null
          gatekeeper_notes: string | null
          gatekeeper_role: string | null
          gbp_rating: number | null
          gbraid: string | null
          gclid: string | null
          ghl_contact_id: string | null
          ghl_contact_id_legacy: string | null
          gmb_link: string | null
          gmb_lookup_at: string | null
          gmb_lookup_attempted: boolean
          google_last_review_date: string | null
          google_rating: number | null
          google_review_count: number | null
          has_existing_agency: boolean | null
          has_facebook_ads: string | null
          has_google_ads: string | null
          has_seo: string | null
          id: string
          import_batch: string | null
          industry: string
          is_archived: boolean
          is_dnc: boolean
          job_role: string | null
          key_objection: string | null
          key_quote: string | null
          landing_page_url: string | null
          last_appointment_calendar: string | null
          last_call_sentiment: string | null
          last_called_at: string | null
          last_outcome: Database["public"]["Enums"]["call_outcome"] | null
          latest_appointment_outcome:
            | Database["public"]["Enums"]["appointment_outcome"]
            | null
          latest_appointment_recorded_at: string | null
          latest_appointment_scheduled_for: string | null
          lead_channel: string | null
          lead_ref: string | null
          lead_source: string | null
          lead_source_dependency: string | null
          lead_status: string | null
          lead_type: string
          lifecycle_reason: string | null
          lifecycle_stage: string
          marketing_pain_points: string | null
          meeting_booked_date: string | null
          merged_into_contact_id: string | null
          mobile_reaches_gatekeeper: boolean
          monthly_retainer_value: number | null
          monthly_revenue: number | null
          monthly_revenue_evidence: string | null
          monthly_revenue_set_at: string | null
          monthly_revenue_source: string | null
          need_identified: string | null
          next_followup_date: string | null
          noshow_count: number | null
          number_of_trucks_vans: number | null
          nurture_last_email: number | null
          objection_notes: string | null
          owner_id: string | null
          phone: string
          phone_e164: string | null
          phone_number_quality: Database["public"]["Enums"]["phone_number_quality"]
          phone_type: string | null
          postal_code: string | null
          preferred_contact_method: string | null
          problem_resonance: string | null
          proposal_format: string | null
          prospect_tier: string | null
          qualified: boolean
          qualified_at: string | null
          rep_coaching_notes: string | null
          review_count: number | null
          revival_date: string | null
          segment: string | null
          segment_changed_at: string | null
          seo_visibility: string | null
          service_area: string | null
          service_type: string[] | null
          social_media_presence: string | null
          stakeholders: string | null
          state: string | null
          state_backfill_at: string | null
          state_backfill_attempted: boolean
          state_backfill_result: string | null
          status: string
          student_email: string | null
          student_first_name: string | null
          student_last_name: string | null
          student_outreach_email: string | null
          student_purchased_from_list: string | null
          tags: string[]
          team_size: number | null
          team_size_evidence: string | null
          team_size_set_at: string | null
          team_size_source: string | null
          timezone: string | null
          trade_type: string | null
          updated_at: string
          uploaded_by: string | null
          utm_ad_name: string | null
          utm_ad_set: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          vertical: string | null
          voicemail_count: number
          wbraid: string | null
          website: string | null
          website_quality: string | null
          work_type: string | null
          years_in_business: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "contacts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      count_contacts_with_dm_email: {
        Args: { _email: string; _exclude_id: string }
        Returns: number
      }
      count_contacts_with_phone_digits: {
        Args: { _digits: string; _exclude_id: string }
        Returns: number
      }
      count_state_backfill_pending: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      dialer_closed_states: { Args: { _at?: string }; Returns: string[] }
      dialer_detail_fields: {
        Args: Record<PropertyKey, never>
        Returns: {
          field: string
          kind: string
        }[]
      }
      dialer_detail_filter_ids: { Args: { _filters: Json }; Returns: string[] }
      dialer_detail_predicate: { Args: { _filter: Json }; Returns: string }
      dialer_detail_reject: {
        Args: { _field: string; _op: string }
        Returns: string
      }
      dialer_detail_where: { Args: { _filters: Json }; Returns: string }
      dialpad_backfill_window: {
        Args: { cap?: number; since_ms: number; until_ms: number }
        Returns: number
      }
      dm_name_for_contact: {
        Args: { business: string; dm: string; source: string }
        Returns: string
      }
      export_contacts_for_ghl_link: {
        Args: Record<PropertyKey, never>
        Returns: {
          business_name: string
          contact_id: string
          outcome: string
          phone: string
          status: string
        }[]
      }
      export_contacts_for_linking: {
        Args: { p_limit?: number }
        Returns: {
          business_name: string
          ghl_contact_id: string
          id: string
          phone: string
          status: string
        }[]
      }
      find_contacts_by_phone_digits: {
        Args: { _digits: string }
        Returns: {
          id: string
          last_called_at: string
        }[]
      }
      find_exact_phone_duplicate_groups: {
        Args: Record<PropertyKey, never>
        Returns: {
          contact_count: number
          contact_ids: string[]
          normalized_phone: string
        }[]
      }
      get_call_logs_compact: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
      get_contact_attempt_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          call_attempt_count: number
          contacts: number
        }[]
      }
      get_contact_detail_coverage: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_dial_hour_stats: {
        Args: { _from: string; _to: string; _user_id?: string }
        Returns: {
          book_rate_pct: number
          bookings: number
          connects: number
          contact_rate_pct: number
          conv_2min: number
          conv_rate_pct: number
          dials: number
          hour_of_day: number
          leads_dialed: number
          new_leads: number
          redials: number
        }[]
      }
      get_dialer_filter_options: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_dialer_queue_count: {
        Args: {
          _business_size: string
          _buying_signal_strength: string
          _call_recency: string
          _contact_owner: string
          _detail_filters?: Json
          _dnc_reasons: string[]
          _dq_reasons: string[]
          _existing_agency_services: string[]
          _has_dm_phone: boolean
          _has_existing_agency: string
          _has_facebook_ads: string
          _has_google_ads: string
          _include_disqualified: boolean
          _include_dnc: boolean
          _industries: string[]
          _lead_channel: string
          _lead_source: string
          _lead_type: string
          _min_gbp_rating: number
          _min_review_count: number
          _mobile_gatekeeper: string
          _phone_type: string
          _prospect_tier: string
          _session_id: string
          _states: string[]
          _trade_types: string[]
          _work_type: string
        }
        Returns: number
      }
      get_dialer_queue_count_core: {
        Args: {
          _business_size?: string
          _buying_signal_strength?: string
          _call_recency?: string
          _contact_owner?: string
          _detail_filters?: Json
          _dnc_reasons?: string[]
          _dq_reasons?: string[]
          _existing_agency_services?: string[]
          _has_dm_phone?: boolean
          _has_existing_agency?: string
          _has_facebook_ads?: string
          _has_google_ads?: string
          _include_disqualified?: boolean
          _include_dnc?: boolean
          _industries?: string[]
          _lead_channel?: string
          _lead_source?: string
          _lead_type?: string
          _min_gbp_rating?: number
          _min_review_count?: number
          _mobile_gatekeeper?: string
          _phone_type?: string
          _prospect_tier?: string
          _session_id: string
          _states?: string[]
          _trade_types?: string[]
          _work_type?: string
        }
        Returns: number
      }
      get_new_clients: {
        Args: { _from: string; _to: string }
        Returns: {
          business_name: string
          channel: string
          contact_id: string
          dialled: boolean
          first_start: string
          mrr: number
          one_off: number
          source: string
        }[]
      }
      get_productive_activity_by_day: {
        Args: { _from_day: string; _to_day: string }
        Returns: {
          bookings: number
          day: string
          dials: number
          talk_seconds: number
          user_id: string
        }[]
      }
      get_rep_eod_metrics: {
        Args: { _date: string; _user_id: string }
        Returns: Json
      }
      get_rep_funnel_by_day: {
        Args: { _from: string; _user: string }
        Returns: {
          day: string
          dials: number
          first_bookings: number
          pickups: number
          resolved: number
          sat: number
        }[]
      }
      get_rep_funnel_counts: {
        Args: { _days?: number; _user: string }
        Returns: {
          active_days: number
          dials: number
          first_bookings: number
          pickups: number
          resolved: number
          sat: number
        }[]
      }
      get_rep_ghl_call_metrics: {
        Args: { _date: string; _user_id: string }
        Returns: Json
      }
      get_rep_meeting_stats: {
        Args: { _from: string; _include_former?: boolean; _to: string }
        Returns: {
          cancelled: number
          contacts_won: number
          ghl_user_id: string
          has_dialer_account: boolean
          is_active: boolean
          meetings_booked: number
          noshow: number
          pending: number
          rep_name: string
          rep_user_id: string
          reschedule_rate_pct: number
          rescheduled: number
          reschedules: number
          show_rate_pct: number
          showed: number
          upcoming: number
        }[]
      }
      get_setter_first_deals: {
        Args: Record<PropertyKey, never>
        Returns: {
          amount: number
          billing_period: string
          business_name: string
          contact_id: string
          deal_id: string
          first_month_amount: number
          payments: Json
          setter_id: string
          start_date: string
          status: string
        }[]
      }
      get_setter_verbal_deals: {
        Args: Record<PropertyKey, never>
        Returns: {
          business_name: string
          contact_id: string
          retainer: number
          setter_id: string
          upfront: number
          verbal_on: string
        }[]
      }
      get_source_funnel: {
        Args: {
          _basis?: string
          _from: string
          _group?: string
          _stream?: string
          _to: string
        }
        Returns: {
          cancelled: number
          channel: string
          close_from_booked_pct: number
          close_from_show_pct: number
          contacts_booked: number
          contacts_showed: number
          contacts_won: number
          contacts_won_showed: number
          meetings_booked: number
          mrr: number
          noshow: number
          pending: number
          reschedule_rate_pct: number
          rescheduled: number
          reschedules: number
          show_rate_pct: number
          showed: number
          source: string
          total_amount: number
          upcoming: number
        }[]
      }
      get_study_meeting_links: {
        Args: Record<PropertyKey, never>
        Returns: {
          pipeline_item_id: string
          share_url: string
        }[]
      }
      ghl_event_closer: {
        Args: { _contact_id: string; _scheduled_for: string }
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      identify_inbound_caller: {
        Args: { _digits: string }
        Returns: {
          business_name: string
          call_attempt_count: number
          dm_name: string
          follow_up_note: string
          gatekeeper_name: string
          id: string
          industry: string
          is_archived: boolean
          last_called_at: string
          last_outcome: string
          lifecycle_stage: string
          matched_on: string
          next_followup_date: string
          state: string
        }[]
      }
      increment_rotation_dial_count: {
        Args: { _user_id: string }
        Returns: number
      }
      is_admin_or_coach: { Args: { _user_id: string }; Returns: boolean }
      is_team_member: { Args: { _user_id: string }; Returns: boolean }
      lifecycle_rank: { Args: { stage: string }; Returns: number }
      list_admin_user_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      list_my_sessions: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          ip: string
          not_after: string
          refreshed_at: string
          session_id: string
          updated_at: string
          user_agent: string
        }[]
      }
      log_outside_meeting: {
        Args: {
          _at: string
          _business: string
          _closer: string
          _detail: string
          _email: string
          _format: string
          _industry: string
          _person: string
          _phone: string
          _source: string
        }
        Returns: Json
      }
      mark_my_reviews_seen: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      meeting_channel: {
        Args: {
          p: Omit<
            Database["public"]["Tables"]["pipeline_items"]["Row"],
            Database["public"]["Tables"]["pipeline_items"]["ComputedFields"]
          >
        }
        Returns: string
      }
      merge_contacts: {
        Args: { _losers: string[]; _master: string }
        Returns: Json
      }
      move_count: {
        Args: {
          p: Omit<
            Database["public"]["Tables"]["pipeline_items"]["Row"],
            Database["public"]["Tables"]["pipeline_items"]["ComputedFields"]
          >
        }
        Returns: number
      }
      normalise_lead_channel: { Args: { _v: string }; Returns: string }
      number_audit: { Args: Record<PropertyKey, never>; Returns: Json }
      pick_state_backfill_contacts: {
        Args: { _limit: number }
        Returns: {
          id: string
          state: string
          website: string
        }[]
      }
      preview_dialer_leads:
        | {
            Args: {
              _business_size?: string
              _buying_signal_strength?: string
              _claim_size?: number
              _contact_owner?: string
              _has_dm_phone?: boolean
              _has_facebook_ads?: string
              _has_google_ads?: string
              _industries?: string[]
              _min_gbp_rating?: number
              _min_review_count?: number
              _phone_type?: string
              _prospect_tier?: string
              _session_id: string
              _states?: string[]
              _trade_types?: string[]
              _work_type?: string
            }
            Returns: Json
          }
        | {
            Args: {
              _business_size?: string
              _buying_signal_strength?: string
              _claim_size?: number
              _contact_owner?: string
              _dnc_reasons?: string[]
              _dq_reasons?: string[]
              _existing_agency_services?: string[]
              _has_dm_phone?: boolean
              _has_existing_agency?: string
              _has_facebook_ads?: string
              _has_google_ads?: string
              _include_disqualified?: boolean
              _include_dnc?: boolean
              _industries?: string[]
              _min_gbp_rating?: number
              _min_review_count?: number
              _phone_type?: string
              _prospect_tier?: string
              _session_id: string
              _states?: string[]
              _trade_types?: string[]
              _work_type?: string
            }
            Returns: Json
          }
      refresh_dialer_lead_locks: {
        Args: {
          _contact_ids?: string[]
          _lock_minutes?: number
          _session_id: string
        }
        Returns: number
      }
      refresh_person_first_names: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      release_dialer_lead_locks: {
        Args: { _contact_ids?: string[]; _session_id: string }
        Returns: number
      }
      relink_ghl_appointments: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      reschedule_kind: {
        Args: { _pipeline_item_id: string; _to: string }
        Returns: string
      }
      resolve_meeting_bucket: {
        Args: {
          _outcome: Database["public"]["Enums"]["appointment_outcome"]
          _scheduled_for: string
          _status: Database["public"]["Enums"]["pipeline_status"]
        }
        Returns: string
      }
      resolved_bucket: {
        Args: { "": Database["public"]["Tables"]["pipeline_items"]["Row"] }
        Returns: {
          error: true
        } & "the function public.resolved_bucket with parameter or with a single unnamed json/jsonb parameter, but no matches were found in the schema cache"
      }
      save_loom_review: {
        Args: {
          _calls: Json
          _course: string
          _duration: number
          _id: string
          _loom_url: string
          _notes: string
          _reps: string[]
          _section: string
          _title: string
        }
        Returns: string
      }
      set_appointment_outcome: {
        Args: {
          _appointment_id: string
          _notes?: string
          _outcome: string
          _reason?: string
        }
        Returns: undefined
      }
      set_ghl_contact_id: {
        Args: { p_contact_id: string; p_ghl_contact_id: string }
        Returns: undefined
      }
      tier_for: {
        Args: { _monthly_revenue: number; _team_size: number }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "sales_rep" | "coach"
      appointment_outcome:
        | "no_show"
        | "rescheduled"
        | "showed_closed"
        | "showed_no_close"
        | "showed_verbal_commitment"
        | "second_meeting_booked"
        | "no_close_follow_up"
        | "disqualified"
        | "cancelled"
      call_outcome:
        | "no_answer"
        | "voicemail"
        | "not_interested"
        | "dnc"
        | "follow_up"
        | "booked"
        | "wrong_number"
        | "disqualified"
        | "gatekeeper"
      contact_note_source:
        | "manual"
        | "dialpad_summary"
        | "dialpad_transcript"
        | "ai_summary"
        | "call_transcript"
      phone_number_quality: "unconfirmed" | "confirmed" | "suspect" | "dead"
      pipeline_status: "open" | "completed" | "canceled"
      pipeline_type: "follow_up" | "booked"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "sales_rep", "coach"],
      appointment_outcome: [
        "no_show",
        "rescheduled",
        "showed_closed",
        "showed_no_close",
        "showed_verbal_commitment",
        "second_meeting_booked",
        "no_close_follow_up",
        "disqualified",
        "cancelled",
      ],
      call_outcome: [
        "no_answer",
        "voicemail",
        "not_interested",
        "dnc",
        "follow_up",
        "booked",
        "wrong_number",
        "disqualified",
        "gatekeeper",
      ],
      contact_note_source: [
        "manual",
        "dialpad_summary",
        "dialpad_transcript",
        "ai_summary",
        "call_transcript",
      ],
      phone_number_quality: ["unconfirmed", "confirmed", "suspect", "dead"],
      pipeline_status: ["open", "completed", "canceled"],
      pipeline_type: ["follow_up", "booked"],
    },
  },
} as const
