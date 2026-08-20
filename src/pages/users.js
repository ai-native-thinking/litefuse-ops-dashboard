import Layout from "../components/Layout";
import { DataTable, PageHeader, PeriodTabs } from "../components/UI";
import { BarChart, COLORS } from "../components/Charts";
import { LineChart } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Users() {
  const d = mockData.users;
  return (
    <Layout title="用户运营">
      <PageHeader title="用户运营" subtitle="用户列表 · 增长趋势 · 用户排行"><PeriodTabs /></PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>用户增长趋势</span>
          <BarChart labels={d.growthTrend.labels} data={d.growthTrend.data} color={COLORS.green} height={100} />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>用户排行 (按 Trace 量)</span>
          <DataTable
            columns={[
              { key: "user", label: "用户" },
              { key: "traces", label: "Trace 数" },
              { key: "cost", label: "Cost" },
            ]}
            rows={d.ranking}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>用户列表</span>
        <DataTable
          columns={[
            { key: "name", label: "姓名" },
            { key: "email", label: "邮箱" },
            { key: "org", label: "组织" },
            { key: "role", label: "角色", render: (v) => <span className="badge blue">{v}</span> },
            { key: "lastActive", label: "最近活跃" },
            { key: "traces", label: "Trace 数" },
            { key: "cost", label: "Cost" },
          ]}
          rows={d.list}
        />
      </div>
    </Layout>
  );
}
