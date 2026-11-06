"use client";

import { useState } from "react";
import InputField from "./InputField";
import { isValidEmail } from "../utils/validation";

/**
 * Forgot Password Form Component (Beginner-Friendly JavaScript)
 * Demonstrates:
 * - Email recovery validation
 * - Async submission with spinner
 * - Success feedback view
 */
export default function ForgotPasswordForm({
  onSwitchToLogin,
  onSuccess,
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    try {
      // Simulate network request to send reset email
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSent(true);
      if (onSuccess) onSuccess(email);
    } catch {
      setError("Unable to send reset email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // If already sent, show confirmation
  if (isSent) {
    return (
      <div className="space-y-4 text-center py-3">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">
            Check your email
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
            We sent a password reset link to <strong className="text-slate-700 dark:text-slate-200">{email}</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md"
        >
          Return to Sign In
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        🔑 Enter your account email below. We&apos;ll send you instructions to safely reset your password.
      </div>

      <InputField
        id="forgot-email"
        label="Account Email"
        type="email"
        placeholder="alex@example.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError("");
        }}
        error={error}
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
      >
        {isLoading ? (
          <>
            <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
            <span>Sending link...</span>
          </>
        ) : (
          <span>Send Reset Link</span>
        )}
      </button>

      <div className="text-center pt-2">
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1 font-medium"
        >
          ← Back to Sign In
        </button>
      </div>
    </form>
  );
}
