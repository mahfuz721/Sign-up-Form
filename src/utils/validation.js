/**
 * Form Validation Utilities (JavaScript)
 * Simple and beginner-friendly helper functions to validate form inputs.
 */

/**
 * Checks if the given email is in a valid format (e.g. user@domain.com)
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(String(email).trim());
}

/**
 * Validates a user's full name (minimum 2 characters)
 * @param {string} name
 * @returns {boolean}
 */
export function isValidName(name) {
  return String(name).trim().length >= 2;
}

/**
 * Evaluates password strength and checks individual security rules.
 * @param {string} password
 * @returns {{ score: number, label: string, colorClass: string, rules: { minLength: boolean, hasNumber: boolean, hasSpecial: boolean } }}
 */
export function checkPasswordStrength(password) {
  const str = String(password || "");

  const rules = {
    minLength: str.length >= 8,
    hasNumber: /\d/.test(str),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(str),
  };

  const score = [rules.minLength, rules.hasNumber, rules.hasSpecial].filter(Boolean).length;

  let label = "Very Weak";
  let colorClass = "bg-red-500";

  if (score === 3) {
    label = "Strong";
    colorClass = "bg-emerald-500";
  } else if (score === 2) {
    label = "Moderate";
    colorClass = "bg-amber-500";
  } else if (score === 1) {
    label = "Weak";
    colorClass = "bg-orange-500";
  }

  return { score, label, colorClass, rules };
}
