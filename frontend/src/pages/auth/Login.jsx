import { useState }    from "react";
import { useNavigate } from "react-router-dom";
import { useAuth }     from "../../context/AuthContext";
import { loginAPI }    from "../../api/authAPI";
import { validateLogin } from "../../utils/validate";
import FormError         from "../../components/ui/FormError";

const Login = () => {

  const navigate         = useNavigate();
  const { login }        = useAuth();
  const [form, setForm]  = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };


const handleSubmit = async (e) => {
  e.preventDefault();
  const errs = validateLogin(form);
  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }
  setErrors({});
  setLoading(true);
  try {
    const res = await loginAPI(form);

    // Store token/user data in Auth Context + localStorage (handled by AuthContext login)
    login(res.data.user || { email: form.email }, res.data.token);

    // role_name should be present in response token/user from backend
    const roleName = res.data.user?.role_name || (res.data.token ? JSON.parse(atob(res.data.token.split('.')[1])).role_name : undefined);

    // Store role_name in localStorage explicitly for easy access
    if (roleName) {
      localStorage.setItem("role_name", roleName);
    }

    // route depending on role (routes defined in App.jsx)
    if (roleName === "Super Admin") {
      navigate("/admin-dashboard");
    } else if (roleName === "Project Lead") {
      navigate("/lead-dashboard");
    } else if (roleName === "Project Head") {
      navigate("/dashboard");
    } else {
      // fallback route for unrecognized role
      navigate("/dashboard");
    }
  } catch (err) {
    setError(err.response?.data?.message || "Login failed. Try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div style={s.wrapper}>

      <div style={s.left}>
        <div style={s.brand}>
          <div style={s.logoIcon}>⬡</div>
          <span style={s.logoText}>PMS<span style={{ color: "#4f8ef7" }}>.</span></span>
        </div>
        <div style={s.hero}>
          <h1 style={s.heroTitle}>Manage Projects<br />Like a Pro.</h1>
          <p style={s.heroSub}>Track tasks, monitor budgets, collaborate with your team — all in one place.</p>
        </div>
        <div style={s.stats}>
          {[["24+","Projects"],["100+","Tasks Done"],["12","Team Members"]].map(([num, label], i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={s.statNum}>{num}</div>
              <div style={s.statLabel}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={s.right}>
        <div style={s.card}>
          <h2 style={s.cardTitle}>Welcome back</h2>
          <p style={s.cardSub}>Sign in to your PMS account</p>

          {error && <div style={s.error}>⚠ {error}</div>}

          <form onSubmit={handleSubmit} style={s.form}>
            <div style={s.field}>
              <label style={s.label}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="admin@pms.com"
                value={form.email}
                onChange={handleChange}
                required
                style={{ ...s.input, borderColor: errors.email ? "#f2546a" : undefined }}
              />
              <FormError message={errors.email} />
            </div>
            <div style={s.field}>
              <label style={s.label}>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
                style={{ ...s.input, borderColor: errors.password ? "#f2546a" : undefined }}
              />
              <FormError message={errors.password} />
            </div>
            <button type="submit" disabled={loading} style={{
              ...s.btn,
              opacity: loading ? 0.7 : 1,
            }}>
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          <p style={s.footer}>Project Management System © 2026</p>
        </div>
      </div>

    </div>
  );

};

const s = {
  wrapper:   { display: "flex", minHeight: "100vh", background: "#0d0f14", fontFamily: "'DM Sans',sans-serif" },
  left:      { flex: 1, background: "linear-gradient(135deg,#0d0f14,#13161d)", borderRight: "1px solid #ffffff0f", display: "flex", flexDirection: "column", padding: 48 },
  brand:     { display: "flex", alignItems: "center", gap: 12, marginBottom: "auto" },
  logoIcon:  { width: 42, height: 42, background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 20 },
  logoText:  { fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 24, color: "#f0f2f8" },
  hero:      { marginTop: "auto", marginBottom: 48 },
  heroTitle: { fontFamily: "'Syne',sans-serif", fontSize: 40, fontWeight: 800, color: "#f0f2f8", lineHeight: 1.2, marginBottom: 16 },
  heroSub:   { fontSize: 15, color: "#8b90a7", lineHeight: 1.7, maxWidth: 380 },
  stats:     { display: "flex", gap: 32, padding: "20px 24px", background: "#ffffff08", borderRadius: 14, border: "1px solid #ffffff0f" },
  statNum:   { fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: "#4f8ef7" },
  statLabel: { fontSize: 12, color: "#555b73", marginTop: 4 },
  right:     { width: 480, display: "flex", alignItems: "center", justifyContent: "center", padding: 40, background: "#13161d" },
  card:      { width: "100%", maxWidth: 400 },
  cardTitle: { fontFamily: "'Syne',sans-serif", fontSize: 28, fontWeight: 800, color: "#f0f2f8", marginBottom: 8 },
  cardSub:   { fontSize: 14, color: "#555b73", marginBottom: 32 },
  error:     { background: "#f2546a15", border: "1px solid #f2546a40", borderRadius: 8, padding: "12px 16px", color: "#f2546a", fontSize: 13, marginBottom: 20 },
  form:      { display: "flex", flexDirection: "column", gap: 20 },
  field:     { display: "flex", flexDirection: "column", gap: 8 },
  label:     { fontSize: 13, fontWeight: 600, color: "#8b90a7" },
  input:     { background: "#1a1d27", border: "1px solid #ffffff0f", borderRadius: 8, padding: "12px 16px", color: "#f0f2f8", fontSize: 14, outline: "none" },
  btn:       { background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", border: "none", borderRadius: 8, padding: "14px", color: "white", fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, marginTop: 8, cursor: "pointer" },
  footer:    { textAlign: "center", fontSize: 12, color: "#555b73", marginTop: 32 },
};

export default Login;