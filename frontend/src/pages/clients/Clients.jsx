import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import Badge from "../../components/ui/Badge";
import Spinner from "../../components/ui/Spinner";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { getClientsAPI, createClientAPI, updateClientAPI, deleteClientAPI } from "../../api/clientAPI";
import { validateClient } from "../../utils/validate";
import FormError from "../../components/ui/FormError";

const emptyForm = {
  company_name: "",
  contact_person: "",
  email: "",
  phone: "",
};

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchClients = () => {
    setLoading(true);
    getClientsAPI()
      .then((res) => setClients(res.data))
      .catch(() => setError("Failed to load clients."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchClients();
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

    const errs = validateClient(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSaving(true);
    setError("");

    try {
      if (editingId) {
        await updateClientAPI(editingId, form);
        setSuccess("Client updated successfully.");
      } else {
        await createClientAPI(form);
        setSuccess("Client created successfully.");
      }
      setForm(emptyForm);
      setShowForm(false);
      setEditingId(null);
      fetchClients();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || (editingId ? "Failed to update client." : "Failed to create client."));
    } finally {
      setSaving(false);
    }
  };

  const handleEditClick = (client) => {
    setEditingId(client.id);
    setForm({
      company_name: client.company_name,
      contact_person: client.contact_person,
      email: client.email,
      phone: client.phone || "",
    });
    setShowForm(true);
    setErrors({});
    setError("");
  };

  const handleDeleteClick = (client) => {
    setDeleteConfirm(client);
  };

  const handleConfirmDelete = async () => {
    const clientId = deleteConfirm.id;
    try {
      await deleteClientAPI(clientId);
      setSuccess("Client deleted successfully.");
      setDeleteConfirm(null);
      fetchClients();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete client.");
      setDeleteConfirm(null);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setError("");
  };

  const filtered = clients.filter(
    (c) =>
      c.company_name?.toLowerCase().includes(search.toLowerCase()) ||
      c.contact_person?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      {/* Header */}
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Clients</h2>
          <p style={s.sub}>Manage all your clients</p>
        </div>
        <button style={s.addBtn} onClick={() => setShowForm(!showForm)}>
          {showForm ? "✕ Cancel" : "+ Add Client"}
        </button>
      </div>

      {/* Alerts */}
      {error && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      {/* Add Client Form */}
      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>{editingId ? "Edit Client" : "New Client"}</h3>
          <form onSubmit={handleSubmit} style={s.form}>
            <div style={s.formGrid}>
              <div style={s.field}>
                <label style={s.label}>Company Name *</label>
                <input
                  name="company_name"
                  value={form.company_name}
                  onChange={handleChange}
                  required
                  placeholder="Tech Corp"
                  style={{
                    ...s.input,
                    borderColor: errors.company_name ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.company_name} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Contact Person *</label>
                <input
                  name="contact_person"
                  value={form.contact_person}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  style={{
                    ...s.input,
                    borderColor: errors.contact_person ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.contact_person} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@techcorp.com"
                  style={{
                    ...s.input,
                    borderColor: errors.email ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.email} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Phone</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  style={{
                    ...s.input,
                    borderColor: errors.phone ? "#f2546a" : undefined,
                  }}
                />
                <FormError message={errors.phone} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button type="submit" disabled={saving} style={s.submitBtn}>
                {saving ? (editingId ? "Updating..." : "Saving...") : (editingId ? "Update Client" : "Create Client")}
              </button>
              <button
                type="button"
                onClick={handleCancel}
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
          placeholder="Search clients..."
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

      {/* Table */}
      {loading ? (
        <Spinner />
      ) : (
        <div style={s.tableCard}>
          <table style={s.table}>
            <thead>
              <tr>
                {["#", "Company", "Contact Person", "Email", "Phone", "Status", "Actions"].map(
                  (h) => (
                    <th key={h} style={s.th}>
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id} style={s.tr}>
                  <td style={s.td}>{i + 1}</td>
                  <td
                    style={{
                      ...s.td,
                      color: "var(--text-primary)",
                      fontWeight: 600,
                    }}
                  >
                    <div style={s.companyWrap}>
                      <div style={s.companyAvatar}>
                        {c.company_name?.slice(0, 2).toUpperCase()}
                      </div>
                      {c.company_name}
                    </div>
                  </td>
                  <td style={s.td}>{c.contact_person}</td>
                  <td style={s.td}>{c.email}</td>
                  <td style={s.td}>{c.phone || "—"}</td>
                  <td style={s.td}>
                    <Badge label="Active" color="green" />
                  </td>
                  <td style={s.td}>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        onClick={() => handleEditClick(c)}
                        style={s.actionBtn}
                        title="Edit"
                      >
                        ✎ Edit
                      </button>
                      <button
                        onClick={() => handleDeleteClick(c)}
                        style={{ ...s.actionBtn, color: "#f2546a" }}
                        title="Delete"
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ ...s.td, textAlign: "center", padding: 40 }}>
                    <div style={s.empty}>
                      <div style={s.emptyIcon}>◉</div>
                      <div>No clients found</div>
                      {search && (
                        <div style={{ fontSize: 12, marginTop: 4 }}>
                          Try a different search term
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div style={s.tableFooter}>
            Showing {filtered.length} of {clients.length} clients
          </div>
        </div>
      )}

      {deleteConfirm && (
        <ConfirmDialog
          title="Delete Client"
          message={`Are you sure you want to delete "${deleteConfirm.company_name}"? This action cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteConfirm(null)}
        />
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
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 0,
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
    transition: "var(--transition)",
    cursor: "pointer",
  },
  td: {
    padding: "14px 16px",
    color: "var(--text-secondary)",
    verticalAlign: "middle",
  },
  companyWrap: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  companyAvatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: "linear-gradient(135deg,#4f8ef720,#9b72f720)",
    border: "1px solid #4f8ef730",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 700,
    color: "var(--accent-blue)",
    flexShrink: 0,
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    color: "var(--text-muted)",
    fontSize: 14,
  },
  emptyIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  tableFooter: {
    padding: "12px 16px",
    fontSize: 12,
    color: "var(--text-muted)",
    borderTop: "1px solid var(--border)",
    background: "var(--bg-secondary)",
  },
  actionBtn: {
    background: "none",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: "6px 12px",
    color: "#4f8ef7",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    transition: "var(--transition)",
  },
};

export default Clients;