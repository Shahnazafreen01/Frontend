import * as Yup from "yup";

import {
  nameValidation,
  emailValidation,
  passwordValidation,
} from "./common/commonValidation";

const signupSchema = Yup.object({
  firstName: nameValidation("First name"),

  lastName: nameValidation("Last name"),

  email: emailValidation(),

  password: passwordValidation(8, true),

  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf(
      [Yup.ref("password")],
      "Passwords do not match"
    ),

  terms: Yup.boolean()
    .oneOf(
      [true],
      "You must agree to the Terms"
    ),
});

export default signupSchema;