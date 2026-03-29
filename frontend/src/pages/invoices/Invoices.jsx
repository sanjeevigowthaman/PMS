import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import Spinner from "../../components/ui/Spinner";
import {
  getInvoicesAPI,
  createInvoiceAPI,
  updateInvoiceStatusAPI,
  deleteInvoiceAPI,
  getInvoicePDFAPI,
} from "../../api/invoiceAPI";
import { getProjectsAPI } from "../../api/projectAPI";
import { getClientsAPI } from "../../api/clientAPI";
import { validateInvoice } from "../../utils/validate";
import FormError from "../../components/ui/FormError";

const emptyForm = {
  invoice_number: "",
  project_id: "",
  client_id: "",
  amount: "",
  status: "Unpaid",
  issued_date: "",
  due_date: "",
  notes: "",
};

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchInvoices = async () => {
    setLoading(true);
    try {
      const res = await getInvoicesAPI();
      const data = Array.isArray(res.data) ? res.data : [];
      setInvoices(data);
    } catch {
      setError("Failed to load invoices.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
    getProjectsAPI()
      .then((res) => setProjects(Array.isArray(res.data) ? res.data : []))
      .catch(() => {});
    getClientsAPI()
      .then((res) => setClients(Array.isArray(res.data) ? res.data : []))
      .catch(() => {});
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

    const errs = validateInvoice(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSaving(true);
    setError("");

    try {
      await createInvoiceAPI({ ...form });
      setSuccess("Invoice created successfully.");
      setForm(emptyForm);
      setShowForm(false);
      await fetchInvoices();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create invoice.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateInvoiceStatusAPI(id, { status });
      setInvoices((prev) =>
        prev.map((inv) => (inv.id === id ? { ...inv, status } : inv))
      );
      setSuccess("Status updated.");
      setTimeout(() => setSuccess(""), 2000);
    } catch {
      setError("Failed to update status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this invoice?")) return;
    try {
      await deleteInvoiceAPI(id);
      setInvoices((prev) => prev.filter((inv) => inv.id !== id));
      setSuccess("Invoice deleted.");
      setTimeout(() => setSuccess(""), 3000);
    } catch {
      setError("Failed to delete invoice.");
    }
  };

  const handleDownloadPDF = async (id) => {
    try {
      const response = await getInvoicePDFAPI(id);
      const url = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `invoice-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      setSuccess("Invoice PDF downloaded.");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error("PDF download error", err);
      setError(err.response?.data?.message || "Failed to download invoice PDF.");
      setTimeout(() => setError(""), 3000);
    }
  };

  const totalPaid = invoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + parseFloat(i.amount || 0), 0);

  const totalUnpaid = invoices
    .filter((i) => i.status === "Unpaid")
    .reduce((s, i) => s + parseFloat(i.amount || 0), 0);

  return (
    <MainLayout>
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Invoices</h2>
          <p style={s.sub}>Manage client invoices</p>
        </div>
        <button
          style={s.addBtn}
          onClick={() => {
            setShowForm(!showForm);
            setError("");
            if (showForm) {
              setForm(emptyForm);
              setErrors({});
            }
          }}
        >
          {showForm ? "✕ Cancel" : "+ New Invoice"}
        </button>
      </div>

      <div style={s.summaryRow}>
        <div style={s.summaryCard}>
          <div style={s.summaryLabel}>Total Invoices</div>
          <div style={s.summaryValue}>{invoices.length}</div>
        </div>
        <div style={s.summaryCard}>
          <div style={s.summaryLabel}>Total Paid</div>
          <div style={{ ...s.summaryValue, color: "var(--accent-green)" }}>
            ₹{totalPaid.toLocaleString()}
          </div>
        </div>
        <div style={s.summaryCard}>
          <div style={s.summaryLabel}>Total Unpaid</div>
          <div style={{ ...s.summaryValue, color: "var(--accent-orange)" }}>
            ₹{totalUnpaid.toLocaleString()}
          </div>
        </div>
      </div>

      {error && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>New Invoice</h3>
          <form onSubmit={handleSubmit}>
            <div style={s.formGrid}>
              <div style={s.field}>
                <label style={s.label}>Invoice Number *</label>
                <input
                  name="invoice_number"
                  value={form.invoice_number}
                  onChange={handleChange}
                  required
                  placeholder="INV-2026-001"
                  style={{
                    ...s.input,
                    borderColor: errors.invoice_number ? "#f2546a" : "var(--border)",
                  }}
                />
                <FormError message={errors.invoice_number} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Project *</label>
                <select
                  name="project_id"
                  value={form.project_id}
                  onChange={handleChange}
                  required
                  style={{
                    ...s.input,
                    borderColor: errors.project_id ? "#f2546a" : "var(--border)",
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
                <label style={s.label}>Client *</label>
                <select
                  name="client_id"
                  value={form.client_id}
                  onChange={handleChange}
                  required
                  style={{
                    ...s.input,
                    borderColor: errors.client_id ? "#f2546a" : "var(--border)",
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
                <label style={s.label}>Amount (₹) *</label>
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  required
                  placeholder="50000"
                  style={{
                    ...s.input,
                    borderColor: errors.amount ? "#f2546a" : "var(--border)",
                  }}
                />
                <FormError message={errors.amount} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    borderColor: errors.status ? "#f2546a" : "var(--border)",
                  }}
                >
                  <option>Unpaid</option>
                  <option>Paid</option>
                  <option>Overdue</option>
                </select>
                <FormError message={errors.status} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Issued Date *</label>
                <input
                  type="date"
                  name="issued_date"
                  value={form.issued_date}
                  onChange={handleChange}
                  required
                  style={{
                    ...s.input,
                    borderColor: errors.issued_date ? "#f2546a" : "var(--border)",
                  }}
                />
                <FormError message={errors.issued_date} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Due Date *</label>
                <input
                  type="date"
                  name="due_date"
                  value={form.due_date}
                  onChange={handleChange}
                  required
                  style={{
                    ...s.input,
                    borderColor: errors.due_date ? "#f2546a" : "var(--border)",
                  }}
                />
                <FormError message={errors.due_date} />
              </div>

              <div style={s.field}>
                <label style={s.label}>Notes</label>
                <input
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Optional notes"
                  style={{
                    ...s.input,
                    borderColor: errors.notes ? "#f2546a" : "var(--border)",
                  }}
                />
                <FormError message={errors.notes} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button
                type="submit"
                disabled={saving}
                style={{
                  ...s.submitBtn,
                  opacity: saving ? 0.7 : 1,
                }}
              >
                {saving ? "Creating..." : "Create Invoice"}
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
                {["Invoice #", "Project", "Client", "Amount", "Status", "Due Date", "Action"].map(
                  (h) => (
                    <th key={h} style={s.th}>
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {invoices.length === 0 ? (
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
                    No invoices yet
                  </td>
                </tr>
              ) : (
                invoices.map((inv) => (
                  <tr key={inv.id} style={s.tr}>
                    <td style={{ ...s.td, color: "var(--text-primary)", fontWeight: 600 }}>
                      {inv.invoice_number}
                    </td>
                    <td style={s.td}>{inv.project_name || "—"}</td>
                    <td style={s.td}>{inv.company_name || "—"}</td>
                    <td style={{ ...s.td, fontWeight: 600 }}>
                      ₹{Number(inv.amount || 0).toLocaleString()}
                    </td>
                    <td style={s.td}>
                      <select
                        value={inv.status || "Unpaid"}
                        onChange={(e) => handleStatusChange(inv.id, e.target.value)}
                        style={{
                          ...s.statusSelect,
                          color:
                            inv.status === "Paid"
                              ? "var(--accent-green)"
                              : inv.status === "Overdue"
                              ? "var(--accent-red)"
                              : "var(--accent-orange)",
                        }}
                      >
                        <option>Unpaid</option>
                        <option>Paid</option>
                        <option>Overdue</option>
                      </select>
                    </td>
                    <td style={s.td}>{inv.due_date?.slice(0, 10) || "—"}</td>
                    <td style={s.td}>
                      <button onClick={() => handleDownloadPDF(inv.id)} style={s.downloadBtn}>
                        Download PDF
                      </button>
                      <button onClick={() => handleDelete(inv.id)} style={s.deleteBtn}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <div style={s.tableFooter}>
            {invoices.length} invoice{invoices.length !== 1 ? "s" : ""} total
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
  summaryRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 14,
    marginBottom: 20,
  },
  summaryCard: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "16px 20px",
  },
  summaryLabel: {
    fontSize: 11,
    color: "var(--text-muted)",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    marginBottom: 6,
  },
  summaryValue: {
    fontFamily: "'Syne',sans-serif",
    fontSize: 22,
    fontWeight: 800,
    color: "var(--text-primary)",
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
  statusSelect: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: 6,
    padding: "4px 8px",
    fontSize: 12,
    cursor: "pointer",
    outline: "none",
  },
  deleteBtn: {
    background: "#f2546a15",
    border: "1px solid #f2546a40",
    borderRadius: 6,
    padding: "5px 12px",
    color: "var(--accent-red)",
    fontSize: 12,
    cursor: "pointer",
    marginRight: 8,
  },
  downloadBtn: {
    background: "#4f8ef71a",
    border: "1px solid #4f8ef740",
    borderRadius: 6,
    padding: "5px 12px",
    color: "#3f7ce6",
    fontSize: 12,
    cursor: "pointer",
    marginRight: 8,
  },
  tableFooter: {
    padding: "12px 16px",
    fontSize: 12,
    color: "var(--text-muted)",
    borderTop: "1px solid var(--border)",
    background: "var(--bg-secondary)",
  },
};

export default Invoices;