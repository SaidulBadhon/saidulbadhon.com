// Charts for content/blogs/the-github-alert-i-needed-was-a-file-name.mdx.
// Every number is from a source named under its chart, read on November 29, 2026.
import BarChart from "@/components/charts/bar-chart";
import ChartFigure from "@/components/charts/chart-figure";
import StatTiles from "@/components/charts/stat-tiles";
import type { Series } from "@/components/charts/utils";

export function AtAGlance() {
  return (
    <StatTiles
      title="Leaked secrets on GitHub, in four numbers"
      tiles={[
        {
          label: "New secrets in public commits, 2025",
          value: "28.65M",
          detail: "Up 34% in a year (GitGuardian)",
          trend: "caution",
        },
        {
          label: "Valid in 2022, still valid in 2026",
          value: "64%",
          detail: "GitGuardian retested them in January 2026",
          trend: "caution",
        },
        {
          label: "Median time to fix a leaked GitHub secret",
          value: "94 days",
          detail: "Verizon 2025 Data Breach Investigations Report",
          trend: "caution",
        },
        {
          label: "Secret scanning on private repos",
          value: "$19",
          detail: "Per active committer a month, GitHub Secret Protection",
          trend: "flat",
        },
      ]}
      footer={
        <>
          Sources: GitGuardian&rsquo;s State of Secrets Sprawl 2026, the Verizon 2025 DBIR (via GitGuardian&rsquo;s
          summary) and github.com/security/plans, read on November 29, 2026.
        </>
      }
    />
  );
}

const madePublic: Series = { key: "public", label: "Private repos made public", color: "var(--viz-caution)" };
const workflow: Series = { key: "workflow", label: "Repos with a malicious workflow pushed", color: "var(--viz-money)" };
const created: Series = { key: "created", label: "Repos created to dump stolen secrets", color: "var(--viz-context)" };

const attacks = [
  {
    attack: "Nx \"s1ngularity\", Aug 2025",
    series: "public",
    repos: 6_700,
    label: "6,700+",
    signal: "repository renamed and publicized",
    source: "Wiz, September 3, 2025",
  },
  {
    attack: "GhostAction, Sep 2025",
    series: "workflow",
    repos: 817,
    label: "817",
    signal: "push adding .github/workflows/github_actions_security.yml",
    source: "GitGuardian, September 2025",
  },
  {
    attack: "Shai-Hulud 2.0, Nov 2025",
    series: "created",
    repos: 25_000,
    label: "25,000+",
    signal: "repository created",
    source: "Wiz, November 2025",
  },
];

export function AttackReposChart() {
  const series = [madePublic, workflow, created];
  return (
    <ChartFigure
      title="Three attacks, tens of thousands of repository events"
      description="Repositories each attack touched, by what happened to them. Each change is an ordinary GitHub event that a webhook or a GitHub App receives as it happens."
      legend={{ series, mark: "bar" }}
      source={
        <>
          Sources: Wiz (&ldquo;s1ngularity&rsquo;s aftermath&rdquo; and its Shai-Hulud 2.0 post) and GitGuardian (the
          GhostAction write-up), read on November 29, 2026. The counts are the researchers&rsquo; own lower bounds.
        </>
      }
      table={{
        columns: ["Attack", "Repositories", "What happened", "Webhook signal", "Source"],
        rows: attacks.map((row) => [
          row.attack,
          row.label,
          series.find((s) => s.key === row.series)?.label ?? "",
          row.signal,
          row.source,
        ]),
      }}
    >
      <BarChart
        series={series}
        max={25_000}
        format={(value) => value.toLocaleString("en-US")}
        labelWidth="13rem"
        labelRoom="6rem"
        groups={attacks.map((row) => ({
          label: row.attack,
          bars: [
            {
              series: row.series,
              value: row.repos,
              label: row.label,
              tip: { title: row.attack, rows: [{ value: row.label, label: row.signal }] },
            },
          ],
        }))}
      />
    </ChartFigure>
  );
}
