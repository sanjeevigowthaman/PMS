import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import Spinner from "../../components/ui/Spinner";
import Badge from "../../components/ui/Badge";
import FormError from "../../components/ui/FormError";
import { createCostAPI, deleteCostAPI } from "../../api/costingAPI";
import { getProjectsAPI } from "../../api/projectAPI";
import API from "../../api/axios";
import { validateCost } from "../../utils/validate";

const emptyForm = {
  project_id: "",
  cost_type: "Labour",
  amount: "",
  description: "",
  date: "",
};

const typeColor = {
  Labour: "blue",
  Material: "orange",
  Other: "purple",
};

const Costing = () => {
  const [costs, setCosts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [budgetAnalysis, setBudgetAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [selProject, setSelProject] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getProjectsAPI()
      .then((res) => setProjects(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!selProject) {
      setCosts([]);
      return;
    }

    setLoading(true);
    API.get(`/costing/project/${selProject}`)
      .then((res) => {
        setCosts(res.data?.costs || []);
        setBudgetAnalysis(res.data?.budgetAnalysis || null);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load costing data.");
        setCosts([]);
        setBudgetAnalysis(null);
      })
      .finally(() => setLoading(false));
  }, [selProject]);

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

    const errs = validateCost(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSaving(true);
    setError("");

    try {
      // Use selProject if form.project_id is empty
      const projectId = form.project_id || selProject;
      
      await createCostAPI({
        project_id: projectId,
        cost_type: form.cost_type,
        amount: form.amount,
        description: form.description,
        date: form.date,
      });

      setSuccess("Cost added successfully.");
      setForm(emptyForm);
      setShowForm(false);

      // Refresh costs list
      if (projectId) {
        const res = await API.get(`/costing/project/${projectId}`);
        setCosts(res.data?.costs || []);
        setBudgetAnalysis(res.data?.budgetAnalysis || null);
      }

      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add cost.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this cost entry?")) return;

    try {
      await deleteCostAPI(id);
      setCosts(costs.filter((c) => c.id !== id));
      setSuccess("Cost deleted.");
      setTimeout(() => setSuccess(""), 3000);
    } catch {
      setError("Failed to delete cost.");
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setForm(emptyForm);
    setErrors({});
    setError("");
  };

  const handleShowForm = () => {
    if (selProject) {
      // If a project is selected, pre-fill the form
      setForm({ ...emptyForm, project_id: selProject.toString() });
    }
    setShowForm(true);
  };

  const total = (Array.isArray(costs) ? costs : []).reduce((sum, c) => sum + parseFloat(c.amount || 0), 0);

  // Filter costs based on search
  const filtered = (Array.isArray(costs) ? costs : []).filter(
    (c) =>
      c.cost_type?.toLowerCase().includes(search.toLowerCase()) ||
      c.description?.toLowerCase().includes(search.toLowerCase()) ||
      c.amount?.toString().includes(search)
  );

  return (
    <MainLayout>
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Costing</h2>
          <p style={s.sub}>Track project costs and expenses</p>
        </div>
        <button
          style={s.addBtn}
          onClick={() => {
            if (showForm) {
              handleCancel();
            } else {
              handleShowForm();
            }
          }}
        >
          {showForm ? "✕ Cancel" : "+ Add Cost"}
        </button>
      </div>

      {error && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>Add Cost Entry</h3>
          <form onSubmit={handleSubmit}>
            <div style={s.formGrid}>
              <div style={s.field}>
                <label style={s.label}>Project *</label>
                <select
                  name="project_id"
                  value={form.project_id}
                  onChange={handleChange}
                  required
                  style={{
                    ...s.input,
                    border: errors.project_id
                      ? "1px solid var(--accent-red)"
                      : s.input.border,
                  }}
                >
                  <option value="">Select Project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <FormError message={errors.project_id} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Cost Type *</label>
                <select
                  name="cost_type"
                  value={form.cost_type}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    border: errors.cost_type
                      ? "1px solid var(--accent-red)"
                      : s.input.border,
                  }}
                >
                  <option>Labour</option>
                  <option>Material</option>
                  <option>Other</option>
                </select>
                <FormError message={errors.cost_type} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Amount (₹) *</label>
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  required
                  placeholder="5000"
                  style={{
                    ...s.input,
                    border: errors.amount
                      ? "1px solid var(--accent-red)"
                      : s.input.border,
                  }}
                />
                <FormError message={errors.amount} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  style={{
                    ...s.input,
                    border: errors.date
                      ? "1px solid var(--accent-red)"
                      : s.input.border,
                  }}
                />
                <FormError message={errors.date} />
              </div>

              <div style={{ ...s.field, gridColumn: "1 / -1" }}>
                <label style={s.label}>Description</label>
                <input
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Cost description"
                  style={{
                    ...s.input,
                    border: errors.description
                      ? "1px solid var(--accent-red)"
                      : s.input.border,
                  }}
                />
                <FormError message={errors.description} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button type="submit" disabled={saving} style={s.submitBtn}>
                {saving ? "Saving..." : "Add Cost"}
              </button>
              <button type="button" onClick={handleCancel} style={s.cancelBtn}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={s.projectSelector}>
        <label style={s.label}>Select Project:</label>
        <select
          value={selProject}
          onChange={(e) => setSelProject(e.target.value)}
          style={s.select}
        >
          <option value="">— Select a Project —</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        {costs.length > 0 && (
          <div style={s.totalBadge}>Total: ₹{total.toLocaleString()}</div>
        )}
      </div>

      {budgetAnalysis && (
        <div style={s.analysisCard}>
          <h3 style={s.analysisTitle}>Budget vs Actual</h3>
          <table style={s.analysisTable}>
            <thead>
              <tr>
                <th style={s.th}>Budget</th>
                <th style={s.th}>Actual Cost</th>
                <th style={s.th}>Variance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={s.td}>₹{Number(budgetAnalysis.budget || 0).toLocaleString()}</td>
                <td style={s.td}>₹{Number(budgetAnalysis.actual_cost || 0).toLocaleString()}</td>
                <td style={{ ...s.td, color: budgetAnalysis.variance < 0 ? "#f2546a" : "#22d3a5" }}>
                  ₹{Number(budgetAnalysis.variance || 0).toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Search (visible when project is selected) */}
      {selProject && (
        <div style={s.searchWrap}>
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search costs..."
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
      )}

      {loading ? (
        <Spinner />
      ) : (
        <div style={s.tableCard}>
          <table style={s.table}>
            <thead>
              <tr>
                {["#", "Type", "Amount", "Description", "Date", "Action"].map((h) => (
                  <th key={h} style={s.th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id} style={s.tr}>
                  <td style={s.td}>{i + 1}</td>
                  <td style={s.td}>
                    <Badge label={c.cost_type} color={typeColor[c.cost_type] || "muted"} />
                  </td>
                  <td style={{ ...s.td, color: "var(--text-primary)", fontWeight: 600 }}>
                    ₹{Number(c.amount).toLocaleString()}
                  </td>
                  <td style={s.td}>{c.description || "—"}</td>
                  <td style={s.td}>{c.date?.slice(0, 10)}</td>
                  <td style={s.td}>
                    <button onClick={() => handleDelete(c.id)} style={s.deleteBtn}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      ...s.td,
                      textAlign: "center",
                      padding: 40,
                      color: "var(--text-muted)",
                    }}
                  >
                    {search ? "No costs matched your search" : selProject ? "No costing data available" : "Select a project to view costs"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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
  projectSelector: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: "12px 16px",
  },
  analysisCard: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: 16,
    marginBottom: 16,
  },
  analysisTitle: {
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 8,
  },
  select: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: "8px 12px",
    color: "var(--text-primary)",
    fontSize: 13,
    outline: "none",
    minWidth: 220,
  },
  totalBadge: {
    marginLeft: "auto",
    background: "#22d3a520",
    border: "1px solid #22d3a540",
    borderRadius: 8,
    padding: "6px 14px",
    color: "var(--accent-green)",
    fontFamily: "'Syne',sans-serif",
    fontWeight: 700,
    fontSize: 14,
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
  deleteBtn: {
    background: "#f2546a15",
    border: "1px solid #f2546a40",
    borderRadius: 6,
    padding: "5px 12px",
    color: "var(--accent-red)",
    fontSize: 12,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  searchWrap: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: "10px 16px",
    marginBottom: 16,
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
};

export default Costing;