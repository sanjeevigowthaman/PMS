import { useEffect, useState }     from "react";
import MainLayout                   from "../../components/layout/MainLayout";
import Spinner                      from "../../components/ui/Spinner";
import Badge                        from "../../components/ui/Badge";
import { getDashboardAPI }          from "../../api/dashboardAPI";
import { Pie, Bar }                 from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, Title
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {

  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  useEffect(() => {
    getDashboardAPI()
      .then(res => setData(res.data))
      .catch(() => setError("Failed to load dashboard data."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <MainLayout><Spinner /></MainLayout>;
  if (error)   return <MainLayout><p style={{ color: "var(--accent-red)" }}>{error}</p></MainLayout>;

  const ov = data?.overview || {};

  const cards = [
    { label: "Total Projects",   value: ov.total_projects     || 0, color: "#4f8ef7", icon: "◈" },
    { label: "Active Projects",  value: ov.active_projects    || 0, color: "#22d3a5", icon: "▶" },
    { label: "Completed",        value: ov.completed_projects || 0, color: "#22d3a5", icon: "✓" },
    { label: "Pending Invoices", value: ov.pending_invoices   || 0, color: "#f59e3f", icon: "▤" },
    { label: "Revenue",          value: `₹${((ov.revenue  || 0) / 100000).toFixed(1)}L`, color: "#4f8ef7", icon: "↑" },
    { label: "Expenses",         value: `₹${((ov.expenses || 0) / 100000).toFixed(1)}L`, color: "#f2546a", icon: "↓" },
    { label: "Net Profit",       value: `₹${((ov.profit   || 0) / 100000).toFixed(1)}L`, color: "#22d3a5", icon: "◎" },
  ];

  const statusColor = {
    "In Progress": "blue",
    "Completed":   "green",
    "On Hold":     "orange",
    "Planning":    "purple",
    "Cancelled":   "red",
  };

  // Chart data
  const projectStatusChart = {
    labels: (data?.charts?.project_status || []).map(p => p.status),
    datasets: [{
      data:            (data?.charts?.project_status || []).map(p => p.count),
      backgroundColor: ["#4f8ef7", "#22d3a5", "#f59e3f", "#9b72f7", "#f2546a"],
      borderWidth:     0,
      hoverOffset:     6,
    }]
  };

  const taskBarChart = {
    labels: ["Due Today", "In Progress", "Overdue", "Completed"],
    datasets: [{
      label:           "Tasks",
      data: [
        data?.tasks?.due_today   || 0,
        data?.tasks?.in_progress || 0,
        data?.tasks?.overdue     || 0,
        data?.tasks?.completed   || 0,
      ],
      backgroundColor: ["#f59e3f50", "#4f8ef750", "#f2546a50", "#22d3a550"],
      borderColor:     ["#f59e3f",   "#4f8ef7",   "#f2546a",   "#22d3a5"  ],
      borderWidth:     2,
      borderRadius:    6,
    }]
  };

  const chartOptions = {
    responsive:          true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1a1d27",
        borderColor:     "#ffffff0f",
        borderWidth:     1,
        titleColor:      "#f0f2f8",
        bodyColor:       "#8b90a7",
        padding:         10,
        cornerRadius:    8,
      }
    },
    scales: {
      x: { grid: { color: "#ffffff05" }, ticks: { color: "#555b73", font: { size: 11 } } },
      y: { grid: { color: "#ffffff07" }, ticks: { color: "#555b73", stepSize: 1 } }
    }
  };

  const pieOptions = {
    responsive:          true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels:   { color: "#8b90a7", font: { size: 11 }, padding: 16, boxWidth: 12 }
      },
      tooltip: {
        backgroundColor: "#1a1d27",
        borderColor:     "#ffffff0f",
        borderWidth:     1,
        titleColor:      "#f0f2f8",
        bodyColor:       "#8b90a7",
        padding:         10,
        cornerRadius:    8,
      }
    }
  };

  return (
    <MainLayout>

      {/* Overview Cards */}
      <div style={s.cardGrid}>
        {cards.map((c, i) => (
          <div key={i} style={s.card}>
            <div style={{ ...s.cardIcon, background: c.color + "20", color: c.color }}>
              {c.icon}
            </div>
            <div style={s.cardValue}>{c.value}</div>
            <div style={s.cardLabel}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={s.chartsRow}>

        {/* Project Status Pie */}
        <div style={s.chartCard}>
          <h3 style={s.sectionTitle}>Project Status</h3>
          <div style={s.chartWrap}>
            {(data?.charts?.project_status || []).length === 0 ? (
              <div style={s.emptyChart}>No project data yet</div>
            ) : (
              <Pie data={projectStatusChart} options={pieOptions} />
            )}
          </div>
        </div>

        {/* Task Bar Chart */}
        <div style={s.chartCard}>
          <h3 style={s.sectionTitle}>Tasks Breakdown</h3>
          <div style={s.chartWrap}>
            <Bar data={taskBarChart} options={chartOptions} />
          </div>
        </div>

        {/* Invoice Summary */}
        <div style={s.chartCard}>
          <h3 style={s.sectionTitle}>Invoice Summary</h3>
          <div style={s.invoiceSummary}>
            {(data?.invoice_summary || []).length === 0 ? (
              <div style={s.emptyChart}>No invoices yet</div>
            ) : (data?.invoice_summary || []).map((inv, i) => (
              <div key={i} style={s.invoiceRow}>
                <div style={s.invoiceLeft}>
                  <div style={{
                    ...s.invoiceDot,
                    background: inv.status === "Paid"    ? "#22d3a5" :
                                 inv.status === "Unpaid"  ? "#f59e3f" : "#f2546a"
                  }} />
                  <span style={s.invoiceStatus}>{inv.status}</span>
                </div>
                <span style={s.invoiceCount}>{inv.count}</span>
                <span style={s.invoiceAmount}>
                  ₹{Number(inv.total_amount || 0).toLocaleString()}
                </span>
              </div>
            ))}

            {/* Team Performance */}
            {(data?.team_performance || []).length > 0 && (
              <div style={{ marginTop: 20 }}>
                <h4 style={{ ...s.sectionTitle, fontSize: 13, marginBottom: 12 }}>
                  Top Performers
                </h4>
                {(data?.team_performance || []).map((m, i) => (
                  <div key={i} style={s.teamRow}>
                    <div style={s.teamAvatar}>
                      {m.name?.slice(0, 2).toUpperCase()}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={s.teamName}>{m.name}</div>
                      <div style={s.teamBar}>
                        <div style={{
                          ...s.teamFill,
                          width: `${m.productivity || 0}%`
                        }} />
                      </div>
                    </div>
                    <div style={s.teamTasks}>{m.completed_tasks} tasks</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Project Progress + Tasks Overview */}
      <div style={s.row}>

        {/* Project Progress */}
        <div style={s.tableCard}>
          <h3 style={s.sectionTitle}>Project Progress</h3>
          <table style={s.table}>
            <thead>
              <tr>
                {["Project", "Client", "Status", "Progress", "Budget"].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(data?.project_progress || []).map(p => (
                <tr key={p.id} style={s.tr}>
                  <td style={{ ...s.td, color: "var(--text-primary)", fontWeight: 500 }}>
                    {p.project_name}
                  </td>
                  <td style={s.td}>{p.client_name || "—"}</td>
                  <td style={s.td}>
                    <Badge label={p.status} color={statusColor[p.status] || "muted"} />
                  </td>
                  <td style={s.td}>
                    <div style={s.progressWrap}>
                      <div style={s.progressBg}>
                        <div style={{
                          ...s.progressFill,
                          width: `${p.completion_percent || 0}%`,
                        }} />
                      </div>
                      <span style={s.progressLabel}>{p.completion_percent || 0}%</span>
                    </div>
                  </td>
                  <td style={s.td}>₹{Number(p.budget || 0).toLocaleString()}</td>
                </tr>
              ))}
              {(data?.project_progress || []).length === 0 && (
                <tr>
                  <td colSpan={5} style={{ ...s.td, textAlign: "center", padding: 32, color: "var(--text-muted)" }}>
                    No projects yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Tasks Overview */}
        <div style={s.sideCard}>
          <h3 style={s.sectionTitle}>Tasks Overview</h3>
          <div style={s.taskStatGrid}>
            {[
              { label: "Due Today",   value: data?.tasks?.due_today   || 0, color: "#f2546a" },
              { label: "Overdue",     value: data?.tasks?.overdue     || 0, color: "#f59e3f" },
              { label: "In Progress", value: data?.tasks?.in_progress || 0, color: "#4f8ef7" },
              { label: "Completed",   value: data?.tasks?.completed   || 0, color: "#22d3a5" },
            ].map((t, i) => (
              <div key={i} style={s.taskStat}>
                <div style={{ ...s.taskStatNum, color: t.color }}>{t.value}</div>
                <div style={s.taskStatLabel}>{t.label}</div>
              </div>
            ))}
          </div>

          <h4 style={{ ...s.sectionTitle, marginTop: 20, fontSize: 13 }}>Upcoming Tasks</h4>
          {(data?.tasks?.recent_tasks || []).map(t => (
            <div key={t.id} style={s.taskItem}>
              <div style={{
                ...s.taskDot,
                background: t.priority === "High"   ? "#f2546a" :
                             t.priority === "Medium" ? "#f59e3f" : "#22d3a5"
              }} />
              <div style={{ flex: 1 }}>
                <div style={s.taskName}>{t.task_name}</div>
                <div style={s.taskProject}>{t.project_name}</div>
              </div>
              <div style={s.taskDue}>{t.due_date?.slice(0, 10)}</div>
            </div>
          ))}
          {(data?.tasks?.recent_tasks || []).length === 0 && (
            <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 12 }}>
              No upcoming tasks
            </p>
          )}
        </div>

      </div>

      {/* Recent Activity */}
      <div style={s.tableCard}>
        <h3 style={s.sectionTitle}>Recent Activity</h3>
        {(data?.recent_activity || []).map(a => (
          <div key={a.id} style={s.activityItem}>
            <div style={s.activityAvatar}>
              {a.user_name?.slice(0, 2).toUpperCase() || "??"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={s.activityText}>
                <strong>{a.user_name}</strong> {a.description}
              </div>
              <div style={s.activityTime}>
                {new Date(a.created_at).toLocaleString()} ·{" "}
                <Badge label={a.module} color="blue" />
              </div>
            </div>
          </div>
        ))}
        {(data?.recent_activity || []).length === 0 && (
          <p style={{ color: "var(--text-muted)", fontSize: 13, padding: "16px 0" }}>
            No activity yet
          </p>
        )}
      </div>

    </MainLayout>
  );

};

const s = {
  cardGrid:      { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 14, marginBottom: 24 },
  card:          { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "18px 16px", display: "flex", flexDirection: "column", gap: 10 },
  cardIcon:      { width: 38, height: 38, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 },
  cardValue:     { fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 800 },
  cardLabel:     { fontSize: 11.5, color: "var(--text-muted)", fontWeight: 500 },
  chartsRow:     { display: "grid", gridTemplateColumns: "1fr 1.5fr 1fr", gap: 16, marginBottom: 24 },
  chartCard:     { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 20 },
  chartWrap:     { height: 220, marginTop: 8, position: "relative" },
  emptyChart:    { display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "var(--text-muted)", fontSize: 13 },
  invoiceSummary:{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 },
  invoiceRow:    { display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)" },
  invoiceLeft:   { display: "flex", alignItems: "center", gap: 8, flex: 1 },
  invoiceDot:    { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  invoiceStatus: { fontSize: 13, color: "var(--text-secondary)" },
  invoiceCount:  { fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, color: "var(--text-primary)", minWidth: 24, textAlign: "center" },
  invoiceAmount: { fontSize: 12, color: "var(--text-muted)", minWidth: 80, textAlign: "right" },
  teamRow:       { display: "flex", alignItems: "center", gap: 10, marginBottom: 10 },
  teamAvatar:    { width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "white", flexShrink: 0 },
  teamName:      { fontSize: 12, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 },
  teamBar:       { height: 4, background: "var(--bg-primary)", borderRadius: 4, overflow: "hidden" },
  teamFill:      { height: "100%", background: "var(--accent-green)", borderRadius: 4 },
  teamTasks:     { fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" },
  row:           { display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 24 },
  tableCard:     { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 20, marginBottom: 16 },
  sideCard:      { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 20 },
  sectionTitle:  { fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 16 },
  table:         { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th:            { textAlign: "left", padding: "0 12px 12px", fontSize: 11, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--text-muted)", borderBottom: "1px solid var(--border)" },
  tr:            { borderBottom: "1px solid var(--border)" },
  td:            { padding: "12px", color: "var(--text-secondary)", verticalAlign: "middle" },
  progressWrap:  { display: "flex", alignItems: "center", gap: 8 },
  progressBg:    { flex: 1, height: 6, background: "var(--bg-secondary)", borderRadius: 10, overflow: "hidden" },
  progressFill:  { height: "100%", background: "#4f8ef7", borderRadius: 10, transition: "width 0.8s ease" },
  progressLabel: { fontSize: 11, fontWeight: 600, minWidth: 28, color: "var(--text-primary)" },
  taskStatGrid:  { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  taskStat:      { background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", padding: 14, textAlign: "center", border: "1px solid var(--border)" },
  taskStatNum:   { fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800 },
  taskStatLabel: { fontSize: 11, color: "var(--text-muted)", marginTop: 2 },
  taskItem:      { display: "flex", alignItems: "center", gap: 10, padding: "10px", background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", marginTop: 8 },
  taskDot:       { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  taskName:      { fontSize: 13, fontWeight: 500 },
  taskProject:   { fontSize: 11, color: "var(--text-muted)" },
  taskDue:       { fontSize: 11, color: "var(--accent-red)", fontWeight: 600 },
  activityItem:  { display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)", alignItems: "flex-start" },
  activityAvatar:{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "white", flexShrink: 0 },
  activityText:  { fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 },
  activityTime:  { fontSize: 11, color: "var(--text-muted)", marginTop: 4, display: "flex", alignItems: "center", gap: 6 },
};

export default Dashboard;