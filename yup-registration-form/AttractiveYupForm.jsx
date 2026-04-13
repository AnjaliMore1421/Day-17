import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

function AttractiveYupForm() {
  const [showPassword, setShowPassword] = useState(false);

  const schema = Yup.object({
    fullName: Yup.string().required("Full Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm Password is required"),
    gender: Yup.string().required("Select gender"),
    dob: Yup.string().required("Date of birth is required"),
    city: Yup.string().required("Select city"),
    terms: Yup.boolean().oneOf([true], "Accept terms")
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log(data);
    alert("Registration Successful!");
    reset();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Registration Form</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            style={styles.input}
            placeholder="Full Name"
            {...register("fullName")}
          />
          <p style={styles.error}>{errors.fullName?.message}</p>

          <input
            style={styles.input}
            placeholder="Email"
            {...register("email")}
          />
          <p style={styles.error}>{errors.email?.message}</p>

          <input
            style={styles.input}
            placeholder="Phone Number"
            {...register("phone")}
          />
          <p style={styles.error}>{errors.phone?.message}</p>

          <input
            style={styles.input}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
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
            style={styles.showBtn}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>

          <select style={styles.input} {...register("gender")}>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <p style={styles.error}>{errors.gender?.message}</p>

          <input
            style={styles.input}
            type="date"
            {...register("dob")}
          />
          <p style={styles.error}>{errors.dob?.message}</p>

          <select style={styles.input} {...register("city")}>
            <option value="">Select City</option>
            <option>Pune</option>
            <option>Mumbai</option>
            <option>Nashik</option>
          </select>
          <p style={styles.error}>{errors.city?.message}</p>

          <label>
            <input type="checkbox" {...register("terms")} />
            Accept Terms & Conditions
          </label>
          <p style={styles.error}>{errors.terms?.message}</p>

          <button style={styles.submitBtn} type="submit">
            Register
          </button>

          <button
            style={styles.resetBtn}
            type="button"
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
    marginTop: "30px"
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
    marginTop: "10px"
  },
  submitBtn: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    background: "black",
    color: "white",
    border: "none"
  },
  resetBtn: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "gray",
    color: "white",
    border: "none"
  },
  showBtn: {
    marginTop: "10px",
    padding: "8px"
  },
  error: {
    color: "red",
    fontSize: "13px"
  }
};

export default AttractiveYupForm;
