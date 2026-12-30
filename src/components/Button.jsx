import React from "react";
import { useTheme } from "../context/ThemeContext";
import styles from "../Theme/ButtonStyle";
export default function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
}) {
  const { colors } = useTheme();
  const buttonStyle = styles(colors);

  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        ...buttonStyle.base,        ...(variant === "primary"
          ? buttonStyle.primary
          : buttonStyle.secondary),
      }}
    >
      {children}
    </button>
  );
}