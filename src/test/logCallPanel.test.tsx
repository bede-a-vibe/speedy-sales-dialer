import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LogCallPanel } from "@/components/dialer/LogCallPanel";
import { EMPTY_CONVERSATION_PROGRESS } from "@/components/dialer/ConversationProgressPanel";

vi.mock("@/hooks/useCallOpeners", () => ({ useCallOpeners: () => ({ data: [] }) }));

function renderPanel(overrides: Partial<React.ComponentProps<typeof LogCallPanel>> = {}) {
  const onOutcomeClick = vi.fn();
  const onConversationProgressChange = vi.fn();
  const onDqReasonChange = vi.fn();
  render(
    <LogCallPanel
      selectedOutcome={null}
      onOutcomeClick={onOutcomeClick}
      isFastLogOutcome={() => true}
      canSubmit
      conversationProgress={EMPTY_CONVERSATION_PROGRESS}
      onConversationProgressChange={onConversationProgressChange}
      onDqReasonChange={onDqReasonChange}
      onEmailFlagChange={() => {}}
      onMobileGatekeeperChange={() => {}}
      {...overrides}
    />,
  );
  return { onOutcomeClick, onConversationProgressChange, onDqReasonChange };
}

// The condensed Log This Call panel (29 Oct 2026): every outcome in one grid,
// flags as chips. The stage pills were retired 2 Dec 2026.
describe("LogCallPanel, condensed", () => {
  it("shows all eight outcomes with their number-key shortcuts in one group", () => {
    renderPanel();
    const group = screen.getByRole("group", { name: "Call outcome" });
    const buttons = group.querySelectorAll("button");
    expect(buttons).toHaveLength(8);
    const keys = [...group.querySelectorAll("kbd")].map((k) => k.textContent);
    expect([...keys].sort()).toEqual(["1", "2", "3", "4", "5", "6", "7", "8"]);
    expect(screen.getByRole("button", { name: /No Answer/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Book/ })).toBeInTheDocument();
  });

  it("has no stage pills or per-stage exit reason, and still tags a hang-up at the opener", () => {
    const { onConversationProgressChange } = renderPanel();
    expect(screen.queryByRole("group", { name: "Stages reached" })).toBeNull();
    for (const name of ["Connected", "Problem", "Solution", "Pitched", "Commitment"]) {
      expect(screen.queryByRole("button", { name })).toBeNull();
    }
    expect(screen.queryByText(/^Ended at/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Hung up at opener/ }));
    expect(onConversationProgressChange.mock.calls[0][0].exitReasonConnection).toBe("hung_up_immediately");
  });

  it("shows the DQ reasons as a required radio group only when Disqualified is picked", () => {
    renderPanel();
    expect(screen.queryByRole("radiogroup", { name: "DQ reason" })).toBeNull();
  });

  it("DQ reasons appear for a disqualified outcome and report the pick", () => {
    const { onDqReasonChange } = renderPanel({ selectedOutcome: "disqualified" });
    const group = screen.getByRole("radiogroup", { name: "DQ reason" });
    const radios = group.querySelectorAll("[role=radio]");
    expect(radios.length).toBeGreaterThanOrEqual(3);
    fireEvent.click(radios[0]);
    expect(onDqReasonChange).toHaveBeenCalledTimes(1);
  });

  it("keeps the two flags as chips and the fast-log hint on the selected outcome", () => {
    renderPanel({ selectedOutcome: "no_answer" });
    expect(screen.getByRole("button", { name: /Worth an email tonight/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Mobile reaches a gatekeeper/ })).toBeInTheDocument();
    expect(screen.getByText("again = save")).toBeInTheDocument();
  });
});
