import Layout from "../components/Layout";
import { KpiGrid, DataTable, PageHeader, PeriodTabs } from "../components/UI";
import { LineChart, COLORS } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Quality() {
  const d = mockData.quality;
  return (
    <Layout title="质量监控">
      <PageHeader title="质量监控" subtitle="LLM-as-judge 采样评估 · 幻觉率 · 回归检测"><PeriodTabs /></PageHeader>
      <KpiGrid kpis={d.kpis} cols={6} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>质量评分趋势 (30天)</span>
            <span className="badge red">漂移告警</span>
          </div>
          <LineChart labels={d.scoreTrend.labels} data={d.scoreTrend.data} color={COLORS.amber} height={120} showAxis />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>评估通过率趋势</span>
          <LineChart labels={d.passRateTrend.labels} data={d.passRateTrend.data} color={COLORS.green} height={120} showAxis />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>用户反馈</span>
          <LineChart labels={d.feedbackTrend.labels} data={d.feedbackTrend.data} color={COLORS.blue} height={80} />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>拒绝率趋势</span>
          <LineChart labels={d.refusalTrend.labels} data={d.refusalTrend.data} color={COLORS.red} height={80} />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>质量回归看板</span>
          <DataTable
            columns={[
              { key: "feature", label: "功能" },
              { key: "drop", label: "下降" },
              { key: "from", label: "变化" },
              { key: "date", label: "日期" },
              { key: "severity", label: "级别", render: (v) => <span className={`badge ${v === "high" ? "red" : v === "medium" ? "amber" : "green"}`}>{v}</span> },
            ]}
            rows={d.regressions}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>按功能质量对比</span>
        <DataTable
          columns={[
            { key: "feature", label: "功能" },
            { key: "score", label: "质量分" },
            { key: "passRate", label: "通过率" },
            { key: "hallucination", label: "幻觉率" },
          ]}
          rows={d.byFeature}
        />
      </div>
    </Layout>
  );
}
