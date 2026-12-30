
import React from "react";


import { registerUser } from "../services/api";

const Signup = () => {
 

  const handleSignup = async (formData, { setSubmitting, setStatus }) => {
    try {
      setStatus("");

      const userData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        termsAccepted: formData.terms,
      };

      const data = await registerUser(userData);

      localStorage.setItem("signupEmail", userData.email);

      alert(data.message || "Signup Successful!");

      // navigate("/login");

    } catch (error) {
      setStatus(error.message || "Something went wrong");

    } finally {
      setSubmitting(false);
    }
  };

  return (
   
  <h1>
    test
  </h1>);
};

export default Signup;
