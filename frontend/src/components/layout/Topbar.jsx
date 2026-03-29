import { useLocation } from "react-router-dom";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/projects":  "Projects",
  "/tasks":     "Tasks",
  "/clients":   "Clients",
  "/users":     "Users",
  "/costing":   "Costing",
  "/invoices":  "Invoices",
  "/reports":   "Reports",
  "/files":     "Files",
  "/activity":  "Activity Logs",
  "/profile":   "Profile & Settings",
};

const Topbar = () => {

  const location = useLocation();
  const title    = pageTitles[location.pathname] || "PMS";

  return (
    <header style={styles.topbar}>
      <div>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.breadcrumb}>Home / {title}</p>
      </div>
      <div style={styles.right}>
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
          />
        </div>
        <div className="notif-btn">🔔</div>
      </div>
    </header>
  );

};

const styles = {
  topbar: {
    height:        "var(--topbar-height)",
    background:    "var(--bg-secondary)",
    borderBottom:  "1px solid var(--border)",
    display:       "flex",
    alignItems:    "center",
    justifyContent:"space-between",
    padding:       "0 28px",
    position:      "sticky",
    top:           0,
    zIndex:        90,
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize:   18,
    fontWeight: 700,
  },
  breadcrumb: {
    fontSize: 11,
    color:    "var(--text-muted)",
    marginTop: 2,
  },
  right: {
    display:    "flex",
    alignItems: "center",
    gap:        12,
  },
};

export default Topbar;