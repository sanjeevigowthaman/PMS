import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import MainLayout from "../../components/layout/MainLayout";
import Badge from "../../components/ui/Badge";
import Spinner from "../../components/ui/Spinner";
import { getProjectsAPI, createProjectAPI, deleteProjectAPI } from "../../api/projectAPI";
import { getClientsAPI } from "../../api/clientAPI";
import { validateProject } from "../../utils/validate";
import FormError from "../../components/ui/FormError";

const emptyForm = {
  name: "",
  client_id: "",
  start_date: "",
  end_date: "",
  status: "Planning",
  priority: "Medium",
  description: "",
  budget: "",
  completion_percent: 0,
};

const statusColor = {
  Planning: "purple",
  "In Progress": "blue",
  "On Hold": "orange",
  Completed: "green",
  Cancelled: "red",
};

const priorityColor = {
  Low: "green",
  Medium: "orange",
  High: "red",
};

const Projects = () => {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const { user } = useAuth();
  const roleName = user?.role_name || "Team Member";
  const isSuperAdmin = roleName === "Super Admin";
  const isProjectHead = roleName === "Project Head";

  const handleEditProject = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await deleteProjectAPI(projectId);
      setSuccess("Project deleted successfully.");
      fetchProjects();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete project.");
    }
  };

  const fetchProjects = () => {
    setLoading(true);
    getProjectsAPI()
      .then((res) => {
        if (Array.isArray(res.data)) {
          setProjects(res.data);
          return;
        }

        if (res.data && Array.isArray(res.data.projects)) {
          setProjects(res.data.projects);
          return;
        }

        console.error("Projects API response format error", res.data);
        setError("Failed to load projects: unexpected response format.");
      })
      .catch((err) => {
        console.error("Failed to load projects", err?.response || err);
        const serverMessage = err?.response?.data?.message || err?.message || "Failed to load projects.";
        setError(`Failed to load projects: ${serverMessage}`);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
    getClientsAPI()
      .then((res) => setClients(res.data))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validateProject(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSaving(true);
    setError("");

    try {
      await createProjectAPI(form);
      setSuccess("Project created successfully.");
      setForm(emptyForm);
      setShowForm(false);
      fetchProjects();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project.");
    } finally {
      setSaving(false);
    }
  };

  const filtered = projects.filter(
    (p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.company_name?.toLowerCase().includes(search.toLowerCase()) ||
      p.status?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      {/* Header */}
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Projects</h2>
          <p style={s.sub}>Manage all your projects</p>
        </div>
        <button style={s.addBtn} onClick={() => setShowForm(!showForm)}>
          {showForm ? "✕ Cancel" : "+ New Project"}
        </button>
      </div>

      {/* Alerts */}
      {error && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      {/* Create Form */}
      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>New Project</h3>
          <form onSubmit={handleSubmit}>
            <div style={s.formGrid}>
              <div style={s.field}>
                <label style={s.label}>Project Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Website Redesign"
                  style={{
                    ...s.input,
                    borderColor: errors.name ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.name} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Client</label>
                <select
                  name="client_id"
                  value={form.client_id}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    borderColor: errors.client_id ? "#f2546a" : undefined,
                  }}
                >
                  <option value="">Select Client</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.company_name}
                    </option>
                  ))}
                </select>
                <FormError message={errors.client_id} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Start Date</label>
                <input
                  type="date"
                  name="start_date"
                  value={form.start_date}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    borderColor: errors.start_date ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.start_date} />
              </div>

              <div style={s.field}>
                <label style={s.label}>End Date</label>
                <input
                  type="date"
                  name="end_date"
                  value={form.end_date}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    borderColor: errors.end_date ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.end_date} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    borderColor: errors.status ? "#f2546a" : undefined,
                  }}
                >
                  <option>Planning</option>
                  <option>In Progress</option>
                  <option>On Hold</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
                <FormError message={errors.status} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Priority</label>
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    borderColor: errors.priority ? "#f2546a" : undefined,
                  }}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
                <FormError message={errors.priority} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Budget (₹)</label>
                <input
                  type="number"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  placeholder="50000"
                  style={{
                    ...s.input,
                    borderColor: errors.budget ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.budget} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Completion %</label>
                <input
                  type="number"
                  name="completion_percent"
                  value={form.completion_percent}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  style={{
                    ...s.input,
                    borderColor: errors.completion_percent ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.completion_percent} />
              </div>

              <div style={{ ...s.field, gridColumn: "1 / -1" }}>
                <label style={s.label}>Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Project description..."
                  rows={3}
                  style={{
                    ...s.input,
                    resize: "vertical",
                    borderColor: errors.description ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.description} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button type="submit" disabled={saving} style={s.submitBtn}>
                {saving ? "Creating..." : "Create Project"}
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

      {/* Search */}
      <div style={s.searchWrap}>
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={s.searchInput}
        />
        {search && (
          <span
            onClick={() => setSearch("")}
            style={{ cursor: "pointer", color: "var(--text-muted)" }}
          >
            ✕
          </span>
        )}
      </div>

      {/* Projects Grid */}
      {loading ? (
        <Spinner />
      ) : (
        <>
          {filtered.length === 0 ? (
            <div style={s.empty}>
              <div style={s.emptyIcon}>◈</div>
              <div>No projects found</div>
            </div>
          ) : (
            <div style={s.projectGrid}>
              {filtered.map((p) => (
                <div
                  key={p.id}
                  style={s.projectCard}
                  onClick={() => navigate(`/projects/${p.id}`)}
                >
                  <div style={s.cardHeader}>
                    <div style={s.cardTitle}>{p.name}</div>
                    <Badge
                      label={p.priority || "Medium"}
                      color={priorityColor[p.priority] || "orange"}
                    />
                  </div>

                  <div style={s.cardMeta}>
                    <span style={s.metaLabel}>Client</span>
                    <span style={s.metaValue}>{p.company_name || "—"}</span>
                  </div>

                  <div style={s.cardMeta}>
                    <span style={s.metaLabel}>Timeline</span>
                    <span style={s.metaValue}>
                      {p.start_date?.slice(0, 10) || "—"} →{" "}
                      {p.end_date?.slice(0, 10) || "—"}
                    </span>
                  </div>

                  <div style={s.cardMeta}>
                    <span style={s.metaLabel}>Budget</span>
                    <span style={s.metaValue}>
                      ₹{Number(p.budget || 0).toLocaleString()}
                    </span>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <div style={s.progressHeader}>
                      <span style={s.metaLabel}>Progress</span>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: "var(--text-primary)",
                        }}
                      >
                        {p.completion_percent || 0}%
                      </span>
                    </div>
                    <div style={s.progressBg}>
                      <div
                        style={{
                          ...s.progressFill,
                          width: `${p.completion_percent || 0}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div style={s.cardFooter}>
                    <Badge
                      label={p.status}
                      color={statusColor[p.status] || "muted"}
                    />
                    <span style={s.viewBtn}>View Details →</span>
                    {(isSuperAdmin || isProjectHead) && (
                      <div style={s.projectActions}>
                        <button
                          style={s.actionBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditProject(p.id);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          style={{ ...s.actionBtn, marginLeft: 8, background: "#f2546a" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteProject(p.id);
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={s.countLabel}>
            Showing {filtered.length} of {projects.length} projects
          </div>
        </>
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
    gridTemplateColumns: "1fr 1fr",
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
  searchWrap: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: "10px 16px",
    marginBottom: 20,
    width: 320,
  },
  searchInput: {
    background: "none",
    border: "none",
    outline: "none",
    color: "var(--text-primary)",
    fontSize: 13,
    flex: 1,
  },
  projectGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
  },
  projectCard: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: 20,
    cursor: "pointer",
    transition: "var(--transition)",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  cardHeader: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
  },
  cardTitle: {
    fontFamily: "'Syne',sans-serif",
    fontSize: 15,
    fontWeight: 700,
    color: "var(--text-primary)",
    flex: 1,
  },
  cardMeta: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metaLabel: {
    fontSize: 11,
    color: "var(--text-muted)",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  metaValue: {
    fontSize: 12,
    color: "var(--text-secondary)",
    fontWeight: 500,
  },
  progressHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  progressBg: {
    height: 6,
    background: "var(--bg-secondary)",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg,#4f8ef7,#9b72f7)",
    borderRadius: 10,
    transition: "width 0.8s ease",
  },
  cardFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
    paddingTop: 12,
    borderTop: "1px solid var(--border)",
  },
  viewBtn: {
    fontSize: 12,
    color: "var(--accent-blue)",
    fontWeight: 600,
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    color: "var(--text-muted)",
    fontSize: 14,
    padding: 60,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  projectActions: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginLeft: "auto",
  },
  actionBtn: {
    background: "#4f8ef7",
    border: "none",
    borderRadius: 6,
    color: "white",
    padding: "5px 10px",
    cursor: "pointer",
    fontSize: 12,
  },
  countLabel: {
    fontSize: 12,
    color: "var(--text-muted)",
    marginTop: 16,
  },
};

export default Projects;
