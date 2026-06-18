export default function Button({ children, variant = "primary", size = "md", onClick, disabled, type = "button", style = {} }) {
  const base = {
    fontFamily: "'Inter', sans-serif", fontWeight: 600, border: "none",
    cursor: disabled ? "not-allowed" : "pointer", borderRadius: 10,
    transition: "all 0.22s cubic-bezier(.4,0,.2,1)", display: "inline-flex",
    alignItems: "center", justifyContent: "center", gap: 8, outline: "none",
    opacity: disabled ? 0.55 : 1, letterSpacing: 0.2,
    ...style,
  };

  const sizes = {
    sm: { padding: "8px 18px", fontSize: 13 },
    md: { padding: "12px 28px", fontSize: 15 },
    lg: { padding: "15px 36px", fontSize: 17 },
  };

  const variants = {
    primary: {
      background: "linear-gradient(135deg, #bc6f28 0%, #d4831a 100%)",
      color: "#fff",
      boxShadow: "0 4px 18px rgba(188,111,40,0.35)",
    },
    secondary: {
      background: "transparent",
      color: "#bc6f28",
      border: "2px solid #bc6f28",
      boxShadow: "none",
    },
    ghost: {
      background: "rgba(188,111,40,0.10)",
      color: "#bc6f28",
      boxShadow: "none",
    },
    olive: {
      background: "linear-gradient(135deg, #6b7a2e 0%, #7a8c3a 100%)",
      color: "#fff",
      boxShadow: "0 4px 18px rgba(107,122,46,0.30)",
    },
  };

  const hoverMap = {
    primary: { transform: "translateY(-2px)", boxShadow: "0 8px 28px rgba(188,111,40,0.45)" },
    secondary: { background: "rgba(188,111,40,0.08)" },
    ghost: { background: "rgba(188,111,40,0.18)" },
    olive: { transform: "translateY(-2px)", boxShadow: "0 8px 28px rgba(107,122,46,0.40)" },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant] }}
      onMouseEnter={e => !disabled && Object.assign(e.currentTarget.style, hoverMap[variant])}
      onMouseLeave={e => !disabled && Object.assign(e.currentTarget.style, variants[variant])}
    >
      {children}
    </button>
  );
}