"use client";

export default function InputField({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  type = "text",
  required = false,
  disabled = false,
}) {
  return (
    <div className="space-y-2">

      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-semibold text-gray-700"
        >
          {label}

          {required && (
            <span className="ml-1 text-red-600">*</span>
          )}
        </label>
      )}

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={onChange}
        className="
          w-full
          rounded-lg
          border
          border-gray-300
          px-4
          py-3
          outline-none
          transition
          focus:border-green-700
          focus:ring-2
          focus:ring-green-200
          disabled:bg-gray-100
        "
      />

    </div>
  );
}