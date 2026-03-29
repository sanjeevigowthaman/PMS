import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import Spinner from "../../components/ui/Spinner";
import { getProfileAPI } from "../../api/profileAPI";

const Settings = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log('[DEBUG] Settings fetch profile start');
    getProfileAPI()
      .then((res) => {
        console.log('[DEBUG] Settings fetch profile response', res);
        const userData = res.data?.data ?? res.data;
        if (!userData) throw new Error("Invalid profile response");
        console.log('[DEBUG] Settings extracted userData', userData);
        setProfile(userData);
      })
      .catch((err) => {
        console.error("Settings profile load failed", err);
        setError("Failed to load profile data.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <MainLayout><div style={styles.loading}>Loading profile...</div></MainLayout>;
  if (error) return <MainLayout><div style={styles.error}>{error}</div></MainLayout>;
  if (!profile) return <MainLayout><div style={styles.empty}>No profile information available.</div></MainLayout>;

  const initials = profile?.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "SA";

  return (
    <MainLayout>
      <div style={styles.pageContainer}>
        <div style={styles.pageHeader}>
          <h2 style={styles.pageTitle}>Settings</h2>
          <p style={styles.pageSubtitle}>Manage your account settings and profile details.</p>
        </div>

        <div style={styles.cardContainer}>
          <div style={styles.profileCard}>
            <div style={styles.avatarSection}>
              <div style={styles.avatar}>{initials}</div>
              <div>
                <div style={styles.name}>{profile?.name ?? "Name not set"}</div>
                <div style={styles.roleText}>{profile?.role_name ?? profile?.role ?? "Role not set"}</div>
              </div>
            </div>

            <h3 style={styles.sectionTitle}>Profile Information</h3>

            <div style={styles.infoGrid}>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Name</span>
                <span style={styles.infoValue}>{profile?.name ?? "-"}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Email</span>
                <span style={styles.infoValue}>{profile?.email ?? "-"}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Role</span>
                <span style={styles.infoValue}>{profile?.role_name ?? profile?.role ?? "-"}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Department</span>
                <span style={styles.infoValue}>{profile?.department ?? "-"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

const styles = {
  pageContainer: {
    padding: 24,
    maxWidth: 960,
    margin: "0 auto",
  },
  pageHeader: {
    marginBottom: 18,
  },
  pageTitle: {
    fontSize: 28,
    margin: 0,
    fontWeight: 800,
    color: "var(--text-primary)",
  },
  pageSubtitle: {
    fontSize: 14,
    marginTop: 6,
    color: "var(--text-muted)",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
  },
  profileCard: {
    width: "100%",
    maxWidth: 650,
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: 14,
    boxShadow: "0 12px 30px rgba(0, 0, 0, 0.12)",
    padding: 24,
  },
  avatarSection: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #4f8ef7, #9b72f7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: 20,
    fontWeight: 700,
  },
  name: {
    fontSize: 20,
    fontWeight: 700,
  },
  roleText: {
    fontSize: 13,
    color: "var(--text-muted)",
  },
  sectionTitle: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 16,
    fontWeight: 700,
    color: "var(--text-primary)",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },
  infoRow: {
    display: "grid",
    gridTemplateColumns: "110px 1fr",
    alignItems: "center",
    padding: "10px 12px",
    background: "var(--bg-secondary)",
    borderRadius: 8,
  },
  infoLabel: {
    fontSize: 13,
    color: "var(--text-muted)",
    fontWeight: 700,
  },
  infoValue: {
    fontSize: 14,
    color: "var(--text-primary)",
    fontWeight: 500,
  },
  loading: {
    padding: 40,
    textAlign: "center",
    fontSize: 16,
  },
  error: {
    padding: 20,
    color: "var(--accent-red)",
    textAlign: "center",
    fontWeight: 600,
  },
  empty: {
    padding: 20,
    textAlign: "center",
    color: "var(--text-muted)",
  }
};

export default Settings;