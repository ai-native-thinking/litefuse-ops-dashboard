import Layout from "../components/Layout";
import { DataTable, PageHeader, PeriodTabs } from "../components/UI";
import { BarChart, COLORS } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Projects() {
  const d = mockData.projects;
  return (
    <Layout title="项目运营">
      <PageHeader title="项目运营" subtitle="项目列表 · 增长趋势 · 项目排行"><PeriodTabs /></PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>项目增长趋势</span>
          <BarChart labels={d.growthTrend.labels} data={d.growthTrend.data} color={COLORS.blue} height={100} />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>项目排行 (按 Trace 量)</span>
          <DataTable
            columns={[
              { key: "project", label: "项目" },
              { key: "traces", label: "Trace 数" },
              { key: "cost", label: "Cost" },
              { key: "members", label: "成员数" },
            ]}
            rows={d.ranking}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>项目列表</span>
        <DataTable
          columns={[
            { key: "name", label: "项目名" },
            { key: "org", label: "组织" },
            { key: "created", label: "创建时间" },
            { key: "members", label: "成员数" },
            { key: "traces", label: "Trace 总数" },
            { key: "cost", label: "Cost" },
            { key: "status", label: "状态", render: (v) => <span className="badge green">{v}</span> },
          ]}
          rows={d.list}
        />
      </div>
    </Layout>
  );
}
