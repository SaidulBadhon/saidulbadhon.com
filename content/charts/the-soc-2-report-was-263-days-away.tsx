// Charts for content/blogs/the-soc-2-report-was-263-days-away.mdx.
// The timelines are Jutsu's default audit plans (jutsu-siem packages/grc/content/timelines/soc2.ts),
// read on December 6, 2026. They are planning defaults, not AICPA rules: your auditor and your
// own pace decide the real dates.
import ChartFigure from "@/components/charts/chart-figure";
import StackedBarChart from "@/components/charts/stacked-bar-chart";
import StatTiles from "@/components/charts/stat-tiles";
import type { Series } from "@/components/charts/utils";

export function AtAGlance() {
  return (
    <StatTiles
      title="The security review, in four numbers"
      tiles={[
        {
          label: "A first SOC 2 Type 2, from a standing start",
          value: "263 days",
          detail: "Jutsu's default plan, including a 90-day window",
          trend: "caution",
        },
        {
          label: "Questions in the CAIQ, a common questionnaire",
          value: "283",
          detail: "Cloud Security Alliance, version 4.1",
          trend: "flat",
        },
        {
          label: "Average security review",
          value: "3.1 weeks",
          detail: "Deals delayed for 52% of sales teams (Conveyor)",
          trend: "caution",
        },
        {
          label: "Breaches that involved a third party",
          value: "48%",
          detail: "Why buyers check you at all (Verizon DBIR 2026)",
          trend: "caution",
        },
      ]}
      footer={
        <>
          Sources: Jutsu&rsquo;s default audit timeline (its code), the Cloud Security Alliance (February 2026), Conveyor&rsquo;s
          2024 State of Security Review as cited in its June 2025 announcement, and Verizon&rsquo;s 2026 Data Breach
          Investigations Report. Read on December 6, 2026.
        </>
      }
    />
  );
}

const ready: Series = { key: "ready", label: "Get ready", color: "var(--viz-context)" };
const observe: Series = { key: "observe", label: "Observation window", color: "var(--viz-caution)" };
const audit: Series = { key: "audit", label: "Audit and report", color: "var(--viz-jutsu)" };

/** Days per stage. Get ready = scope 14 + policies 30 + controls 45 + people 21 + readiness 7. */
const READY = 14 + 30 + 45 + 21 + 7; // 117
const OBSERVE = 90;
/** Audit and report = fieldwork 21 + findings 14 + report 21. */
const AUDIT = 21 + 14 + 21; // 56

const plans = [
  { label: "SOC 2 Type 1", sublabel: "Controls as designed, on one date", values: { ready: READY, observe: 0, audit: AUDIT } },
  {
    label: "SOC 2 Type 2",
    sublabel: "Controls working, across a window",
    values: { ready: READY, observe: OBSERVE, audit: AUDIT },
  },
];

const days = (value: number) => `${value} days`;

export function AuditTimelineChart() {
  const parts = [ready, observe, audit];
  return (
    <ChartFigure
      title="A first SOC 2 report, from a standing start"
      description="Days from deciding to do it to holding the report, on Jutsu's default audit plans. A Type 2 report can't arrive before its observation window ends, however fast the rest goes."
      legend={{ series: parts, mark: "bar" }}
      source={
        <>
          Source: Jutsu&rsquo;s default SOC 2 audit timelines (nine phases for Type 2, eight for Type 1), read in its code
          on December 6, 2026. These are planning defaults: the window commonly runs three to twelve months, and your
          auditor agrees the real one with you.
        </>
      }
      table={{
        columns: ["Report", "Get ready", "Observation window", "Audit and report", "Total"],
        rows: plans.map((plan) => [
          plan.label,
          days(plan.values.ready),
          plan.values.observe ? days(plan.values.observe) : "none",
          days(plan.values.audit),
          days(plan.values.ready + plan.values.observe + plan.values.audit),
        ]),
      }}
    >
      <StackedBarChart
        parts={parts}
        rows={plans}
        max={READY + OBSERVE + AUDIT}
        format={days}
        labelWidth="11rem"
        labelRoom="5rem"
      />
    </ChartFigure>
  );
}
