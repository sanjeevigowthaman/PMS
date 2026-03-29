const ConfirmDialog = ({ message, onConfirm, onCancel }) => (
  <div style={overlay}>
    <div style={box}>
      <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 18, marginBottom: 10 }}>
        Confirm Action
      </h3>
      <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 24 }}>
        {message}
      </p>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <button onClick={onCancel}  style={cancelBtn}>Cancel</button>
        <button onClick={onConfirm} style={confirmBtn}>Delete</button>
      </div>
    </div>
  </div>
);

const overlay = {
  position:       "fixed", inset: 0,
  background:     "#00000080",
  display:        "flex",
  alignItems:     "center",
  justifyContent: "center",
  zIndex:         1000,
};

const box = {
  background:   "var(--bg-card)",
  border:       "1px solid var(--border)",
  borderRadius: "var(--radius)",
  padding:      "28px",
  width:        "380px",
  boxShadow:    "var(--shadow)",
};

const cancelBtn = {
  padding:      "10px 20px",
  borderRadius: "var(--radius-sm)",
  border:       "1px solid var(--border)",
  background:   "var(--bg-secondary)",
  color:        "var(--text-secondary)",
  fontSize:     13,
  cursor:       "pointer",
};

const confirmBtn = {
  padding:      "10px 20px",
  borderRadius: "var(--radius-sm)",
  border:       "none",
  background:   "var(--accent-red)",
  color:        "white",
  fontSize:     13,
  fontWeight:   600,
  cursor:       "pointer",
};

export default ConfirmDialog;