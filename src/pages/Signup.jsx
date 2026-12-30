import React from "react";
import { useNavigate } from "react-router-dom";

import { useTheme } from "../context/ThemeContext";
import styles from "../styles/SignupStyle";

import SignupForm from "../forms/SignupForm";

const Signup = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const signupStyles = styles(colors);

 
  const handleSignup = async (formData, { setSubmitting, setStatus }) => {
    try {
      setStatus("");

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim().toLowerCase(),
            password: formData.password,
            termsAccepted: formData.terms,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      localStorage.setItem(
        "signupEmail",
        formData.email.trim().toLowerCase()
      );

      alert(data.message || "Signup Successful!");
      navigate("/login");

    } catch (error) {
      // Agar SignupForm me setStatus nahi hai to alert dikhega
      if (setStatus) {
        setStatus(error.message || "Something went wrong");
      } else {
        alert(error.message || "Something went wrong");
      }
    } finally {
      if (setSubmitting) setSubmitting(false);
    }
  };

  return (
    <div style={signupStyles.signupPage}>
      <div style={signupStyles.signupCard}>
        <h1 style={signupStyles.title}>
          Create your account
        </h1>

        <p style={signupStyles.subtitle}>
          Sign up to access the practice dashboard.
        </p>

        <SignupForm
          signupStyles={signupStyles}
          onSignup={handleSignup}
        />

        <p style={signupStyles.signinText}>
          Already have account?
          <span
            style={signupStyles.signinLink}
            onClick={() => navigate("/login")}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;