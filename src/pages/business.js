import Layout from "../components/Layout";
import { KpiGrid, DataTable, PageHeader, PeriodTabs } from "../components/UI";
import { LineChart, COLORS } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Business() {
  const d = mockData.business;
  return (
    <Layout title="业务影响">
      <PageHeader title="业务影响" subtitle="任务完成率 · 人工接管率 · ROI · 事故追踪"><PeriodTabs /></PageHeader>
      <KpiGrid kpis={d.kpis} cols={6} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>任务完成率趋势</span>
            <span className="badge green">↑2.1% 环比</span>
          </div>
          <LineChart labels={d.completionTrend.labels} data={d.completionTrend.data} color={COLORS.green} height={120} showAxis />
        </div>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>人工接管率趋势</span>
            <span className="badge green">↓1.3% 环比 (最诚实的信号)</span>
          </div>
          <LineChart labels={d.overrideTrend.labels} data={d.overrideTrend.data} color={COLORS.amber} height={120} showAxis />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>ROI (按功能)</span>
          <DataTable
            columns={[
              { key: "feature", label: "功能" },
              { key: "cost", label: "成本" },
              { key: "value", label: "价值" },
              { key: "roi", label: "ROI", render: (v) => <span className="badge green">{v}</span> },
            ]}
            rows={d.roiByFeature}
          />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>事故追踪</span>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "date", label: "日期" },
              { key: "type", label: "类型" },
              { key: "severity", label: "级别", render: (v) => <span className={`badge ${v === "P1" ? "red" : "amber"}`}>{v}</span> },
              { key: "mttd", label: "MTTD" },
              { key: "mttr", label: "MTTR" },
              { key: "status", label: "状态", render: () => <span className="badge green">已解决</span> },
            ]}
            rows={d.incidents}
          />
        </div>
      </div>
    </Layout>
  );
}
