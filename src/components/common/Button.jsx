"use client";

export default function Button({
  children,
  type = "button",
  variant = "primary",
  onClick,
  disabled = false,
}) {
  const variants = {
    primary:
      "bg-emerald-800 hover:bg-emerald-900 text-white shadow-lg shadow-emerald-900/10",

    secondary:
      "bg-slate-100 hover:bg-slate-200 text-slate-800",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",

    success:
      "bg-teal-700 hover:bg-teal-800 text-white",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        rounded-xl
        px-6
        py-3
        font-semibold
        transition
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
      `}
    >
      {children}
    </button>
  );
}
