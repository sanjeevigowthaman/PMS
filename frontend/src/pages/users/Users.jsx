import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import Spinner from "../../components/ui/Spinner";
import { getUsersAPI, createUserAPI } from "../../api/usersAPI";
import { validateUser } from "../../utils/validate";
import FormError from "../../components/ui/FormError";

const emptyForm = { name: "", email: "", password: "", role: "Team Member" };

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchUsers = () => {
    setLoading(true);
    getUsersAPI()
      .then((res) => {
        if (!Array.isArray(res.data)) {
          console.error("Users API response format error", res.data);
          setError("Failed to load users: unexpected response format.");
          return;
        }
        setUsers(res.data);
      })
      .catch((err) => {
        console.error("Failed to load users", err?.response || err);
        const serverMessage = err?.response?.data?.message || err?.message || "Failed to load users.";
        setError(`Failed to load users: ${serverMessage}`);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validateUser(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSaving(true);
    setError("");

    try {
      await createUserAPI(form);
      setSuccess("User created successfully.");
      setForm(emptyForm);
      setShowForm(false);
      fetchUsers();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create user.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout>
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Users</h2>
          <p style={s.sub}>Manage system users</p>
        </div>
        <button
          type="button"
          style={s.addBtn}
          onClick={() => {
            setShowForm(!showForm);
            if (showForm) {
              setForm(emptyForm);
              setErrors({});
              setError("");
            }
          }}
        >
          {showForm ? "✕ Cancel" : "+ Add User"}
        </button>
      </div>

      {error && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>New User</h3>
          <form onSubmit={handleSubmit}>
            <div style={s.formGrid}>
              <div style={s.field}>
                <label style={s.label}>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  style={{
                    ...s.input,
                    borderColor: errors.name ? "#f2546a" : "var(--border)",
                  }}
                />
                <FormError message={errors.name} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@pms.com"
                  style={{
                    ...s.input,
                    borderColor: errors.email ? "#f2546a" : "var(--border)",
                  }}
                />
                <FormError message={errors.email} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Password *</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  style={{
                    ...s.input,
                    borderColor: errors.password ? "#f2546a" : "var(--border)",
                  }}
                />
                <FormError message={errors.password} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Role *</label>
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  required
                  style={{
                    ...s.input,
                    borderColor: errors.role ? "#f2546a" : "var(--border)",
                  }}
                >
                  <option value="">Select Role</option>
                  <option value="Super Admin">Super Admin</option>
                  <option value="Admin">Admin</option>
                  <option value="Project Head">Project Head</option>
                  <option value="Project Lead">Project Lead</option>
                  <option value="Team Member">Team Member</option>
                </select>
                <FormError message={errors.role} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button type="submit" disabled={saving} style={s.submitBtn}>
                {saving ? "Creating..." : "Create User"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setForm(emptyForm);
                  setErrors({});
                  setError("");
                }}
                style={s.cancelBtn}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <Spinner />
      ) : (
        <div style={s.tableCard}>
          <table style={s.table}>
            <thead>
              <tr>
                {["#", "Name", "Email", "ID"].map((h) => (
                  <th key={h} style={s.th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={u.id} style={s.tr}>
                  <td style={s.td}>{i + 1}</td>
                  <td style={s.td}>
                    <div style={s.userWrap}>
                      <div style={s.avatar}>{u.name?.slice(0, 2).toUpperCase()}</div>
                      <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                        {u.name}
                      </span>
                    </div>
                  </td>
                  <td style={s.td}>{u.email}</td>
                  <td style={s.td}>#{u.id}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    style={{
                      ...s.td,
                      textAlign: "center",
                      padding: 40,
                      color: "var(--text-muted)",
                    }}
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div style={s.tableFooter}>{users.length} users total</div>
        </div>
      )}
    </MainLayout>
  );
};

const s = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  title: {
    fontFamily: "'Syne',sans-serif",
    fontSize: 22,
    fontWeight: 800,
  },
  sub: {
    fontSize: 13,
    color: "var(--text-muted)",
    marginTop: 4,
  },
  addBtn: {
    background: "linear-gradient(135deg,#4f8ef7,#9b72f7)",
    border: "none",
    borderRadius: "var(--radius-sm)",
    padding: "10px 20px",
    color: "white",
    fontFamily: "'Syne',sans-serif",
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
  },
  errorBox: {
    background: "#f2546a15",
    border: "1px solid #f2546a40",
    borderRadius: "var(--radius-sm)",
    padding: "12px 16px",
    color: "var(--accent-red)",
    fontSize: 13,
    marginBottom: 16,
  },
  successBox: {
    background: "#22d3a515",
    border: "1px solid #22d3a540",
    borderRadius: "var(--radius-sm)",
    padding: "12px 16px",
    color: "var(--accent-green)",
    fontSize: 13,
    marginBottom: 16,
  },
  formCard: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: 24,
    marginBottom: 20,
  },
  formTitle: {
    fontFamily: "'Syne',sans-serif",
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 16,
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 16,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: "var(--text-secondary)",
  },
  input: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: "10px 14px",
    color: "var(--text-primary)",
    fontSize: 13,
    outline: "none",
  },
  submitBtn: {
    background: "linear-gradient(135deg,#4f8ef7,#9b72f7)",
    border: "none",
    borderRadius: "var(--radius-sm)",
    padding: "10px 24px",
    color: "white",
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
  },
  cancelBtn: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: "10px 24px",
    color: "var(--text-secondary)",
    fontSize: 13,
    cursor: "pointer",
  },
  tableCard: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    overflow: "hidden",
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
  userWrap: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: "50%",
    background: "linear-gradient(135deg,#4f8ef7,#9b72f7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 700,
    color: "white",
    flexShrink: 0,
  },
  tableFooter: {
    padding: "12px 16px",
    fontSize: 12,
    color: "var(--text-muted)",
    borderTop: "1px solid var(--border)",
    background: "var(--bg-secondary)",
  },
};

export default Users;

