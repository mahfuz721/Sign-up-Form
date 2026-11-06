# Next.js Frontend Auth Suite (JavaScript)

A beginner-friendly Next.js project showcasing **Sign Up**, **Log In**, and **Forgot Password** forms with comprehensive frontend validation and error handling using **pure JavaScript (JSX)** and **Tailwind CSS**.

---

## 🚀 Quick Start

1. Open your terminal in this project directory:
   ```bash
   cd nextjs-auth-forms
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```text
nextjs-auth-forms/
├── jsconfig.json                  # Path aliases (@/*)
├── package.json                   # Pure JS Next.js dependencies
├── postcss.config.js              # PostCSS configuration for Tailwind
├── tailwind.config.js             # Tailwind CSS configuration
└── src/
    ├── app/
    │   ├── globals.css            # Base Tailwind styles & CSS variables
    │   ├── layout.jsx             # Root HTML shell & dark/light theme wrapper
    │   └── page.jsx               # Main auth portal switching between forms
    ├── components/
    │   ├── InputField.jsx         # Reusable input with label, errors & eye toggle
    │   ├── PasswordStrengthMeter.jsx # Visual checklist & strength progress bar
    │   ├── LoginForm.jsx          # Login form with client & API error simulation
    │   ├── SignupForm.jsx         # Registration form with live validation
    │   └── ForgotPasswordForm.jsx # Email reset form with confirmation view
    └── utils/
        └── validation.js          # Pure JS helper functions (email, regex, strength)
```

---

## 🔍 How Error Handling Works

1. **Inline Field Errors**:
   - Each input updates its state via React's `useState`.
   - When the user submits (or types invalid input), helper functions in `validation.js` evaluate rules.
   - If a rule fails, the input border turns red and a specific error message displays beneath it.

2. **Password Strength Checklist**:
   - Evaluates minimum length (8+ chars), numeric digits, and special characters in real time.
   - Updates color-coded progress bars (Weak, Moderate, Strong) and checkboxes.

3. **General / Server Error Simulation**:
   - Real-world apps receive API errors like "Email already in use" or "Invalid credentials".
   - You can test these directly in the UI:
     - Log In with email `fail@test.com` to see a simulated credential failure banner.
     - Sign Up with email `taken@example.com` to see a simulated duplicate account error.
