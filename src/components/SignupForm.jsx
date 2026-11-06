"use client";

import { useState } from "react";
import InputField from "./InputField";
import PasswordStrengthMeter from "./PasswordStrengthMeter";
import { isValidEmail, isValidName, checkPasswordStrength } from "../utils/validation";

/**
 * Sign Up Form Component (Beginner-Friendly JavaScript)
 * Demonstrates:
 * - Multi-field state handling
 * - Real-time password strength validation
 * - Password confirmation matching
 * - Terms of service checkbox validation
 * - Loading and mock API error simulation
 */
export default function SignupForm({
  onSwitchToLogin,
  onSuccess,
}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName:"",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Generic change handler for text inputs
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear specific field error as user types
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!isValidName(formData.firstName)) {
      newErrors.firstName = "First name must be at least 2 characters.";
    }
    if (!isValidName(formData.lastName)) {
      newErrors.lastName = "Last name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    const strength = checkPasswordStrength(formData.password);
    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (strength.score < 2) {
      newErrors.password = "Password is too weak. Please meet the security criteria.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms to continue.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Simulate API registration delay (1.2 seconds)
      await new Promise((resolve) => setTimeout(resolve, 1200));

      // Educational demo error condition:
      if (formData.email.toLowerCase() === "taken@example.com") {
        throw new Error("This email is already in use. Please sign in or use another email.");
      }

      onSuccess(formData.email, formData.name);
    } catch (err) {
      setErrors({ general: err.message || "Failed to create account. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* General error message banner */}
      {errors.general && (
        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-medium">
            <span>⚠️</span> {errors.general}
          </span>
          <button
            type="button"
            onClick={() => setErrors((prev) => ({ ...prev, general: undefined }))}
            className="opacity-70 hover:opacity-100 font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Name Input */}
      <InputField
        id="signup-name"
        label="First Name"
        placeholder="Alex"
        value={formData.firstName}
        onChange={(e) => handleChange("firstName", e.target.value)}
        error={errors.firstName}
      />
      <InputField
        id="signup-name"
        label="Last Name"
        placeholder="Morgan"
        value={formData.lastName}
        onChange={(e) => handleChange("lastName", e.target.value)}
        error={errors.lastName}
      />

      {/* Email Input */}
      <InputField
        id="signup-email"
        label="Email Address"
        type="email"
        placeholder="alex@example.com"
        value={formData.email}
        onChange={(e) => handleChange("email", e.target.value)}
        error={errors.email}
      />

      {/* Password Input + Live Strength Meter */}
      <div>
        <InputField
          id="signup-password"
          label="Password"
          type="password"
          placeholder="Min. 8 characters"
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
          error={errors.password}
        />
        <PasswordStrengthMeter password={formData.password} />
      </div>

      {/* Confirm Password Input */}
      <InputField
        id="signup-confirm"
        label="Confirm Password"
        type="password"
        placeholder="Re-type password"
        value={formData.confirmPassword}
        onChange={(e) => handleChange("confirmPassword", e.target.value)}
        error={errors.confirmPassword}
      />

      {/* Terms Checkbox */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-600 dark:text-slate-400">
          <input
            type="checkbox"
            checked={formData.agreeTerms}
            onChange={(e) => handleChange("agreeTerms", e.target.checked)}
            className="mt-0.5 rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500"
          />
          <span>
            I agree to the{" "}
            <a href="#" className="text-indigo-600 dark:text-indigo-400 underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-indigo-600 dark:text-indigo-400 underline">
              Privacy Policy
            </a>
          </span>
        </label>
        {errors.agreeTerms && (
          <p className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
            <span>⚠️</span> {errors.agreeTerms}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
      >
        {isLoading ? (
          <>
            <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
            <span>Creating account...</span>
          </>
        ) : (
          <span>Create Account</span>
        )}
      </button>

      {/* Switch to Login View */}
      <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
        >
          Sign in instead
        </button>
      </p>
    </form>
  );
}
