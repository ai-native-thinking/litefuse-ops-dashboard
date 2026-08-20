import Layout from "../components/Layout";
import { KpiGrid, DataTable, HealthTable, TrendIcon, PageHeader, PeriodTabs } from "../components/UI";
import { BarChart, LineChart, COLORS } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Overview() {
  const d = mockData.overview;
  return (
    <Layout title="运营总览">
      <PageHeader title="运营总览" subtitle="平台全局指标 · 跨组织/项目汇总">
        <select style={{ fontSize: 13, padding: "4px 12px", borderRadius: 6, border: "1px solid var(--border)" }}>
          <option>全部组织</option><option>组织A</option><option>组织B</option>
        </select>
        <PeriodTabs />
      </PageHeader>

      <KpiGrid kpis={d.kpis} cols={4} />

      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 12, marginTop: 16 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Trace 摄取趋势</span>
            <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>近 14 天</span>
          </div>
          <BarChart labels={d.traceTrend.labels} data={d.traceTrend.data} color={COLORS.blue} height={100} />
        </div>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Cost 趋势</span>
            <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>近 14 天</span>
          </div>
          <LineChart labels={d.costTrend.labels} data={d.costTrend.data} color={COLORS.red} height={100} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 12, marginTop: 12 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>质量评分趋势</span>
            <span className="badge red">4.2 → 3.8 漂移告警</span>
          </div>
          <LineChart labels={d.qualityTrend.labels} data={d.qualityTrend.data} color={COLORS.amber} height={80} />
        </div>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>P95 延迟趋势</span>
            <span className="badge green">目标 &lt;800ms</span>
          </div>
          <LineChart labels={d.latencyTrend.labels} data={d.latencyTrend.data} color={COLORS.purple} height={80} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 12, marginTop: 12 }}>
        <div className="card">
          <p style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>项目排行 (按 Trace 量)</p>
          <DataTable
            columns={[
              { key: "rank", label: "排名" },
              { key: "project", label: "项目" },
              { key: "org", label: "组织" },
              { key: "traces", label: "Trace (今日)" },
              { key: "cost", label: "Cost (今日)" },
              { key: "trend", label: "趋势", render: (_, row) => <TrendIcon trend={row.trend} /> },
            ]}
            rows={d.projectRanking}
          />
        </div>
        <div className="card">
          <p style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>系统健康 + 平台运营</p>
          <HealthTable rows={d.systemHealth} />
        </div>
      </div>
    </Layout>
  );
}
