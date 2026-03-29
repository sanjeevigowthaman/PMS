import { useEffect, useState }                                          from "react";
import MainLayout                                                        from "../../components/layout/MainLayout";
import Spinner                                                           from "../../components/ui/Spinner";
import Badge                                                             from "../../components/ui/Badge";
import { getProjectReportAPI, getFinancialReportAPI,
         getTaskReportAPI, getClientReportAPI }                          from "../../api/reportsAPI";

const tabs = ["Projects", "Financial", "Tasks", "Clients"];

const statusColor = {
  "Planning":    "purple",
  "In Progress": "blue",
  "On Hold":     "orange",
  "Completed":   "green",
  "Cancelled":   "red",
};

const Reports = () => {

  const [activeTab, setActiveTab] = useState("Projects");
  const [data,      setData]      = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState("");

  const fetchData = async (tab) => {
    setLoading(true);
    setError("");
    const api =
      tab === "Projects"  ? getProjectReportAPI  :
      tab === "Financial" ? getFinancialReportAPI :
      tab === "Tasks"     ? getTaskReportAPI      :
      getClientReportAPI;

    try {
      const res = await api();
      setData(res.data?.data || []);
    } catch (err) {
      console.error(err);
      setError(`Failed to load ${tab} report.`);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = window.setTimeout(() => fetchData(activeTab), 0);
    return () => window.clearTimeout(id);
  }, [activeTab]);

  return (
    <MainLayout>
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Reports</h2>
          <p style={s.sub}>Detailed analytics and reports</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={s.tabs}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ ...s.tab, ...(activeTab === tab ? s.tabActive : {}) }}
          >
            {tab}
          </button>
        ))}
      </div>

      {error && <div style={s.errorBox}>⚠ {error}</div>}

      {loading ? <Spinner /> : (
        <div style={s.tableCard}>

          {/* Projects Report */}
          {activeTab === "Projects" && (
            <table style={s.table}>
              <thead>
                <tr>
                  {["Project", "Client", "Status", "Tasks", "Completed", "Budget", "Actual Cost", "Remaining"].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map(p => (
                  <tr key={p.id} style={s.tr}>
                    <td style={{ ...s.td, color: "var(--text-primary)", fontWeight: 600 }}>{p.project_name}</td>
                    <td style={s.td}>{p.client_name || "—"}</td>
                    <td style={s.td}><Badge label={p.status} color={statusColor[p.status] || "muted"} /></td>
                    <td style={s.td}>{p.total_tasks || 0}</td>
                    <td style={s.td}>{p.completed_tasks || 0}</td>
                    <td style={s.td}>₹{Number(p.budget || 0).toLocaleString()}</td>
                    <td style={s.td}>₹{Number(p.actual_cost || 0).toLocaleString()}</td>
                    <td style={{ ...s.td, color: p.budget_remaining >= 0 ? "var(--accent-green)" : "var(--accent-red)", fontWeight: 600 }}>
                      ₹{Number(p.budget_remaining || 0).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {data.length === 0 && (
                  <tr><td colSpan={8} style={{ ...s.td, textAlign: "center", padding: 40, color: "var(--text-muted)" }}>No reports available</td></tr>
                )}
              </tbody>
            </table>
          )}

          {/* Financial Report */}
          {activeTab === "Financial" && (
            <table style={s.table}>
              <thead>
                <tr>
                  {["Project", "Client", "Budget", "Total Cost", "Paid", "Unpaid", "Remaining"].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map(p => (
                  <tr key={p.id} style={s.tr}>
                    <td style={{ ...s.td, color: "var(--text-primary)", fontWeight: 600 }}>{p.project_name}</td>
                    <td style={s.td}>{p.client_name || "—"}</td>
                    <td style={s.td}>₹{Number(p.budget || 0).toLocaleString()}</td>
                    <td style={s.td}>₹{Number(p.total_cost || 0).toLocaleString()}</td>
                    <td style={{ ...s.td, color: "var(--accent-green)" }}>₹{Number(p.paid_amount || 0).toLocaleString()}</td>
                    <td style={{ ...s.td, color: "var(--accent-orange)" }}>₹{Number(p.unpaid_amount || 0).toLocaleString()}</td>
                    <td style={{ ...s.td, color: p.budget_remaining >= 0 ? "var(--accent-green)" : "var(--accent-red)", fontWeight: 600 }}>
                      ₹{Number(p.budget_remaining || 0).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {data.length === 0 && (
                  <tr><td colSpan={7} style={{ ...s.td, textAlign: "center", padding: 40, color: "var(--text-muted)" }}>No reports available</td></tr>
                )}
              </tbody>
            </table>
          )}

          {/* Tasks Report */}
          {activeTab === "Tasks" && (
            <table style={s.table}>
              <thead>
                <tr>
                  {["Task", "Project", "Assigned To", "Priority", "Status", "Due Date"].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map(t => (
                  <tr key={t.id} style={s.tr}>
                    <td style={{ ...s.td, color: "var(--text-primary)", fontWeight: 500 }}>{t.task_name}</td>
                    <td style={s.td}>{t.project_name || "—"}</td>
                    <td style={s.td}>{t.assigned_to_name || "—"}</td>
                    <td style={s.td}>
                      <Badge
                        label={t.priority}
                        color={t.priority === "High" ? "red" : t.priority === "Medium" ? "orange" : "green"}
                      />
                    </td>
                    <td style={s.td}>
                      <Badge label={t.status} color={statusColor[t.status] || "muted"} />
                    </td>
                    <td style={s.td}>{t.due_date?.slice(0, 10) || "—"}</td>
                  </tr>
                ))}
                {data.length === 0 && (
                  <tr><td colSpan={6} style={{ ...s.td, textAlign: "center", padding: 40, color: "var(--text-muted)" }}>No reports available</td></tr>
                )}
              </tbody>
            </table>
          )}

          {/* Clients Report */}
          {activeTab === "Clients" && (
            <table style={s.table}>
              <thead>
                <tr>
                  {["Client", "Contact", "Total Projects", "Active", "Completed", "Total Paid", "Pending"].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map(c => (
                  <tr key={c.id} style={s.tr}>
                    <td style={{ ...s.td, color: "var(--text-primary)", fontWeight: 600 }}>{c.company_name}</td>
                    <td style={s.td}>{c.contact_person}</td>
                    <td style={s.td}>{c.total_projects || 0}</td>
                    <td style={s.td}>{c.active_projects || 0}</td>
                    <td style={s.td}>{c.completed_projects || 0}</td>
                    <td style={{ ...s.td, color: "var(--accent-green)" }}>₹{Number(c.total_paid || 0).toLocaleString()}</td>
                    <td style={{ ...s.td, color: "var(--accent-orange)" }}>₹{Number(c.total_pending || 0).toLocaleString()}</td>
                  </tr>
                ))}
                {data.length === 0 && (
                  <tr><td colSpan={7} style={{ ...s.td, textAlign: "center", padding: 40, color: "var(--text-muted)" }}>No reports available</td></tr>
                )}
              </tbody>
            </table>
          )}

        </div>
      )}
    </MainLayout>
  );
};

const s = {
  header:    { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 },
  title:     { fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800 },
  sub:       { fontSize: 13, color: "var(--text-muted)", marginTop: 4 },
  tabs:      { display: "flex", gap: 4, marginBottom: 20, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: 4, width: "fit-content" },
  tab:       { background: "none", border: "none", borderRadius: 6, padding: "8px 20px", color: "var(--text-secondary)", fontSize: 13, fontWeight: 500, cursor: "pointer" },
  tabActive: { background: "var(--accent-blue)", color: "white", fontWeight: 700 },
  errorBox:  { background: "#f2546a15", border: "1px solid #f2546a40", borderRadius: "var(--radius-sm)", padding: "12px 16px", color: "var(--accent-red)", fontSize: 13, marginBottom: 16 },
  tableCard: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" },
  table:     { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th:        { textAlign: "left", padding: "12px 16px", fontSize: 11, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--text-muted)", borderBottom: "1px solid var(--border)", background: "var(--bg-secondary)" },
  tr:        { borderBottom: "1px solid var(--border)" },
  td:        { padding: "13px 16px", color: "var(--text-secondary)", verticalAlign: "middle" },
};

export default Reports;
