"use client";

import { useState } from "react";
import InputField from "./InputField";
import { isValidEmail } from "../utils/validation";

/**
 * Login Form Component (Beginner-Friendly JavaScript)
 * Demonstrates:
 * - Controlled input state (`useState`)
 * - Live and on-submit error handling
 * - Simulated asynchronous API request with loading spinner
 * - Global simulated server error message
 */
export default function LoginForm({
  onSwitchToSignup,
  onSwitchToForgot,
  onSuccess,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Error state for field-specific and general errors
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Validate form inputs
  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Stop if validation fails
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Simulate frontend-only network request
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Educational demo error condition:
      // Try entering "fail@test.com" to test API error handling
      if (email === "fail@test.com") {
        throw new Error("Invalid email or password combination.");
      }

      // Successful login callback
      onSuccess(email);
    } catch (err) {
      setErrors({ general: err.message || "Failed to log in. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* General Alert / Server Error Banner */}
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

      {/* Email Input */}
      <InputField
        id="login-email"
        label="Email Address"
        type="email"
        placeholder="alex@example.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
        }}
        error={errors.email}
      />

      {/* Password Input */}
      <InputField
        id="login-password"
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
        }}
        error={errors.password}
        rightAction={
          <button
            type="button"
            onClick={onSwitchToForgot}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Forgot?
          </button>
        }
      />

      {/* Remember Me Checkbox */}
      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500"
          />
          <span>Remember me for 30 days</span>
        </label>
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
            <span>Verifying...</span>
          </>
        ) : (
          <span>Sign In</span>
        )}
      </button>

      {/* Switch to Signup View */}
      <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
        Don&apos;t have an account yet?{" "}
        <button
          type="button"
          onClick={onSwitchToSignup}
          className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
        >
          Sign up for free
        </button>
      </p>
    </form>
  );
}
