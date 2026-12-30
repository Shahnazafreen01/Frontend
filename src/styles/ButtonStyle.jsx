const styles = (theme) => ({
  base: {
    height: theme.button.height,
    padding: theme.button.padding,
    borderRadius: theme.button.radius,

    fontFamily: theme.typography.fontFamily,
    fontSize: theme.typography.button.fontSize,
    fontWeight: theme.typography.button.fontWeight,

    cursor: "pointer",
    boxSizing: "border-box",
    transition: "0.2s",
  },

  primary: {
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.text.white,
    border: "none",
  },

  secondary: {
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    border: `${theme.border.width} ${theme.border.style} ${theme.palette.secondary.main}`,
  },
});

export default styles;