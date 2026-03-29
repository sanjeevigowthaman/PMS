import { useEffect, useState }                          from "react";
import MainLayout                                        from "../../components/layout/MainLayout";
import Spinner                                           from "../../components/ui/Spinner";
import FormError                                         from "../../components/ui/FormError";
import { getProfileAPI, updateProfileAPI, changePasswordAPI } from "../../api/profileAPI";
import { isValidEmail }                                  from "../../utils/validate";
import { useAuth }                                       from "../../context/AuthContext";

const Profile = () => {

  const { logout } = useAuth();

  const [profile,  setProfile]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const [success,  setSuccess]  = useState("");

  // Profile form
  const [profileForm,   setProfileForm]   = useState({ name: "", email: "" });
  const [profileErrors, setProfileErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);

  // Password form
  const [pwForm,   setPwForm]   = useState({ current_password: "", new_password: "", confirm_password: "" });
  const [pwErrors, setPwErrors] = useState({});
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    getProfileAPI()
      .then(res => {
        const userData = res.data?.data ?? res.data;
        if (!userData) throw new Error("Invalid profile response");
        setProfile(userData);
        setProfileForm({ name: userData.name || "", email: userData.email || "" });
      })
      .catch(() => setError("Failed to load profile."))
      .finally(() => setLoading(false));
  }, []);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!profileForm.name)  errs.name  = "Name is required";
    if (!profileForm.email) errs.email = "Email is required";
    else if (!isValidEmail(profileForm.email)) errs.email = "Enter a valid email";
    if (Object.keys(errs).length > 0) { setProfileErrors(errs); return; }
    setProfileErrors({});
    setSavingProfile(true);
    try {
      await updateProfileAPI(profileForm);
      setSuccess("Profile updated successfully.");
      setProfile({ ...profile, ...profileForm });
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!pwForm.current_password) errs.current_password = "Current password is required";
    if (!pwForm.new_password)     errs.new_password     = "New password is required";
    else if (pwForm.new_password.length < 6) errs.new_password = "Password must be at least 6 characters";
    if (!pwForm.confirm_password) errs.confirm_password = "Please confirm new password";
    else if (pwForm.new_password !== pwForm.confirm_password) errs.confirm_password = "Passwords do not match";
    if (Object.keys(errs).length > 0) { setPwErrors(errs); return; }
    setPwErrors({});
    setSavingPw(true);
    try {
      await changePasswordAPI({
        current_password: pwForm.current_password,
        new_password:     pwForm.new_password
      });
      setSuccess("Password changed successfully. Please login again.");
      setPwForm({ current_password: "", new_password: "", confirm_password: "" });
      setTimeout(() => logout(), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password.");
    } finally {
      setSavingPw(false);
    }
  };

  if (loading) return <MainLayout><Spinner /></MainLayout>;
  if (!profile) return <MainLayout><div style={{ padding: 20 }}>No profile data available.</div></MainLayout>;

  const initials = profile.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "SA";

  return (
    <MainLayout>

      <div style={s.header}>
        <div>
          <h2 style={s.title}>Profile & Settings</h2>
          <p style={s.sub}>Manage your account details</p>
        </div>
      </div>

      {error   && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      <div style={s.twoCol}>

        {/* Profile Card */}
        <div style={s.card}>

          {/* Avatar */}
          <div style={s.avatarSection}>
            <div style={s.avatar}>{initials}</div>
            <div>
              <div style={s.avatarName}>{profile?.name}</div>
              <div style={s.avatarEmail}>{profile?.email}</div>
              <div style={s.avatarDate}>
                Member since {new Date(profile?.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div style={s.divider} />

          {/* Edit Profile Form */}
          <h3 style={s.sectionTitle}>Edit Profile</h3>
          <form onSubmit={handleProfileSubmit} style={s.form}>
            <div style={s.field}>
              <label style={s.label}>Full Name *</label>
              <input
                value={profileForm.name}
                onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                placeholder="Your name"
                style={{ ...s.input, borderColor: profileErrors.name ? "#f2546a" : undefined }}
              />
              <FormError message={profileErrors.name} />
            </div>
            <div style={s.field}>
              <label style={s.label}>Email Address *</label>
              <input
                type="email"
                value={profileForm.email}
                onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                placeholder="your@email.com"
                style={{ ...s.input, borderColor: profileErrors.email ? "#f2546a" : undefined }}
              />
              <FormError message={profileErrors.email} />
            </div>
            <button type="submit" disabled={savingProfile} style={s.submitBtn}>
              {savingProfile ? "Saving..." : "Update Profile"}
            </button>
          </form>

        </div>

        {/* Password Card */}
        <div style={s.card}>
          <h3 style={s.sectionTitle}>Change Password</h3>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>
            After changing your password you will be logged out automatically.
          </p>

          <form onSubmit={handlePasswordSubmit} style={s.form}>
            <div style={s.field}>
              <label style={s.label}>Current Password *</label>
              <input
                type="password"
                value={pwForm.current_password}
                onChange={e => setPwForm({ ...pwForm, current_password: e.target.value })}
                placeholder="••••••••"
                style={{ ...s.input, borderColor: pwErrors.current_password ? "#f2546a" : undefined }}
              />
              <FormError message={pwErrors.current_password} />
            </div>
            <div style={s.field}>
              <label style={s.label}>New Password *</label>
              <input
                type="password"
                value={pwForm.new_password}
                onChange={e => setPwForm({ ...pwForm, new_password: e.target.value })}
                placeholder="Min 6 characters"
                style={{ ...s.input, borderColor: pwErrors.new_password ? "#f2546a" : undefined }}
              />
              <FormError message={pwErrors.new_password} />
            </div>
            <div style={s.field}>
              <label style={s.label}>Confirm New Password *</label>
              <input
                type="password"
                value={pwForm.confirm_password}
                onChange={e => setPwForm({ ...pwForm, confirm_password: e.target.value })}
                placeholder="Repeat new password"
                style={{ ...s.input, borderColor: pwErrors.confirm_password ? "#f2546a" : undefined }}
              />
              <FormError message={pwErrors.confirm_password} />
            </div>
            <button type="submit" disabled={savingPw} style={{ ...s.submitBtn, background: "linear-gradient(135deg,#f2546a,#f59e3f)" }}>
              {savingPw ? "Changing..." : "Change Password"}
            </button>
          </form>

          <div style={s.divider} />

          {/* Danger Zone */}
          <h3 style={{ ...s.sectionTitle, color: "var(--accent-red)" }}>Danger Zone</h3>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>
            Sign out from all devices.
          </p>
          <button onClick={logout} style={s.logoutBtn}>
            ⏻ Sign Out
          </button>

        </div>

      </div>

    </MainLayout>
  );

};

const s = {
  header:        { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 },
  title:         { fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800 },
  sub:           { fontSize: 13, color: "var(--text-muted)", marginTop: 4 },
  errorBox:      { background: "#f2546a15", border: "1px solid #f2546a40", borderRadius: "var(--radius-sm)", padding: "12px 16px", color: "var(--accent-red)", fontSize: 13, marginBottom: 16 },
  successBox:    { background: "#22d3a515", border: "1px solid #22d3a540", borderRadius: "var(--radius-sm)", padding: "12px 16px", color: "var(--accent-green)", fontSize: 13, marginBottom: 16 },
  twoCol:        { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
  card:          { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 24 },
  avatarSection: { display: "flex", alignItems: "center", gap: 16, marginBottom: 20 },
  avatar:        { width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: "white", flexShrink: 0 },
  avatarName:    { fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text-primary)" },
  avatarEmail:   { fontSize: 13, color: "var(--text-muted)", marginTop: 2 },
  avatarDate:    { fontSize: 11, color: "var(--text-muted)", marginTop: 4 },
  divider:       { height: 1, background: "var(--border)", margin: "20px 0" },
  sectionTitle:  { fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 16 },
  form:          { display: "flex", flexDirection: "column", gap: 16 },
  field:         { display: "flex", flexDirection: "column", gap: 6 },
  label:         { fontSize: 12, fontWeight: 600, color: "var(--text-secondary)" },
  input:         { background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "10px 14px", color: "var(--text-primary)", fontSize: 13, outline: "none" },
  submitBtn:     { background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", border: "none", borderRadius: "var(--radius-sm)", padding: "10px 24px", color: "white", fontSize: 13, fontWeight: 700, cursor: "pointer", width: "fit-content" },
  logoutBtn:     { background: "#f2546a15", border: "1px solid #f2546a40", borderRadius: "var(--radius-sm)", padding: "10px 20px", color: "var(--accent-red)", fontSize: 13, fontWeight: 600, cursor: "pointer" },
};

export default Profile;