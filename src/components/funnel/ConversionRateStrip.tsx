import type { ReportMetrics } from "@/lib/reportMetrics";
import { StatCard } from "@/components/StatCard";
import { formatDurationSeconds } from "@/lib/duration";

interface Props {
  metrics: ReportMetrics;
}

function pct(n: number, d: number) {
  return d > 0 ? Math.round((n / d) * 100) : 0;
}

export function ConversionRateStrip({ metrics }: Props) {
  const setter = metrics.appointmentPerformance.setter;
  const dialPickup = metrics.dialer.pickUpRate;
  const conversations = metrics.dialer.conversations;
  const conversationBooking = metrics.dialer.conversationToBookingRate;
  // A conversation is a call with 2 minutes or more of talk time.
  const pickupConversationValue = pct(conversations, metrics.dialer.pickUps);
  const pickupBooking = metrics.bookingsMade.pickUpsToBookingRate;
  // The glossary definition: showed over every RESOLVED slot (showed + no-show + cancelled + rescheduled).
  // Dividing by appointmentsScheduled counted upcoming and cancelled bookings as if they had been missed.
  const bookingShowed = setter.showUpRate;
  // The strip is labelled Showed → Closed, so it must be closed over ALL showed, not the pitched-and-qualified close rate.
  const showedClosed = setter.showToCloseRate;
  const leadBooked = pct(metrics.bookingsMade.totalBookingsMade, metrics.dialer.uniqueLeadsDialed);
  const costPerConv = metrics.dialer.conversations > 0
    ? Math.round(metrics.dialer.totalTalkTimeSeconds / metrics.dialer.conversations)
    : 0;

  return (
    <div className="space-y-2">
      <h3 className="text-[10px] uppercase tracking-widest text-muted-foreground">Key Conversion Rates</h3>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8">
        <StatCard compact label="Dial → Pickup" value={`${dialPickup}%`} />
        <StatCard
          compact
          label="Pickup → Conversation"
          value={`${pickupConversationValue}%`}
          subtext="conversations (2 min+) ÷ pick ups"
        />
        <StatCard
          compact
          label="Conversation → Booking"
          value={`${conversationBooking}%`}
          subtext="bookings ÷ conversations"
        />
        <StatCard compact label="Pickup → Booking" value={`${pickupBooking}%`} />
        <StatCard compact label="Show-Up Rate" value={`${bookingShowed}%`} subtext="first meetings: showed ÷ resolved slots" />
        <StatCard compact label="Showed → Closed" value={`${showedClosed}%`} />
        <StatCard compact label="Lead → Booked" value={`${leadBooked}%`} />
        <StatCard
          compact
          label="Talk / Conversation"
          value={formatDurationSeconds(costPerConv)}
          subtext="avg time per conv"
        />
      </div>
    </div>
  );
}