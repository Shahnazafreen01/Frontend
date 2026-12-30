
const styles = (colors) => ({
  signupPage: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: colors.palette.background.default,
    padding: "30px 20px",
    fontFamily: colors.typography.fontFamily,
  },

  signupCard: {
    width: "100%",
    maxWidth: "650px",
    padding: "35px",
    background: colors.palette.background.paper,
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    boxSizing: "border-box",
  },

  title: {
    fontSize: "30px",
    fontWeight: 800,
    color: colors.palette.text.primary,
    textAlign: "center",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "14px",
    color: colors.palette.text.secondary,
    textAlign: "center",
    marginBottom: "30px",
  },

  nameRow: {
    display: "flex",
    gap: "15px",
    width: "100%",
  },

  formGroup: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    minWidth: 0,
    marginBottom: "18px",
  },

  label: {
    fontSize: "14px",
    fontWeight: 600,
    color: colors.palette.text.primary,
    marginBottom: "8px",
  },

  input: {
    width: "100%",
    height: "44px",
    padding: "10px 12px",
    border: `1px solid ${colors.palette.border.default}`,
    borderRadius: "8px",
    background: colors.palette.background.paper,
    color: colors.palette.text.primary,
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  },

  error: {
    color: "#dc2626",
    fontSize: "12px",
    marginTop: "5px",
  },

  passwordInfo: {
    fontSize: "12px",
    color: colors.palette.text.secondary,
    marginTop: "-5px",
    marginBottom: "18px",
  },

  termsSection: {
    marginBottom: "20px",
  },

  termsLabel: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    fontSize: "14px",
    color: colors.palette.text.primary,
    cursor: "pointer",
  },

  checkbox: {
    width: "16px",
    height: "16px",
    cursor: "pointer",
    accentColor: colors.palette.primary.main,
  },

  termsError: {
    display: "block",
  },

  createButton: {
    width: "100%",
    height: "46px",
    border: "none",
    borderRadius: "8px",
    background: colors.palette.primary.main,
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "5px",
  },

  signinText: {
    textAlign: "center",
    marginTop: "22px",
    fontSize: "14px",
    color: colors.palette.text.secondary,
  },

  signinLink: {
    marginLeft: "6px",
    color: colors.palette.primary.main,
    fontWeight: 600,
    cursor: "pointer",
  },
});

export default styles;
