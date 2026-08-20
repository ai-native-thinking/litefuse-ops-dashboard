import Layout from "../components/Layout";
import { KpiGrid, DataTable, PageHeader, PeriodTabs } from "../components/UI";
import { LineChart, BarChart, COLORS } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Cost() {
  const d = mockData.cost;
  const budgetPct = Math.round(d.budget.used / d.budget.total * 100);
  return (
    <Layout title="成本效率">
      <PageHeader title="成本效率" subtitle="单任务成本 · 预算消耗 · Token-价值比 · 成本优化建议"><PeriodTabs /></PageHeader>
      <KpiGrid kpis={d.kpis} cols={6} />

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginTop: 16 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Cost 趋势 (30天)</span>
            <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>基线 ¥2,800/天 · 预算线 ¥1,613/天</span>
          </div>
          <LineChart labels={d.costTrend.labels} data={d.costTrend.data} color={COLORS.red} height={120} showAxis />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 12 }}>预算消耗</span>
          <div style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>{budgetPct}%</div>
          <div style={{ height: 8, background: "var(--bg-tertiary)", borderRadius: 4, marginBottom: 8 }}>
            <div style={{ width: `${budgetPct}%`, height: "100%", background: budgetPct > 80 ? COLORS.red : COLORS.blue, borderRadius: 4 }} />
          </div>
          <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
            已用 ¥{d.budget.used.toLocaleString()} / ¥{d.budget.total.toLocaleString()}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 4 }}>
            预计月底 ¥{d.budget.projected.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>单任务成本 (按功能分组)</span>
        <DataTable
          columns={[
            { key: "feature", label: "功能" },
            { key: "costPerTask", label: "单任务成本" },
            { key: "tasks", label: "任务数" },
            { key: "totalCost", label: "总 Cost" },
          ]}
          rows={d.costPerTask}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>成本排行</span>
          <DataTable
            columns={[
              { key: "entity", label: "实体" },
              { key: "type", label: "类型", render: (v) => <span className="badge blue">{v}</span> },
              { key: "cost", label: "Cost" },
              { key: "share", label: "占比" },
            ]}
            rows={d.costRanking}
          />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>成本优化建议</span>
          <DataTable
            columns={[
              { key: "issue", label: "问题" },
              { key: "suggestion", label: "建议" },
              { key: "saving", label: "预计节省", render: (v) => <span className="badge green">{v}</span> },
            ]}
            rows={d.optimization}
          />
        </div>
      </div>
    </Layout>
  );
}
