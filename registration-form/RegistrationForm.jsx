import React from "react";
import { useForm } from "react-hook-form";

function RegistrationForm() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    console.log(data);
    alert("Registration Successful!");
    reset();
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.heading}>Registration Form</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            style={styles.input}
            type="text"
            placeholder="Full Name"
            {...register("name", {
              required: "Name is required"
            })}
          />
          <p style={styles.error}>{errors.name?.message}</p>

          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            {...register("email", {
              required: "Email is required"
            })}
          />
          <p style={styles.error}>{errors.email?.message}</p>

          <input
            style={styles.input}
            type="tel"
            placeholder="Phone Number"
            {...register("phone", {
              required: "Phone number is required",
              minLength: {
                value: 10,
                message: "Enter valid phone number"
              }
            })}
          />
          <p style={styles.error}>{errors.phone?.message}</p>

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters"
              }
            })}
          />
          <p style={styles.error}>{errors.password?.message}</p>

          <input
            style={styles.input}
            type="password"
            placeholder="Confirm Password"
            {...register("confirmPassword", {
              required: "Confirm password is required",
              validate: (value) =>
                value === password || "Passwords do not match"
            })}
          />
          <p style={styles.error}>
            {errors.confirmPassword?.message}
          </p>

          <select
            style={styles.input}
            {...register("gender", {
              required: "Please select gender"
            })}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <p style={styles.error}>{errors.gender?.message}</p>

          <label>
            <input
              type="checkbox"
              {...register("terms", {
                required: "Accept terms and conditions"
              })}
            />
            Accept Terms & Conditions
          </label>
          <p style={styles.error}>{errors.terms?.message}</p>

          <button style={styles.button} type="submit">
            Register
          </button>

          <button
            style={styles.resetButton}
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
    marginTop: "40px"
  },
  formBox: {
    width: "400px",
    padding: "30px",
    boxShadow: "0 0 10px gray",
    borderRadius: "10px"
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
  button: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  resetButton: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "gray",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  error: {
    color: "red",
    fontSize: "14px"
  }
};

export default RegistrationForm;
