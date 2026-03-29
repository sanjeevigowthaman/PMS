const Spinner = ({ size = 32 }) => (
  <div style={{
    display:        "flex",
    alignItems:     "center",
    justifyContent: "center",
    padding:        "40px",
  }}>
    <div style={{
      width:        size,
      height:       size,
      border:       "3px solid #ffffff10",
      borderTop:    "3px solid #4f8ef7",
      borderRadius: "50%",
      animation:    "spin 0.8s linear infinite",
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export default Spinner;