import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useRampBands, useTeamTargets } from "@/hooks/useKpiSettings";
import { rampForTenure } from "@/lib/kpiStandards";
import { DEFAULT_CONFIG, bandFunnel, dailyDialTarget, targetsFor, type Targets } from "@/lib/teamTargets";

export interface MyTargets {
  /** Daily targets for the tenure band the rep is in: the same numbers as their scorecard. */
  targets: Targets;
  /** Dials a day, always a usable number. */
  dialTarget: number;
  bandLabel: string;
  tenureDay: number;
  isLoading: boolean;
}

/**
 * A rep's own daily targets, from Team KPIs (kpi_settings.team_targets) and the
 * tenure ramp. Every goal a rep sees comes through here, so the Dashboard, the
 * dialer and the scorecards cannot disagree. Before 4 Dec 2026 the Dashboard
 * read the retired performance_targets table and showed 50 calls a day to
 * anyone without a row in it.
 */
export function useMyTargets(userId?: string | null): MyTargets {
  const { data: cfg = DEFAULT_CONFIG, isLoading: cfgLoading } = useTeamTargets();
  const { data: ramp, isLoading: rampLoading } = useRampBands();
  const { data: startIso, isLoading: startLoading } = useQuery({
    queryKey: ["profile-start", userId],
    enabled: !!userId,
    staleTime: 60 * 60_000,
    queryFn: async (): Promise<string | null> => {
      const { data, error } = await supabase.from("profiles").select("created_at").eq("user_id", userId!).maybeSingle();
      if (error) throw error;
      return data?.created_at ?? null;
    },
  });

  return useMemo(() => {
    const { band, day } = rampForTenure(startIso, new Date(), ramp?.bands);
    return {
      targets: bandFunnel(targetsFor(cfg, userId ?? "").t, band),
      dialTarget: dailyDialTarget(cfg, userId, band),
      bandLabel: band.label,
      tenureDay: day,
      isLoading: cfgLoading || rampLoading || (!!userId && startLoading),
    };
  }, [cfg, ramp, startIso, userId, cfgLoading, rampLoading, startLoading]);
}
