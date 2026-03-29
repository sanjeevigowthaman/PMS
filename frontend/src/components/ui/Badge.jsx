const colors = {
  blue:   { bg: "#4f8ef720", color: "#4f8ef7" },
  green:  { bg: "#22d3a520", color: "#22d3a5" },
  orange: { bg: "#f59e3f20", color: "#f59e3f" },
  red:    { bg: "#f2546a20", color: "#f2546a" },
  purple: { bg: "#9b72f720", color: "#9b72f7" },
  muted:  { bg: "#ffffff0a", color: "#8b90a7" },
};

const Badge = ({ label, color = "blue" }) => {
  const c = colors[color] || colors.blue;
  return (
    <span style={{
      display:      "inline-flex",
      alignItems:   "center",
      padding:      "3px 10px",
      borderRadius: "6px",
      fontSize:     "11px",
      fontWeight:   "600",
      background:   c.bg,
      color:        c.color,
      whiteSpace:   "nowrap",
    }}>
      {label}
    </span>
  );
};

export default Badge;