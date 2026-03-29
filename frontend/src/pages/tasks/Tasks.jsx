import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import Badge from "../../components/ui/Badge";
import Spinner from "../../components/ui/Spinner";
import { getTasksAPI, createTaskAPI, updateTaskStatusAPI } from "../../api/taskAPI";
import { getProjectsAPI } from "../../api/projectAPI";
import { validateTask } from "../../utils/validate";
import FormError from "../../components/ui/FormError";

const statusColumns = ["Pending", "In Progress", "Testing", "Completed"];

const statusColor = {
  Pending: "muted",
  "In Progress": "blue",
  Testing: "orange",
  Completed: "green",
};

const priorityColor = {
  Low: "green",
  Medium: "orange",
  High: "red",
};

const emptyForm = {
  project_id: "",
  task_name: "",
  description: "",
  assigned_to: "",
  start_date: "",
  due_date: "",
  priority: "Medium",
  status: "Pending",
};

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [selProject, setSelProject] = useState("");
  const [view, setView] = useState("kanban"); // kanban | list

  // Load projects on mount
  useEffect(() => {
    getProjectsAPI()
      .then((res) => setProjects(res.data))
      .catch(() => {});
  }, []);

  // Load tasks when project changes
  useEffect(() => {
    if (!selProject) {
      setTasks([]);
      return;
    }
    setLoading(true);
    getTasksAPI(selProject)
      .then((res) => setTasks(res.data))
      .catch(() => setError("Failed to load tasks."))
      .finally(() => setLoading(false));
  }, [selProject]);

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

    const errs = validateTask(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSaving(true);
    setError("");

    try {
      await createTaskAPI(form);
      setSuccess("Task created successfully.");
      setForm(emptyForm);
      setShowForm(false);

      if (selProject) {
        const res = await getTasksAPI(selProject);
        setTasks(res.data);
      }

      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      await updateTaskStatusAPI(taskId, { status });
      setTasks(tasks.map((t) => (t.id === taskId ? { ...t, status } : t)));
    } catch {
      setError("Failed to update task status.");
    }
  };

  const tasksByStatus = (status) => tasks.filter((t) => t.status === status);

  return (
    <MainLayout>
      {/* Header */}
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Tasks</h2>
          <p style={s.sub}>Manage and track all tasks</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {/* View Toggle */}
          <div style={s.viewToggle}>
            <button
              type="button"
              style={{ ...s.toggleBtn, ...(view === "kanban" ? s.toggleActive : {}) }}
              onClick={() => setView("kanban")}
            >
              ⊞ Kanban
            </button>
            <button
              type="button"
              style={{ ...s.toggleBtn, ...(view === "list" ? s.toggleActive : {}) }}
              onClick={() => setView("list")}
            >
              ☰ List
            </button>
          </div>
          <button type="button" style={s.addBtn} onClick={() => setShowForm(!showForm)}>
            {showForm ? "✕ Cancel" : "+ Add Task"}
          </button>
        </div>
      </div>

      {/* Alerts */}
      {error && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      {/* Project Selector */}
      <div style={s.projectSelector}>
        <label style={s.label}>Select Project to view tasks:</label>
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
      </div>

      {/* Create Task Form */}
      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>New Task</h3>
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
                    borderColor: errors.project_id ? "#f2546a" : undefined,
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
                <label style={s.label}>Task Name *</label>
                <input
                  name="task_name"
                  value={form.task_name}
                  onChange={handleChange}
                  required
                  placeholder="Design login page"
                  style={{
                    ...s.input,
                    borderColor: errors.task_name ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.task_name} />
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
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Testing</option>
                  <option>Completed</option>
                </select>
                <FormError message={errors.status} />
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
                <label style={s.label}>Due Date</label>
                <input
                  type="date"
                  name="due_date"
                  value={form.due_date}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    borderColor: errors.due_date ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.due_date} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Assigned To (User ID)</label>
                <input
                  type="number"
                  name="assigned_to"
                  value={form.assigned_to}
                  onChange={handleChange}
                  placeholder="User ID"
                  style={{
                    ...s.input,
                    borderColor: errors.assigned_to ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.assigned_to} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Description</label>
                <input
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Task description"
                  style={{
                    ...s.input,
                    borderColor: errors.description ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.description} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button type="submit" disabled={saving} style={s.submitBtn}>
                {saving ? "Creating..." : "Create Task"}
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

      {/* No Project Selected */}
      {!selProject && !showForm && (
        <div style={s.empty}>
          <div style={s.emptyIcon}>✓</div>
          <div>Select a project above to view its tasks</div>
        </div>
      )}

      {/* Loading */}
      {loading && <Spinner />}

      {/* Kanban View */}
      {selProject && !loading && view === "kanban" && (
        <div style={s.kanban}>
          {statusColumns.map((status) => (
            <div key={status} style={s.kanbanCol}>
              <div style={s.kanbanHeader}>
                <span style={s.kanbanTitle}>{status}</span>
                <span style={s.kanbanCount}>{tasksByStatus(status).length}</span>
              </div>
              <div style={s.kanbanCards}>
                {tasksByStatus(status).length === 0 ? (
                  <div style={s.emptyCol}>No tasks</div>
                ) : (
                  tasksByStatus(status).map((t) => (
                    <div key={t.id} style={s.kanbanCard}>
                      <div style={s.kanbanCardTitle}>{t.task_name}</div>
                      {t.description && <div style={s.kanbanCardDesc}>{t.description}</div>}
                      <div style={s.kanbanCardMeta}>
                        <Badge
                          label={t.priority}
                          color={priorityColor[t.priority] || "muted"}
                        />
                        {t.due_date && (
                          <span style={s.dueDate}>📅 {t.due_date?.slice(0, 10)}</span>
                        )}
                      </div>
                      {t.assigned_user_name && (
                        <div style={s.assignee}>👤 {t.assigned_user_name}</div>
                      )}
                      <select
                        value={t.status}
                        onChange={(e) => handleStatusChange(t.id, e.target.value)}
                        style={s.statusSelect}
                      >
                        {statusColumns.map((st) => (
                          <option key={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {selProject && !loading && view === "list" && (
        <div style={s.tableCard}>
          <table style={s.table}>
            <thead>
              <tr>
                {["#", "Task", "Priority", "Status", "Assigned To", "Due Date", "Action"].map(
                  (h) => (
                    <th key={h} style={s.th}>
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      ...s.td,
                      textAlign: "center",
                      padding: 40,
                      color: "var(--text-muted)",
                    }}
                  >
                    No tasks found for this project
                  </td>
                </tr>
              ) : (
                tasks.map((t, i) => (
                  <tr key={t.id} style={s.tr}>
                    <td style={s.td}>{i + 1}</td>
                    <td style={{ ...s.td, color: "var(--text-primary)", fontWeight: 500 }}>
                      {t.task_name}
                    </td>
                    <td style={s.td}>
                      <Badge
                        label={t.priority}
                        color={priorityColor[t.priority] || "muted"}
                      />
                    </td>
                    <td style={s.td}>
                      <Badge label={t.status} color={statusColor[t.status] || "muted"} />
                    </td>
                    <td style={s.td}>{t.assigned_user_name || "—"}</td>
                    <td style={s.td}>{t.due_date?.slice(0, 10) || "—"}</td>
                    <td style={s.td}>
                      <select
                        value={t.status}
                        onChange={(e) => handleStatusChange(t.id, e.target.value)}
                        style={s.statusSelect}
                      >
                        {statusColumns.map((st) => (
                          <option key={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <div style={s.tableFooter}>
            {tasks.length} task{tasks.length !== 1 ? "s" : ""} total
          </div>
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
  viewToggle: {
    display: "flex",
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    overflow: "hidden",
  },
  toggleBtn: {
    background: "none",
    border: "none",
    padding: "8px 16px",
    color: "var(--text-muted)",
    fontSize: 13,
    cursor: "pointer",
  },
  toggleActive: {
    background: "var(--accent-blue)",
    color: "white",
    fontWeight: 600,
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
  kanban: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: 16,
  },
  kanbanCol: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: 16,
    minHeight: 400,
  },
  kanbanHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
    paddingBottom: 12,
    borderBottom: "1px solid var(--border)",
  },
  kanbanTitle: {
    fontFamily: "'Syne',sans-serif",
    fontSize: 13,
    fontWeight: 700,
  },
  kanbanCount: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: 20,
    padding: "2px 8px",
    fontSize: 11,
    fontWeight: 700,
    color: "var(--text-muted)",
  },
  kanbanCards: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  kanbanCard: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  kanbanCardTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: "var(--text-primary)",
  },
  kanbanCardDesc: {
    fontSize: 11,
    color: "var(--text-muted)",
    lineHeight: 1.5,
  },
  kanbanCardMeta: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dueDate: {
    fontSize: 11,
    color: "var(--text-muted)",
  },
  assignee: {
    fontSize: 11,
    color: "var(--text-secondary)",
  },
  statusSelect: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: 6,
    padding: "4px 8px",
    color: "var(--text-secondary)",
    fontSize: 11,
    cursor: "pointer",
    outline: "none",
    width: "100%",
  },
  emptyCol: {
    fontSize: 12,
    color: "var(--text-muted)",
    textAlign: "center",
    padding: "20px 0",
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
  tableFooter: {
    padding: "12px 16px",
    fontSize: 12,
    color: "var(--text-muted)",
    borderTop: "1px solid var(--border)",
    background: "var(--bg-secondary)",
  },
};

export default Tasks;