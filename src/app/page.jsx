"use client";

import { useState } from "react";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";
import ForgotPasswordForm from "../components/ForgotPasswordForm";

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState("login"); // 'login' | 'signup' | 'forgot'
  const [successInfo, setSuccessInfo] = useState(null);

  const handleLoginSuccess = (email) => {
    setSuccessInfo({
      title: "Welcome Back!",
      message: `You have successfully signed in with ${email}.`,
    });
  };

  const handleSignupSuccess = (email, name) => {
    setSuccessInfo({
      title: "Account Created!",
      message: `Hello ${name}! Your account has been created for ${email}. You can now sign in.`,
    });
  };

  return (
    <main className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-6 sm:p-8">
      {/* Brand Icon & Heading */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-600 text-white shadow-md mb-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {activeTab === "login" && "Welcome Back"}
          {activeTab === "signup" && "Create an Account"}
          {activeTab === "forgot" && "Reset Password"}
        </h1>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {activeTab === "login" && "Please enter your credentials to log in"}
          {activeTab === "signup" && "Join us in just a few simple steps"}
          {activeTab === "forgot" && "Recover access to your account"}
        </p>
      </div>

      {/* Success Notification Banner */}
      {successInfo && (
        <div className="mb-5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm flex items-start justify-between">
          <div>
            <p className="font-bold flex items-center gap-1.5">
              <span>🎉</span> {successInfo.title}
            </p>
            <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">
              {successInfo.message}
            </p>
          </div>
          <button
            onClick={() => setSuccessInfo(null)}
            className="text-emerald-600 hover:text-emerald-900 dark:text-emerald-400 font-bold text-xs ml-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* Render Active Form (Switched smoothly via form links) */}
      {activeTab === "login" && (
        <LoginForm
          onSwitchToSignup={() => {
            setActiveTab("signup");
            setSuccessInfo(null);
          }}
          onSwitchToForgot={() => {
            setActiveTab("forgot");
            setSuccessInfo(null);
          }}
          onSuccess={handleLoginSuccess}
        />
      )}

      {activeTab === "signup" && (
        <SignupForm
          onSwitchToLogin={() => {
            setActiveTab("login");
            setSuccessInfo(null);
          }}
          onSuccess={handleSignupSuccess}
        />
      )}

      {activeTab === "forgot" && (
        <ForgotPasswordForm
          onSwitchToLogin={() => {
            setActiveTab("login");
            setSuccessInfo(null);
          }}
        />
      )}
    </main>
  );
}