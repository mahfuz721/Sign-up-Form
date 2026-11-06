"use client";

export default function InputField({
  label,
  error,
  type = "text",
  rightAction,
  className = "",
  id,
  ...props
}) {
  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
        >
          {label}
        </label>
        {rightAction}
      </div>

      <div className="relative">
        <input
          id={id}
          type={type}
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 ${
            error
              ? "border-red-500 focus:ring-red-400/30"
              : "border-slate-300 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
          } ${className}`}
          {...props}
        />
      </div>

      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
          <span>⚠️</span> {error}
        </p>
      )}
    </div>
  );
}