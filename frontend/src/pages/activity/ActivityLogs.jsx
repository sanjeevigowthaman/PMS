import { useEffect, useState }        from "react";
import MainLayout                      from "../../components/layout/MainLayout";
import Spinner                         from "../../components/ui/Spinner";
import Badge                           from "../../components/ui/Badge";
import { getAllLogsAPI }                from "../../api/activityAPI";

const moduleColor = {
  Task:     "blue",
  Project:  "purple",
  File:     "orange",
  Invoice:  "green",
  Costing:  "green",
  Comment:  "muted",
};

const actionColor = {
  created: "green",
  updated: "blue",
  deleted: "red",
};

const ActivityLogs = () => {

  const [logs,    setLogs]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");
  const [filter,  setFilter]  = useState("all");

  useEffect(() => {
    getAllLogsAPI()
      .then(res => setLogs(res.data))
      .catch(() => setError("Failed to load activity logs."))
      .finally(() => setLoading(false));
  }, []);

  const modules  = ["all", "Task", "Project", "File", "Invoice", "Costing", "Comment"];
  const filtered = filter === "all" ? logs : logs.filter(l => l.module === filter);

  return (
    <MainLayout>
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Activity Logs</h2>
          <p style={s.sub}>Track all system actions and changes</p>
        </div>
        <div style={s.count}>{logs.length} total logs</div>
      </div>

      {error && <div style={s.errorBox}>⚠ {error}</div>}

      {/* Filter Tabs */}
      <div style={s.filterRow}>
        {modules.map(m => (
          <button
            key={m}
            onClick={() => setFilter(m)}
            style={{ ...s.filterBtn, ...(filter === m ? s.filterActive : {}) }}
          >
            {m === "all" ? "All" : m}
          </button>
        ))}
      </div>

      {loading ? <Spinner /> : (
        <div style={s.tableCard}>
          {filtered.length === 0 ? (
            <div style={s.empty}>
              <div style={{ fontSize: 32 }}>◷</div>
              <div>No activity logs found</div>
            </div>
          ) : (
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>User</th>
                  <th style={s.th}>Action</th>
                  <th style={s.th}>Module</th>
                  <th style={s.th}>Description</th>
                  <th style={s.th}>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((log) => (
                  <tr key={log.id} style={s.tr}>
                    <td style={s.td}>{log.user_name || "Unknown"}</td>
                    <td style={s.td}>{log.action}</td>
                    <td style={s.td}>{log.module}</td>
                    <td style={s.td}>{log.description || "—"}</td>
                    <td style={s.td}>{new Date(log.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </MainLayout>
  );
};

const s = {
  header:      { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 },
  title:       { fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800 },
  sub:         { fontSize: 13, color: "var(--text-muted)", marginTop: 4 },
  count:       { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "8px 16px", fontSize: 13, color: "var(--text-secondary)" },
  errorBox:    { background: "#f2546a15", border: "1px solid #f2546a40", borderRadius: "var(--radius-sm)", padding: "12px 16px", color: "var(--accent-red)", fontSize: 13, marginBottom: 16 },
  filterRow:   { display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" },
  filterBtn:   { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "7px 16px", color: "var(--text-secondary)", fontSize: 12, fontWeight: 500, cursor: "pointer" },
  filterActive:{ background: "var(--accent-blue)", border: "1px solid var(--accent-blue)", color: "white", fontWeight: 700 },
  logList:     { display: "flex", flexDirection: "column", gap: 0, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" },
  logItem:     { display: "flex", gap: 14, padding: "16px 20px", borderBottom: "1px solid var(--border)", alignItems: "flex-start" },
  logAvatar:   { width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "white", flexShrink: 0 },
  logContent:  { flex: 1 },
  logText:     { fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: 6 },
  logMeta:     { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  tableCard: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 13,
  },
  th: {
    textAlign: "left",
    padding: "12px 16px",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.8px",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    borderBottom: "1px solid var(--border)",
    background: "var(--bg-secondary)",
  },
  tr: {
    borderBottom: "1px solid var(--border)",
  },
  td: {
    padding: "13px 16px",
    color: "var(--text-secondary)",
    verticalAlign: "middle",
  },
  logTime:     { fontSize: 11, color: "var(--text-muted)", marginLeft: 4 },
  empty:       { display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "var(--text-muted)", fontSize: 14, padding: 60 },
};

export default ActivityLogs;