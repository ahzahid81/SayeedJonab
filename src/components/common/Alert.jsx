"use client";

export default function Alert({
  type = "success",
  message = "",
}) {
  if (!message) return null;

  const styles = {
    success:
      "bg-green-100 border-green-500 text-green-700",

    error:
      "bg-red-100 border-red-500 text-red-700",

    warning:
      "bg-yellow-100 border-yellow-500 text-yellow-700",

    info:
      "bg-blue-100 border-blue-500 text-blue-700",
  };

  return (
    <div
      className={`mb-6 rounded-lg border-l-4 px-4 py-3 ${styles[type]}`}
    >
      {message}
    </div>
  );
}