import Sidebar from "./Sidebar";
import Topbar  from "./Topbar";

const MainLayout = ({ children }) => (
  <div style={{ display: "flex", minHeight: "100vh" }}>
    <Sidebar />
    <div style={{
      marginLeft: "var(--sidebar-width)",
      flex:       1,
      display:    "flex",
      flexDirection: "column",
    }}>
      <Topbar />
      <main style={{
        flex:       1,
        padding:    "28px",
        background: "var(--bg-primary)",
      }}>
        {children}
      </main>
    </div>
  </div>
);

export default MainLayout;