import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const navSections = [
  {
    label: "Main",
    items: [
      { label: "Dashboard", icon: "⊞", path: "/dashboard" },
      { label: "Projects", icon: "◈", path: "/projects" },
      { label: "Tasks", icon: "✓", path: "/tasks" },
      { label: "Clients", icon: "◉", path: "/clients" },
      { label: "Users", icon: "⊙", path: "/users" },
    ]
  },
  {
    label: "Finance",
    items: [
      { label: "Costing", icon: "◎", path: "/costing", adminOnly: true },
      { label: "Invoices", icon: "▤", path: "/invoices" },
      { label: "Reports", icon: "▦", path: "/reports" },
    ]
  },
  {
    label: "System",
    items: [
      { label: "Files", icon: "◫", path: "/files" },
      { label: "Activity Logs", icon: "◷", path: "/activity-logs", adminOnly: true },
      // Roles menu intentionally removed
      { label: "Settings", icon: "⚙", path: "/settings", adminOnly: true },
    ]
  }
];

const Sidebar = () => {

  const navigate  = useNavigate();
  const location  = useLocation();
  const { user, logout } = useAuth();

  const roleName = user?.role_name || "Team Member";
  const isSuperAdmin = roleName === 'Super Admin';
  const isProjectLead = roleName === 'Project Lead';
  const isProjectHead = roleName === 'Project Head';
  const isTeamMember = roleName === 'Team Member';

  // RBAC filtering in sidebar
  const filteredNavSections = navSections.map(section => ({
    ...section,
    items: section.items.filter(item => {
      // Hide admin-only links for anyone who is not Super Admin
      if (item.adminOnly && roleName !== 'Super Admin') return false;

      // Project Lead should not see the special admin-only links (Roles, Costing, Activity Logs, Settings)
      if (isProjectLead && ['Roles', 'Costing', 'Activity Logs', 'Settings'].includes(item.label)) {
        return false;
      }

      // Team Member sees core links only
      if (isTeamMember) {
        return ['Dashboard', 'Projects', 'Clients'].includes(item.label);
      }

      // Project Lead sees core plus invoices/reports
      if (isProjectLead) {
        return ['Dashboard', 'Projects', 'Clients', 'Invoices', 'Reports'].includes(item.label);
      }

      // Project Head gets core plus users/invoices/reports and non-admin files
      if (isProjectHead) {
        return ['Dashboard', 'Projects', 'Tasks', 'Clients', 'Users', 'Invoices', 'Reports', 'Files'].includes(item.label);
      }

      // Super Admin gets everything except nothing restricted
      if (isSuperAdmin) return true;

      return false;
    })
  }));

  const initials = user?.name
    ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "SA";

  return (
    <aside style={styles.sidebar}>

      {/* Logo */}
      <div style={styles.logo}>
        <div style={styles.logoIcon}>⬡</div>
        <span style={styles.logoText}>
          PMS<span style={{ color: "var(--accent-blue)" }}>.</span>
        </span>
      </div>

      {/* Nav Sections */}
      <nav style={styles.nav}>
        {filteredNavSections.map(section => (
          <div key={section.label}>
            <div style={styles.sectionLabel}>{section.label}</div>
            {section.items.map(item => (
              <NavItem
                key={item.path}
                item={item}
                active={location.pathname.startsWith(item.path)}
                onClick={() => navigate(item.path)}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={styles.userSection}>
        <div
          className="user-card"
          onClick={() => navigate("/profile")}
        >
          <div style={styles.avatar}>{initials}</div>
          <div style={styles.userInfo}>
            <div style={styles.userName}>{user?.name || "Admin"}</div>
            <div style={styles.userRole}>{user?.role_name || "Team Member"}</div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              logout();
              navigate("/login", { replace: true });
            }}
            className="logout-btn"
            title="Logout"
          >
            ⏻
          </button>
        </div>
      </div>

    </aside>
  );

};

const NavItem = ({ item, active, onClick }) => (
  <div
    onClick={onClick}
    className={`nav-item${active ? " active" : ""}`}
  >
    <span style={styles.navIcon}>{item.icon}</span>
    <span>{item.label}</span>
    {active && <div style={styles.activeLine} />}
  </div>
);

const styles = {
  sidebar: {
    width:         "var(--sidebar-width)",
    background:    "var(--sidebar-bg)",
    borderRight:   "1px solid var(--border)",
    display:       "flex",
    flexDirection: "column",
    position:      "fixed",
    top: 0, left: 0, bottom: 0,
    zIndex:        100,
    overflowY:     "auto",
  },
  logo: {
    display:      "flex",
    alignItems:   "center",
    gap:          10,
    padding:      "20px",
    borderBottom: "1px solid var(--border)",
  },
  logoIcon: {
    width:          38, height: 38,
    background:     "linear-gradient(135deg, #4f8ef7, #9b72f7)",
    borderRadius:   10,
    display:        "flex",
    alignItems:     "center",
    justifyContent: "center",
    fontSize:       18,
    color:          "white",
  },
  logoText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize:   20,
  },
  nav: {
    flex:    1,
    padding: "12px 8px",
  },
  sectionLabel: {
    fontSize:      10,
    fontWeight:    600,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    color:         "var(--text-muted)",
    padding:       "16px 12px 6px",
  },
  navIcon: {
    width:     20,
    textAlign: "center",
    fontSize:  15,
  },
  activeLine: {
    position:     "absolute",
    left:         0,
    top:          "20%",
    bottom:       "20%",
    width:        3,
    background:   "var(--accent-blue)",
    borderRadius: "0 3px 3px 0",
  },
  userSection: {
    padding:   "12px",
    borderTop: "1px solid var(--border)",
  },
  avatar: {
    width:          34, height: 34,
    borderRadius:   "50%",
    background:     "linear-gradient(135deg, #4f8ef7, #9b72f7)",
    display:        "flex",
    alignItems:     "center",
    justifyContent: "center",
    fontSize:       12,
    fontWeight:     700,
    color:          "white",
    flexShrink:     0,
  },
  userInfo: { flex: 1, minWidth: 0 },
  userName: {
    fontSize:     13,
    fontWeight:   600,
    whiteSpace:   "nowrap",
    overflow:     "hidden",
    textOverflow: "ellipsis",
    color:        "var(--text-primary)",
  },
  userRole: {
    fontSize:     11,
    color:        "var(--text-muted)",
    whiteSpace:   "nowrap",
    overflow:     "hidden",
    textOverflow: "ellipsis",
  },
};

export default Sidebar;