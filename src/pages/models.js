import Layout from "../components/Layout";
import { DataTable, PageHeader, PeriodTabs } from "../components/UI";
import { BarChart, LineChart, COLORS } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Models() {
  const d = mockData.models;
  return (
    <Layout title="模型用量">
      <PageHeader title="模型用量" subtitle="模型分布 · 调用趋势 · 成本趋势 · 质量/性价比对比"><PeriodTabs /></PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>模型调用次数趋势</span>
          <LineChart labels={d.callTrend.labels} data={d.callTrend.data} color={COLORS.blue} height={100} />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>模型 Cost 趋势</span>
          <LineChart labels={d.costTrend.labels} data={d.costTrend.data} color={COLORS.red} height={100} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginTop: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>模型用量分布</span>
          <DataTable
            columns={[
              { key: "model", label: "模型" },
              { key: "calls", label: "调用次数" },
              { key: "cost", label: "Cost" },
              { key: "share", label: "占比" },
              { key: "qualityScore", label: "质量分" },
            ]}
            rows={d.distribution}
          />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>质量/性价比对比</span>
          <DataTable
            columns={[
              { key: "model", label: "模型" },
              { key: "score", label: "质量分" },
              { key: "cost", label: "单次成本" },
            ]}
            rows={d.qualityCompare}
          />
        </div>
      </div>
    </Layout>
  );
}
