import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCallOpeners } from "@/hooks/useCallOpeners";
import { PhoneMissed, PhoneOff, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const NONE = "__none__";

export interface ConversationProgressState {
  openerId: string | null;
  reachedConnection: boolean;
  reachedProblem: boolean;
  reachedSolution: boolean;
  reachedPitched: boolean;
  reachedCommitment: boolean;
  exitReasonConnection: string | null;
  exitReasonProblem: string | null;
  exitReasonSolution: string | null;
  exitReasonCommitment: string | null;
  exitReasonBooking: string | null;
  exitReasonNotes: string | null;
}

export const EMPTY_CONVERSATION_PROGRESS: ConversationProgressState = {
  openerId: null,
  reachedConnection: false,
  reachedProblem: false,
  reachedSolution: false,
  reachedPitched: false,
  reachedCommitment: false,
  exitReasonConnection: null,
  exitReasonProblem: null,
  exitReasonSolution: null,
  exitReasonCommitment: null,
  exitReasonBooking: null,
  exitReasonNotes: null,
};

interface Props {
  value: ConversationProgressState;
  onChange: (next: ConversationProgressState) => void;
  /** When the rep has selected "booked" outcome we hide the exit picker entirely. */
  outcomeIsBooked?: boolean;
  /** When true, render without the outer card chrome / heading (for embedding inside another card). */
  embedded?: boolean;
  /** One-tap "the line dropped" — fills progress + schedules an immediate ring-back. */
  onCallDropped?: () => void;
}

type ReachedStage = "reachedConnection" | "reachedProblem" | "reachedSolution" | "reachedPitched" | "reachedCommitment";
const REACHED_STAGES: ReachedStage[] = ["reachedConnection", "reachedProblem", "reachedSolution", "reachedPitched", "reachedCommitment"];
export function updateReachedStage(value: ConversationProgressState, stage: ReachedStage, checked: boolean): ConversationProgressState {
  const next = { ...value };
  const index = REACHED_STAGES.indexOf(stage);
  REACHED_STAGES.forEach((key, i) => {
    if ((checked && i <= index) || (!checked && i >= index)) next[key] = checked;
  });
  return next;
}

/** Keep the explicit pitch checkpoint in the existing call notes, independently of solution awareness. */
export function withPitchedStageNote(notes: string, pitched: boolean): string | undefined {
  return [notes.trim(), pitched ? "Stage reached: Pitched" : ""].filter(Boolean).join("\n") || undefined;
}

/**
 * The conversation block of Log This Call. The stage pills and the per-stage
 * exit reason were retired on 2 Dec 2026: conversations are now counted from
 * talk time (2 minutes or more), so the rep only tags a hang-up at the opener
 * or a dropped line, picks the opener, and can leave a line of context. The
 * state model keeps its stage fields so saved drafts and call_logs still fit.
 */
export function ConversationProgressPanel({ value, onChange, outcomeIsBooked, embedded, onCallDropped }: Props) {
  const { data: openers = [] } = useCallOpeners();

  const isImmediateHangUp =
    !value.reachedConnection &&
    !value.reachedProblem &&
    !value.reachedSolution &&
    !value.reachedPitched &&
    !value.reachedCommitment &&
    value.exitReasonConnection === "hung_up_immediately";

  const tagImmediateHangUp = () => {
    if (isImmediateHangUp) {
      onChange({ ...value, exitReasonConnection: null });
      return;
    }
    onChange({
      ...value,
      reachedConnection: false,
      reachedProblem: false,
      reachedSolution: false,
      reachedPitched: false,
      reachedCommitment: false,
      exitReasonConnection: "hung_up_immediately",
      exitReasonProblem: null,
      exitReasonSolution: null,
      exitReasonCommitment: null,
      exitReasonBooking: null,
    });
  };

  const inner = (
    <>
      {!outcomeIsBooked && (
        <div className={cn("grid gap-1.5", onCallDropped ? "grid-cols-2" : "grid-cols-1")}>
          <Button
            type="button"
            variant={isImmediateHangUp ? "destructive" : "outline"}
            size="sm"
            onClick={tagImmediateHangUp}
            aria-pressed={isImmediateHangUp}
            className={cn(
              "h-8 justify-start gap-1.5 px-2.5 text-xs",
              !isImmediateHangUp && "border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive",
            )}
            title="They hung up during or straight after the opener"
          >
            <PhoneOff className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{isImmediateHangUp ? "Hung up at opener ✓" : "Hung up at opener"}</span>
          </Button>
          {onCallDropped && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onCallDropped}
              className="h-8 justify-start gap-1.5 border-amber-500/40 px-2.5 text-xs text-amber-700 hover:bg-amber-500/10 hover:text-amber-700 dark:text-amber-300 dark:hover:text-amber-300"
              title="The line dropped: tag it and ring them straight back"
            >
              <PhoneMissed className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Dropped, ring back</span>
            </Button>
          )}
        </div>
      )}

      <div className="min-w-0 space-y-1">
        <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Opener</Label>
        <Select
          value={value.openerId ?? NONE}
          onValueChange={(v) => onChange({ ...value, openerId: v === NONE ? null : v })}
        >
          <SelectTrigger className="h-8 border-border bg-background text-xs" aria-label="Opener used">
            <SelectValue placeholder="Opener (optional)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={NONE}>Not tracked</SelectItem>
            {openers.map((o) => (
              <SelectItem key={o.id} value={o.id}>{o.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {!outcomeIsBooked && (
        <Textarea
          value={value.exitReasonNotes ?? ""}
          onChange={(e) => onChange({ ...value, exitReasonNotes: e.target.value || null })}
          placeholder="Context (optional): their words, the objection, the colour"
          rows={1}
          className="min-h-[36px] resize-y py-2 text-xs"
          aria-label="Context for how the call ended"
        />
      )}
    </>
  );

  if (embedded) {
    return <div className="space-y-2.5">{inner}</div>;
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-2.5">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-primary" />
        <h3 className="text-[10px] uppercase tracking-widest text-muted-foreground">Conversation Progress</h3>
      </div>
      {inner}
    </div>
  );
}
