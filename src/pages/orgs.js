import Layout from "../components/Layout";
import { DataTable, PageHeader, PeriodTabs } from "../components/UI";
import { BarChart, COLORS } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Orgs() {
  const d = mockData.orgs;
  return (
    <Layout title="组织概览">
      <PageHeader title="组织概览" subtitle="组织列表 · 增长趋势 · 组织排行"><PeriodTabs /></PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>组织增长趋势</span>
          <BarChart labels={d.growthTrend.labels} data={d.growthTrend.data} color={COLORS.purple} height={100} />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>组织排行 (按 Trace 量)</span>
          <DataTable
            columns={[
              { key: "org", label: "组织" },
              { key: "traces", label: "Trace 数" },
              { key: "cost", label: "Cost" },
              { key: "projects", label: "项目数" },
            ]}
            rows={d.ranking}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>组织列表</span>
        <DataTable
          columns={[
            { key: "name", label: "组织" },
            { key: "members", label: "成员数" },
            { key: "projects", label: "项目数" },
            { key: "traces", label: "Trace 总数" },
            { key: "cost", label: "Cost" },
            { key: "plan", label: "套餐", render: (v) => <span className="badge blue">{v}</span> },
            { key: "created", label: "创建时间" },
          ]}
          rows={d.list}
        />
      </div>
    </Layout>
  );
}
