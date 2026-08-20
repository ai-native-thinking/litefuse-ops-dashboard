export function genDates(n) {
  const days = [];
  const today = new Date("2026-08-20");
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    days.push(`${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`);
  }
  return days;
}

export function genTrend(n, base, variance, trend = 0) {
  return Array.from({ length: n }, (_, i) => {
    return Math.round(base + trend * i + (Math.random() - 0.5) * variance);
  });
}

export function fmtNum(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
  return n.toLocaleString();
}

export function fmtCNY(n) {
  if (n >= 1e4) return "¥" + (n / 1e4).toFixed(1) + "W";
  return "¥" + n.toLocaleString();
}

export const mockData = {
  overview: {
    kpis: [
      { label: "总用户数", value: "1,247", delta: "+38 今日", trend: "up" },
      { label: "活跃用户 (7d)", value: "583", delta: "周活率 46.8%", trend: "neutral" },
      { label: "总项目数", value: "86", delta: "+3 本周", trend: "up" },
      { label: "总 Trace 数", value: "2.4M", delta: "+128K 今日", trend: "up" },
      { label: "单任务成本", value: "¥0.032", delta: "↓12% 环比", trend: "down" },
      { label: "质量评分", value: "4.1/5", delta: "↓0.3 较上周", trend: "down" },
      { label: "P95 延迟", value: "683ms", delta: "目标 <800ms", trend: "neutral" },
      { label: "月预算消耗", value: "67%", delta: "¥34K / ¥50K", trend: "neutral" },
    ],
    traceTrend: { labels: genDates(14), data: [820,910,750,1200,1100,980,1350,1180,920,1400,1320,1050,1480,1283] },
    costTrend: { labels: genDates(14), data: [2100,2280,1950,2800,2650,2400,3100,2900,2500,3200,3050,2700,3400,3100] },
    qualityTrend: { labels: genDates(14), data: [4.3,4.2,4.4,4.1,4.0,4.2,4.3,4.1,3.9,4.0,3.8,4.1,3.9,3.8] },
    latencyTrend: { labels: genDates(14), data: [520,580,610,550,600,640,590,680,720,650,700,680,660,683] },
    projectRanking: [
      { rank: 1, project: "智能客服", org: "组织A", traces: "486K", cost: "¥12,830", trend: "up" },
      { rank: 2, project: "代码助手", org: "组织A", traces: "312K", cost: "¥8,920", trend: "up" },
      { rank: 3, project: "文档问答", org: "组织B", traces: "198K", cost: "¥5,210", trend: "flat" },
      { rank: 4, project: "数据分析师", org: "组织B", traces: "95K", cost: "¥3,400", trend: "down" },
      { rank: 5, project: "翻译引擎", org: "组织C", traces: "67K", cost: "¥1,560", trend: "up" },
    ],
    systemHealth: [
      { metric: "摄取吞吐", value: "1,283/s", status: "green" },
      { metric: "队列积压", value: "0", status: "green" },
      { metric: "Doris 延迟 P99", value: "42ms", status: "green" },
      { metric: "写入错误率", value: "0.02%", status: "green" },
      { metric: "PG 连接", value: "12/50", status: "green" },
      { metric: "遥测覆盖率", value: "87%", status: "amber" },
      { metric: "摄取延迟", value: "2.3s", status: "green" },
      { metric: "MTTD", value: "4min", status: "green" },
      { metric: "MTTR", value: "12min", status: "green" },
    ],
  },

  quality: {
    kpis: [
      { label: "日均质量分", value: "4.1/5", delta: "↓0.3 较上周", trend: "down" },
      { label: "评估通过率", value: "78.3%", delta: "↓5.2% 环比", trend: "down" },
      { label: "幻觉率", value: "3.2%", delta: "↑0.8% 环比", trend: "down" },
      { label: "用户反馈率", value: "12.6%", delta: "thumbs 82%", trend: "up" },
      { label: "拒绝率", value: "1.8%", delta: "+0.3% 环比", trend: "down" },
      { label: "质量回归告警", value: "3", delta: "需关注", trend: "down" },
    ],
    scoreTrend: { labels: genDates(30), data: genTrend(30, 4.0, 0.6, -0.01) },
    passRateTrend: { labels: genDates(14), data: [85,83,82,86,84,81,79,80,78,76,79,77,79,78] },
    byFeature: [
      { feature: "智能客服", score: "4.3", passRate: "82%", hallucination: "2.1%" },
      { feature: "代码助手", score: "3.9", passRate: "74%", hallucination: "4.5%" },
      { feature: "文档问答", score: "4.5", passRate: "88%", hallucination: "1.8%" },
      { feature: "数据分析师", score: "3.7", passRate: "71%", hallucination: "5.2%" },
      { feature: "翻译引擎", score: "4.2", passRate: "80%", hallucination: "2.8%" },
    ],
    feedbackTrend: { labels: genDates(14), data: [120,135,98,140,155,130,145,160,125,150,148,132,160,155] },
    refusalTrend: { labels: genDates(14), data: [1.2,1.3,1.1,1.5,1.4,1.6,1.7,1.5,1.8,1.9,1.6,1.8,1.7,1.8] },
    regressions: [
      { feature: "代码助手", drop: "-12%", from: "4.4 → 3.9", date: "08/18", severity: "high" },
      { feature: "数据分析师", drop: "-8%", from: "4.0 → 3.7", date: "08/17", severity: "medium" },
      { feature: "智能客服", drop: "-5%", from: "4.5 → 4.3", date: "08/15", severity: "low" },
    ],
  },

  cost: {
    kpis: [
      { label: "今日 Cost", value: "¥3,100", delta: "+8% 环比", trend: "down" },
      { label: "本周 Cost", value: "¥18,200", delta: "+12% 环比", trend: "down" },
      { label: "本月 Cost", value: "¥34,000", delta: "67% 月预算", trend: "neutral" },
      { label: "单任务成本", value: "¥0.032", delta: "↓12% 环比", trend: "up" },
      { label: "预算消耗", value: "67%", delta: "预计月底 ¥51K", trend: "neutral" },
      { label: "Token-价值比", value: "0.71", delta: "↑5% 效率提升", trend: "up" },
    ],
    costTrend: { labels: genDates(30), data: genTrend(30, 2800, 800, 20) },
    costPerTask: [
      { feature: "数据分析师", costPerTask: "¥0.089", tasks: "38K", totalCost: "¥3,380" },
      { feature: "代码助手", costPerTask: "¥0.045", tasks: "78K", totalCost: "¥3,510" },
      { feature: "智能客服", costPerTask: "¥0.028", tasks: "186K", totalCost: "¥5,210" },
      { feature: "文档问答", costPerTask: "¥0.019", tasks: "102K", totalCost: "¥1,940" },
      { feature: "翻译引擎", costPerTask: "¥0.012", tasks: "55K", totalCost: "¥660" },
    ],
    budget: { used: 34000, total: 50000, projected: 51000 },
    costRanking: [
      { entity: "智能客服", type: "项目", cost: "¥5,210", share: "27%" },
      { entity: "代码助手", type: "项目", cost: "¥3,510", share: "18%" },
      { entity: "GPT-4o", type: "模型", cost: "¥8,920", share: "46%" },
      { entity: "Claude 3.5", type: "模型", cost: "¥4,280", share: "22%" },
      { entity: "user_0832", type: "用户", cost: "¥1,830", share: "10%" },
    ],
    optimization: [
      { issue: "GPT-4o 用于简单分类任务", suggestion: "降级为 GPT-4o-mini", saving: "¥1,200/月" },
      { issue: "代码助手平均 context 8.2K tokens", suggestion: "压缩 context 到 4K", saving: "¥680/月" },
      { issue: "翻译引擎重试率 12%", suggestion: "排查 provider 限频", saving: "¥320/月" },
    ],
  },

  reliability: {
    kpis: [
      { label: "成功率", value: "99.2%", delta: "↓0.3% 环比", trend: "down" },
      { label: "P50 延迟", value: "320ms", delta: "达标", trend: "neutral" },
      { label: "P95 延迟", value: "683ms", delta: "目标 <800ms", trend: "neutral" },
      { label: "P99 延迟", value: "1.2s", delta: "↑15% 环比", trend: "down" },
      { label: "错误率", value: "0.8%", delta: "↓0.2% 环比", trend: "up" },
      { label: "SLO 预算剩余", value: "43%", delta: "预计 12 天耗尽", trend: "down" },
    ],
    latencyByFeature: [
      { feature: "智能客服", p50: "280ms", p95: "620ms", p99: "980ms" },
      { feature: "代码助手", p50: "450ms", p95: "890ms", p99: "1.6s" },
      { feature: "文档问答", p50: "200ms", p95: "510ms", p99: "820ms" },
      { feature: "数据分析师", p50: "520ms", p95: "1.1s", p99: "2.3s" },
      { feature: "翻译引擎", p50: "180ms", p95: "420ms", p99: "680ms" },
    ],
    latencyTrend: { labels: genDates(14), data: [520,580,610,550,600,640,590,680,720,650,700,680,660,683] },
    errors: [
      { type: "429 Rate Limit", count: 142, share: "38%", trend: "up" },
      { type: "Timeout", count: 89, share: "24%", trend: "flat" },
      { type: "Context Overflow", count: 67, share: "18%", trend: "down" },
      { type: "Provider Error", count: 45, share: "12%", trend: "down" },
      { type: "Malformed Tool Call", count: 28, share: "8%", trend: "up" },
    ],
    retryTrend: { labels: genDates(14), data: [0.8,0.9,1.1,0.7,0.9,1.2,1.0,1.3,1.1,0.8,1.0,1.2,1.1,1.0] },
    cacheHit: { labels: genDates(14), data: [62,64,61,65,63,66,68,65,67,69,66,68,70,67] },
    sloBurn: { labels: genDates(14), data: [100,95,90,88,82,78,72,68,62,58,55,50,47,43] },
  },

  business: {
    kpis: [
      { label: "任务完成率", value: "87.3%", delta: "↑2.1% 环比", trend: "up" },
      { label: "人工接管率", value: "8.2%", delta: "↓1.3% 环比", trend: "up" },
      { label: "Token-价值比", value: "0.71", delta: "↑5% 效率提升", trend: "up" },
      { label: "ROI", value: "3.2x", delta: "成本¥34K vs 价值¥109K", trend: "up" },
      { label: "事故数 (QoQ)", value: "12", delta: "↓40% QoQ", trend: "up" },
      { label: "MTTD/MTTR", value: "4m/12m", delta: "↓MTTR 30%", trend: "up" },
    ],
    completionTrend: { labels: genDates(14), data: [82,83,81,85,84,86,83,85,87,86,88,86,87,87] },
    overrideTrend: { labels: genDates(14), data: [11.2,10.8,11.5,10.2,9.8,10.5,9.2,9.5,8.8,9.0,8.5,8.8,8.3,8.2] },
    roiByFeature: [
      { feature: "智能客服", cost: "¥5,210", value: "¥21K", roi: "4.0x" },
      { feature: "代码助手", cost: "¥3,510", value: "¥15K", roi: "4.3x" },
      { feature: "文档问答", cost: "¥1,940", value: "¥8.2K", roi: "4.2x" },
      { feature: "数据分析师", cost: "¥3,380", value: "¥9.1K", roi: "2.7x" },
      { feature: "翻译引擎", cost: "¥660", value: "¥3.5K", roi: "5.3x" },
    ],
    incidents: [
      { id: "INC-082", date: "08/19", type: "质量回归", severity: "P1", mttd: "3min", mttr: "8min", status: "resolved" },
      { id: "INC-079", date: "08/15", type: "延迟超标", severity: "P2", mttd: "6min", mttr: "15min", status: "resolved" },
      { id: "INC-075", date: "08/12", type: "成本异常", severity: "P2", mttd: "2min", mttr: "5min", status: "resolved" },
      { id: "INC-070", date: "08/08", type: "错误率飙升", severity: "P1", mttd: "1min", mttr: "22min", status: "resolved" },
    ],
  },

  users: {
    list: [
      { name: "张伟", email: "zhangw@lab.cn", org: "组织A", role: "Owner", lastActive: "2h前", traces: "48K", cost: "¥2,100" },
      { name: "李娜", email: "lin@lab.cn", org: "组织A", role: "Admin", lastActive: "5h前", traces: "32K", cost: "¥1,480" },
      { name: "王强", email: "wangq@lab.cn", org: "组织B", role: "Member", lastActive: "1d前", traces: "18K", cost: "¥820" },
      { name: "赵敏", email: "zhaom@lab.cn", org: "组织B", role: "Admin", lastActive: "3h前", traces: "25K", cost: "¥1,120" },
      { name: "刘洋", email: "liuy@lab.cn", org: "组织C", role: "Member", lastActive: "2d前", traces: "9K", cost: "¥380" },
    ],
    growthTrend: { labels: genDates(14), data: [12,8,15,20,18,25,22,30,28,35,32,40,36,38] },
    ranking: [
      { user: "张伟", traces: "48K", cost: "¥2,100" },
      { user: "李娜", traces: "32K", cost: "¥1,480" },
      { user: "赵敏", traces: "25K", cost: "¥1,120" },
      { user: "王强", traces: "18K", cost: "¥820" },
      { user: "刘洋", traces: "9K", cost: "¥380" },
    ],
  },

  projects: {
    list: [
      { name: "智能客服", org: "组织A", created: "06/12", members: 8, traces: "486K", cost: "¥12,830", status: "active" },
      { name: "代码助手", org: "组织A", created: "06/20", members: 5, traces: "312K", cost: "¥8,920", status: "active" },
      { name: "文档问答", org: "组织B", created: "07/01", members: 12, traces: "198K", cost: "¥5,210", status: "active" },
      { name: "数据分析师", org: "组织B", created: "07/15", members: 3, traces: "95K", cost: "¥3,400", status: "active" },
      { name: "翻译引擎", org: "组织C", created: "08/01", members: 4, traces: "67K", cost: "¥1,560", status: "active" },
    ],
    growthTrend: { labels: genDates(14), data: [0,0,1,0,0,1,0,0,1,0,0,1,0,0] },
    ranking: [
      { project: "智能客服", traces: "486K", cost: "¥12,830", members: 8 },
      { project: "代码助手", traces: "312K", cost: "¥8,920", members: 5 },
      { project: "文档问答", traces: "198K", cost: "¥5,210", members: 12 },
      { project: "数据分析师", traces: "95K", cost: "¥3,400", members: 3 },
      { project: "翻译引擎", traces: "67K", cost: "¥1,560", members: 4 },
    ],
  },

  models: {
    distribution: [
      { model: "GPT-4o", calls: "186K", cost: "¥8,920", share: "52%", qualityScore: "4.2" },
      { model: "Claude 3.5 Sonnet", calls: "89K", cost: "¥4,280", share: "25%", qualityScore: "4.5" },
      { model: "Qwen2.5-72B", calls: "43K", cost: "¥2,100", share: "12%", qualityScore: "3.8" },
      { model: "DeepSeek V3", calls: "28K", cost: "¥1,680", share: "8%", qualityScore: "4.0" },
      { model: "其他", calls: "12K", cost: "¥1,040", share: "3%", qualityScore: "—" },
    ],
    callTrend: { labels: genDates(14), data: [280,310,265,380,350,320,410,390,330,420,400,360,440,420] },
    costTrend: { labels: genDates(14), data: [2100,2280,1950,2800,2650,2400,3100,2900,2500,3200,3050,2700,3400,3100] },
    qualityCompare: [
      { model: "Claude 3.5", score: 4.5, cost: "¥0.048/call" },
      { model: "GPT-4o", score: 4.2, cost: "¥0.048/call" },
      { model: "DeepSeek V3", score: 4.0, cost: "¥0.060/call" },
      { model: "Qwen2.5-72B", score: 3.8, cost: "¥0.049/call" },
    ],
  },

  orgs: {
    list: [
      { name: "组织A (AI平台部)", members: 23, projects: 3, traces: "798K", cost: "¥21,750", plan: "Enterprise", created: "06/10" },
      { name: "组织B (研发部)", members: 18, projects: 2, traces: "293K", cost: "¥8,610", plan: "Pro", created: "07/01" },
      { name: "组织C (国际部)", members: 8, projects: 1, traces: "67K", cost: "¥1,560", plan: "Core", created: "08/01" },
      { name: "组织D (数据部)", members: 5, projects: 1, traces: "12K", cost: "¥280", plan: "Core", created: "08/15" },
    ],
    growthTrend: { labels: genDates(14), data: [0,0,0,0,0,0,1,0,0,0,1,0,0,1] },
    ranking: [
      { org: "组织A", traces: "798K", cost: "¥21,750", projects: 3 },
      { org: "组织B", traces: "293K", cost: "¥8,610", projects: 2 },
      { org: "组织C", traces: "67K", cost: "¥1,560", projects: 1 },
      { org: "组织D", traces: "12K", cost: "¥280", projects: 1 },
    ],
  },
};
