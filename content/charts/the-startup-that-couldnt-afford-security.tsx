// Charts for content/blogs/the-startup-that-couldnt-afford-security.mdx.
// Every number is from a source named under its chart, as of December 4, 2026.
// The 4.2 analysts and the $542,556 are my arithmetic, shown in the chart's table.
import BarChart from "@/components/charts/bar-chart";
import ChartFigure from "@/components/charts/chart-figure";
import StatTiles from "@/components/charts/stat-tiles";
import type { Series } from "@/components/charts/utils";

const HOURS_IN_A_WEEK = 168;
const FULL_TIME_WEEK = 40;
const MEDIAN_WAGE = 129_180; // BLS, information security analysts, May 2025
const ANALYSTS = HOURS_IN_A_WEEK / FULL_TIME_WEEK; // 4.2
const SEAT_WAGES = ANALYSTS * MEDIAN_WAGE; // 542,556
const SMB_MEDIAN_LOSS = 38_000; // Verizon 2026 Breach Impact Study: "approximates a modest $38,000"
const JUTSU_STARTUP_YEAR = 299 * 12; // $299 a month, billed yearly

const usd = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;

export function AtAGlance() {
  return (
    <StatTiles
      title="The arithmetic behind the story"
      tiles={[
        {
          label: "Median small-business breach loss",
          value: "~$38k",
          detail: "Insured losses only, which Verizon calls a floor",
          trend: "caution",
        },
        {
          label: "Leaked AWS key to first use",
          value: "5 min",
          detail: "Unit 42 published working keys on GitHub to test it",
          trend: "caution",
        },
        {
          label: "People to fill one 24/7 seat",
          value: "4.2",
          detail: "168 hours a week, divided by a 40-hour job",
          trend: "flat",
        },
        {
          label: "Jutsu's free plan",
          value: "$0",
          detail: "5 monitored assets, no card",
          trend: "flat",
        },
      ]}
      footer={
        <>
          Sources: Verizon&rsquo;s 2026 Breach Impact Study (cyber-insurance claims, businesses under $25 million in
          revenue), Palo Alto Networks Unit 42, the US Bureau of Labor Statistics and jutsu.ai/pricing, read on December
          4, 2026. The 4.2 is arithmetic.
        </>
      }
    />
  );
}

const inHouse: Series = { key: "in-house", label: "4.2 analysts, wages only", color: "var(--viz-previous)" };
const loss: Series = { key: "loss", label: "Median small-business breach loss", color: "var(--viz-caution)" };
const jutsu: Series = { key: "jutsu", label: "Jutsu Startup plan", color: "var(--viz-jutsu)" };

const rows = [
  { what: "One analyst seat, 24/7", series: "in-house", value: SEAT_WAGES, how: "4.2 analysts x $129,180, one year" },
  {
    what: "Median breach, small business",
    series: "loss",
    value: SMB_MEDIAN_LOSS,
    how: "Verizon 2026 Breach Impact Study, insured losses",
  },
  { what: "Jutsu Startup", series: "jutsu", value: JUTSU_STARTUP_YEAR, how: "$299 a month, billed yearly" },
];

export function SeatCostChart() {
  const series = [inHouse, loss, jutsu];
  return (
    <ChartFigure
      title="The team a startup can't hire, the bill it can still get"
      description="In US dollars. The first bar is one year of wages for a single seat watched around the clock, with no benefits, tools or manager. The second is the median loss per cyber-insurance claim for businesses under $25 million in revenue. The third is a year of Jutsu's Startup plan."
      legend={{ series, mark: "bar" }}
      source={
        <>
          Sources: US Bureau of Labor Statistics (median wage, May 2025), Verizon&rsquo;s 2026 Breach Impact Study and
          Jutsu&rsquo;s pricing page, read on December 4, 2026. The 4.2 analysts is 168 hours divided by a 40-hour week.
        </>
      }
      table={{
        columns: ["What", "Amount", "Where it's from"],
        rows: rows.map((row) => [row.what, usd(row.value), row.how]),
      }}
    >
      <BarChart
        series={series}
        max={SEAT_WAGES}
        format={usd}
        labelWidth="11rem"
        labelRoom="7rem"
        groups={rows.map((row) => ({
          label: row.what,
          bars: [
            {
              series: row.series,
              value: row.value,
              tip: { title: row.what, rows: [{ value: usd(row.value), label: row.how }] },
            },
          ],
        }))}
      />
    </ChartFigure>
  );
}
