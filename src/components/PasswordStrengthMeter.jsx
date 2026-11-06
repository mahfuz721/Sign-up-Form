"use client";

import { checkPasswordStrength } from "../utils/validation";

/**
 * Visual Password Strength Component
 * Shows:
 * 1. Progress bars indicating security level (Weak, Moderate, Strong)
 * 2. Visual checklist for 8+ chars, number, and special character
 */
export default function PasswordStrengthMeter({ password }) {
  if (!password) return null;

  const { score, label, colorClass, rules } = checkPasswordStrength(password);

  return (
    <div className="space-y-2 pt-1 text-xs">
      <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
        <span>Password strength:</span>
        <span
          className={`font-semibold ${
            score >= 3
              ? "text-emerald-500"
              : score === 2
              ? "text-amber-500"
              : "text-red-500"
          }`}
        >
          {label}
        </span>
      </div>

      {/* 3-segment Progress Bar */}
      <div className="flex gap-1.5 h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full w-1/3 transition-all duration-300 ${
            score >= 1 ? colorClass : "bg-transparent"
          }`}
        />
        <div
          className={`h-full w-1/3 transition-all duration-300 ${
            score >= 2 ? colorClass : "bg-transparent"
          }`}
        />
        <div
          className={`h-full w-1/3 transition-all duration-300 ${
            score >= 3 ? colorClass : "bg-transparent"
          }`}
        />
      </div>

      {/* Rules Checklist */}
      <div className="space-y-1 text-slate-500 dark:text-slate-400 pt-1">
        <div
          className={`flex items-center gap-1.5 ${
            rules.minLength
              ? "text-emerald-600 dark:text-emerald-400 font-medium"
              : ""
          }`}
        >
          <span>{rules.minLength ? "✓" : "○"}</span> At least 8 characters
        </div>
        <div
          className={`flex items-center gap-1.5 ${
            rules.hasNumber
              ? "text-emerald-600 dark:text-emerald-400 font-medium"
              : ""
          }`}
        >
          <span>{rules.hasNumber ? "✓" : "○"}</span> At least 1 number (0-9)
        </div>
        <div
          className={`flex items-center gap-1.5 ${
            rules.hasSpecial
              ? "text-emerald-600 dark:text-emerald-400 font-medium"
              : ""
          }`}
        >
          <span>{rules.hasSpecial ? "✓" : "○"}</span> At least 1 special character (!@#$%^&*)
        </div>
      </div>
    </div>
  );
}
