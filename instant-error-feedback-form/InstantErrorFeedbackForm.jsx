import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

function InstantErrorFeedbackForm() {
  const [showPassword, setShowPassword] = useState(false);

  const schema = Yup.object({
    name: Yup.string()
      .min(3, "Minimum 3 characters required")
      .required("Name is required"),

    email: Yup.string()
      .email("Enter valid email")
      .required("Email is required"),

    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required("Confirm password is required"),

    feedback: Yup.string()
      .min(10, "Feedback must be at least 10 characters")
      .required("Feedback is required")
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid }
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange"
  });

  const onSubmit = (data) => {
    console.log(data);
    alert("Form Submitted Successfully!");
    reset();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Instant Error Feedback Form</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            style={styles.input}
            placeholder="Enter Name"
            {...register("name")}
          />
          <p style={styles.error}>{errors.name?.message}</p>

          <input
            style={styles.input}
            placeholder="Enter Email"
            {...register("email")}
          />
          <p style={styles.error}>{errors.email?.message}</p>

          <input
            style={styles.input}
            placeholder="Enter Phone Number"
            {...register("phone")}
          />
          <p style={styles.error}>{errors.phone?.message}</p>

          <input
            style={styles.input}
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            {...register("password")}
          />
          <p style={styles.error}>{errors.password?.message}</p>

          <input
            style={styles.input}
            type={showPassword ? "text" : "password"}
            placeholder="Confirm Password"
            {...register("confirmPassword")}
          />
          <p style={styles.error}>
            {errors.confirmPassword?.message}
          </p>

          <button
            type="button"
            style={styles.toggleBtn}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>

          <div style={styles.feedbackSection}>
            <label style={styles.label}>Feedback</label>
            <textarea
              style={styles.textarea}
              placeholder="Enter your feedback..."
              {...register("feedback")}
            />
            <p style={styles.error}>{errors.feedback?.message}</p>
          </div>

          <button
            type="submit"
            style={{
              ...styles.submitBtn,
              opacity: isValid ? 1 : 0.6
            }}
            disabled={!isValid}
          >
            Submit
          </button>

          <button
            type="button"
            style={styles.resetBtn}
            onClick={() => reset()}
          >
            Reset
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px"
  },
  card: {
    width: "420px",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(0,0,0,0.2)"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "6px",
    border: "1px solid gray"
  },
  error: {
    color: "red",
    fontSize: "13px",
    margin: "5px 0"
  },
  toggleBtn: {
    width: "100%",
    padding: "8px",
    marginTop: "10px",
    borderRadius: "6px"
  },
  feedbackSection: {
    marginTop: "15px"
  },
  label: {
    fontWeight: "bold"
  },
  textarea: {
    width: "100%",
    height: "100px",
    padding: "10px",
    marginTop: "8px",
    borderRadius: "6px",
    border: "1px solid gray",
    resize: "none"
  },
  submitBtn: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  resetBtn: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "gray",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default InstantErrorFeedbackForm;
