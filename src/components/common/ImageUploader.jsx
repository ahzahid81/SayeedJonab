"use client";

import { useRef, useState } from "react";

export default function ImageUploader({
  label,
  value,
  onChange,
  folder = "profile",
}) {
  const fileRef = useRef(null);

  const [uploading, setUploading] = useState(false);

  async function uploadImage(file) {
    if (!file) return;

    setUploading(true);

    try {
      const formData = new FormData();

      formData.append("file", file);

      formData.append("folder", folder);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        onChange(result.url);
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error(error);

      alert("Image upload failed.");
    }

    setUploading(false);
  }

  return (
    <div className="space-y-4">

      <label className="block text-sm font-semibold">
        {label}
      </label>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) =>
          uploadImage(e.target.files[0])
        }
      />

      <button
        type="button"
        onClick={() => fileRef.current.click()}
        className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
      >
        {uploading ? "Uploading..." : "Choose Image"}
      </button>

      {value && (
        <div className="overflow-hidden rounded-xl border">

          <img
            src={value}
            alt="Preview"
            className="h-60 w-full object-cover"
          />

        </div>
      )}

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Remove Image
        </button>
      )}

    </div>
  );
}