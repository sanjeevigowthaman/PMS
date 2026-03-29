import { useEffect, useState }                              from "react";
import MainLayout                                            from "../../components/layout/MainLayout";
import Spinner                                               from "../../components/ui/Spinner";
import { getProjectFilesAPI, uploadFileAPI, deleteFileAPI }  from "../../api/filesAPI";
import { getProjectsAPI }                                    from "../../api/projectAPI";

const Files = () => {

  const [files,      setFiles]      = useState([]);
  const [projects,   setProjects]   = useState([]);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState("");
  const [success,    setSuccess]    = useState("");
  const [selProject, setSelProject] = useState("");
  const [uploading,  setUploading]  = useState(false);
  const [desc,       setDesc]       = useState("");
  const [file,       setFile]       = useState(null);
  const [search,     setSearch]     = useState("");

  useEffect(() => {
    getProjectsAPI().then(res => setProjects(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!selProject) { setFiles([]); return; }
    setLoading(true);
    getProjectFilesAPI(selProject, search)
      .then(res => setFiles(res.data))
      .catch(() => setFiles([]))
      .finally(() => setLoading(false));
  }, [selProject]);

  // Debounced search effect
  useEffect(() => {
    if (!selProject) return;
    
    const timer = setTimeout(() => {
      setLoading(true);
      getProjectFilesAPI(selProject, search)
        .then(res => setFiles(res.data))
        .catch(() => setFiles([]))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timer);
  }, [search, selProject]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !selProject) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file",        file);
      formData.append("project_id",  selProject);
      formData.append("description", desc);
      await uploadFileAPI(formData);
      setSuccess("File uploaded successfully.");
      setFile(null);
      setDesc("");
      e.target.reset();
      const res = await getProjectFilesAPI(selProject, search);
      setFiles(res.data);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this file?")) return;
    try {
      await deleteFileAPI(id);
      setFiles(files.filter(f => f.id !== id));
      setSuccess("File deleted.");
      setTimeout(() => setSuccess(""), 3000);
    } catch {
      setError("Failed to delete file.");
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return "—";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileIcon = (type) => {
    if (!type) return "📄";
    if (type.includes("pdf"))   return "📕";
    if (type.includes("image")) return "🖼";
    if (type.includes("word") || type.includes("document")) return "📘";
    if (type.includes("sheet") || type.includes("excel"))   return "📗";
    return "📄";
  };

  return (
    <MainLayout>
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Files</h2>
          <p style={s.sub}>Manage project files and uploads</p>
        </div>
      </div>

      {error   && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      <div style={s.topRow}>

        {/* Project Selector */}
        <div style={s.selectorCard}>
          <label style={s.label}>Select Project:</label>
          <select value={selProject} onChange={e => setSelProject(e.target.value)} style={s.select}>
            <option value="">— Select a Project —</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>

        {/* Upload Form */}
        {selProject && (
          <form onSubmit={handleUpload} style={s.uploadCard}>
            <h4 style={s.uploadTitle}>Upload File</h4>
            <div style={s.uploadRow}>
              <input
                type="file"
                onChange={e => setFile(e.target.files[0])}
                required
                style={s.fileInput}
              />
              <input
                type="text"
                placeholder="Description (optional)"
                value={desc}
                onChange={e => setDesc(e.target.value)}
                style={{ ...s.input, flex: 1 }}
              />
              <button type="submit" disabled={uploading} style={s.uploadBtn}>
                {uploading ? "Uploading..." : "⬆ Upload"}
              </button>
            </div>
          </form>
        )}

      </div>

      {/* Search (visible when project is selected) */}
      {selProject && (
        <div style={s.searchWrap}>
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search files..."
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

      {loading ? <Spinner /> : (
        <div style={s.tableCard}>
          <table style={s.table}>
            <thead>
              <tr>
                {["File", "Type", "Size", "Description", "Uploaded By", "Date", "Action"].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {files.map(f => (
                <tr key={f.id} style={s.tr}>
                  <td style={s.td}>
                    <div style={s.fileWrap}>
                      <span style={s.fileIcon}>{getFileIcon(f.file_type)}</span>
                      <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{f.original_name}</span>
                    </div>
                  </td>
                  <td style={s.td}>{f.file_type?.split("/")[1]?.toUpperCase() || "—"}</td>
                  <td style={s.td}>{formatSize(f.file_size)}</td>
                  <td style={s.td}>{f.description || "—"}</td>
                  <td style={s.td}>{f.uploaded_by_name || "—"}</td>
                  <td style={s.td}>{f.created_at?.slice(0, 10)}</td>
                  <td style={s.td}>
                    <button onClick={() => handleDelete(f.id)} style={s.deleteBtn}>Delete</button>
                  </td>
                </tr>
              ))}
              {files.length === 0 && (
                <tr><td colSpan={7} style={{ ...s.td, textAlign: "center", padding: 40, color: "var(--text-muted)" }}>
                  {selProject ? (search ? "No files matched your search" : "No files uploaded yet") : "Select a project to view files"}
                </td></tr>
              )}
            </tbody>
          </table>
          {files.length > 0 && (
            <div style={s.tableFooter}>
              {search
                ? `Found ${files.length} file${files.length !== 1 ? 's' : ''}`
                : `Total files: ${files.length}`
              }
            </div>
          )}
        </div>
      )}
    </MainLayout>
  );
};

const s = {
  searchWrap: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    padding: "12px 16px",
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    border: "none",
    background: "transparent",
    fontSize: 13,
    outline: "none",
  },
  header:      { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 },
  title:       { fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800 },
  sub:         { fontSize: 13, color: "var(--text-muted)", marginTop: 4 },
  errorBox:    { background: "#f2546a15", border: "1px solid #f2546a40", borderRadius: "var(--radius-sm)", padding: "12px 16px", color: "var(--accent-red)", fontSize: 13, marginBottom: 16 },
  successBox:  { background: "#22d3a515", border: "1px solid #22d3a540", borderRadius: "var(--radius-sm)", padding: "12px 16px", color: "var(--accent-green)", fontSize: 13, marginBottom: 16 },
  topRow:      { display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 },
  selectorCard:{ display: "flex", alignItems: "center", gap: 12, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "12px 16px" },
  select:      { background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "8px 12px", color: "var(--text-primary)", fontSize: 13, outline: "none", minWidth: 220 },
  uploadCard:  { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "16px" },
  uploadTitle: { fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 12 },
  uploadRow:   { display: "flex", alignItems: "center", gap: 12 },
  fileInput:   { background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "8px 12px", color: "var(--text-primary)", fontSize: 13, cursor: "pointer" },
  input:       { background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "10px 14px", color: "var(--text-primary)", fontSize: 13, outline: "none" },
  uploadBtn:   { background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", border: "none", borderRadius: "var(--radius-sm)", padding: "10px 20px", color: "white", fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" },
  label:       { fontSize: 12, fontWeight: 600, color: "var(--text-secondary)" },
  tableCard:   { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" },
  table:       { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th:          { textAlign: "left", padding: "12px 16px", fontSize: 11, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--text-muted)", borderBottom: "1px solid var(--border)", background: "var(--bg-secondary)" },
  tr:          { borderBottom: "1px solid var(--border)" },
  td:          { padding: "13px 16px", color: "var(--text-secondary)", verticalAlign: "middle" },
  fileWrap:    { display: "flex", alignItems: "center", gap: 8 },
  fileIcon:    { fontSize: 18 },
  deleteBtn:   { background: "#f2546a15", border: "1px solid #f2546a40", borderRadius: 6, padding: "5px 12px", color: "var(--accent-red)", fontSize: 12, cursor: "pointer" },
  tableFooter: { padding: "12px 16px", fontSize: 12, color: "var(--text-muted)", borderTop: "1px solid var(--border)", background: "var(--bg-secondary)" },
};

export default Files;