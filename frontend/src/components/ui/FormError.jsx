const FormError = ({ message }) => {
  if (!message) return null;
  return (
    <span style={{
      fontSize:   11,
      color:      "var(--accent-red)",
      marginTop:  2,
      display:    "block",
    }}>
      ⚠ {message}
    </span>
  );
};

export default FormError;