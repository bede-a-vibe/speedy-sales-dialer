import { useMemo } from "react";
import { BarChart3 } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { DashboardTargetsOverview } from "@/components/targets/DashboardTargetsOverview";
import { LiveActivityFeed } from "@/components/LiveActivityFeed";
import { TeamLeaderboard } from "@/components/TeamLeaderboard";
import { DashboardGreeting } from "@/components/dashboard/DashboardGreeting";
import { DashboardQuickStats } from "@/components/dashboard/DashboardQuickStats";
import { DashboardPerformancePanel } from "@/components/dashboard/DashboardPerformancePanel";
import { MyNumbers } from "@/components/dashboard/MyNumbers";
import { PayThisMonthCard } from "@/components/dashboard/PayThisMonthCard";
import { DashboardFold } from "@/components/dashboard/DashboardFold";
import { MyBookingsSection } from "@/components/dashboard/MyBookingsSection";
import { BestHoursSection } from "@/components/dashboard/BestHoursSection";
import { MyEarningsSection } from "@/components/dashboard/MyEarningsSection";
import { MySalesPanel } from "@/components/dashboard/MySalesPanel";
import { DailyAchievements, LongTermAchievements } from "@/components/dashboard/AchievementBadges";
import { DailyProgressRing } from "@/components/dashboard/DailyProgressRing";
import { MilestonePopup } from "@/components/dashboard/MilestonePopup";
import { EodReportCard } from "@/components/dashboard/EodReportCard";
import { useTodayCallCount } from "@/hooks/useCallLogs";
import { useAchievementData } from "@/hooks/useAchievementData";
import { usePerformanceTargets } from "@/hooks/usePerformanceTargets";
import { deriveAllTargets } from "@/lib/performanceTargets";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: todaysCalls = 0 } = useTodayCallCount(user?.id);
  const { data: targets = [] } = usePerformanceTargets();
  // Fetched ONCE here and shared by both achievement panels — each used to run
  // its own full-history aggregation over every call log.
  const achievementData = useAchievementData(user?.id);

  const dailyTarget = useMemo(() => {
    if (!user?.id) return 50;
    const derived = deriveAllTargets(targets);
    const dt = derived.individualDaily.find(
      (t) => t.user_id === user.id && t.metric_key === "dials"
    );
    return dt?.target_value && dt.target_value > 0 ? Math.round(dt.target_value) : 50;
  }, [targets, user?.id]);

  return (
    <AppLayout title="Dashboard">
      <MilestonePopup todaysCalls={todaysCalls} dailyTarget={dailyTarget} />
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Row 0: End of day — slim bar, pinned top. Deliberately one line:
            it sits above everything a rep reads all day, so it earns the space
            by being thin rather than loud. */}
        <EodReportCard />

        {/* Row 1: Greeting */}
        <DashboardGreeting dailyTarget={dailyTarget} />

        {/* Row 2: Quick Stats */}
        <DashboardQuickStats />

        {/* Row 3: Today, one card: the dial ring beside today's numbers. They
            used to be two cards of different heights with dead space under
            the numbers. */}
        <section className="rounded-xl border border-border bg-card p-5" aria-label="Today">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-primary" aria-hidden="true" />
            <h3 className="text-[10px] uppercase tracking-widest text-muted-foreground">Today</h3>
          </div>
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[180px_1fr]">
            <DailyProgressRing embedded />
            <DashboardPerformancePanel embedded />
          </div>
        </section>

        {/* Row 4: when to dial. Open for setters, one line for everyone else. */}
        <BestHoursSection />

        {/* Row 5: Today's achievements: the game stays front and centre */}
        <DailyAchievements data={achievementData} />

        {/* Row 6: Pay this month (own for setters on a plan; every setter for admins) */}
        <PayThisMonthCard />

        {/* Row 6.5: what the setter is on pace to earn, and their own target */}
        <MyEarningsSection />

        {/* Row 7: Leaderboard + Activity Feed, level with each other */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TeamLeaderboard />
          <LiveActivityFeed />
        </div>

        {/* Row 8: everything else, one line each until opened */}
        <div className="space-y-3">
          <MyBookingsSection />
          <DashboardFold id="my-numbers" title="My numbers" summary="Your setting and closing, day by day">
            <MyNumbers embedded />
          </DashboardFold>
          <DashboardFold id="my-goals" title="My goals" summary="Today's setter and closer targets">
            <DashboardTargetsOverview />
          </DashboardFold>
          <DashboardFold id="my-sales" title="My sales" summary="Closes you've booked, all time">
            <MySalesPanel />
          </DashboardFold>
          <DashboardFold id="achievements" title="Weekly and lifetime badges" summary="Streaks, big weeks and all-time milestones">
            <LongTermAchievements data={achievementData} />
          </DashboardFold>
        </div>
      </div>
    </AppLayout>
  );
}
