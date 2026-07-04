"use client";

import { useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";

const initialData = {
  status: "published",
  featured: true,
  showOnHomepage: true,
  showContact: true,
  showSocialLinks: true,
  defaultLanguage: "bangla",
};

export default function SettingsForm() {
  const [formData, setFormData] = useState(initialData);

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] = useState("success");

  function handleCheckbox(field) {
    setFormData((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  }

  function handleChange(field, value) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);

    // API Integration (Next Step)

    setTimeout(() => {
      setSaving(false);

      setMessageType("success");

      setMessage("Settings saved successfully.");
    }, 500);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      <Alert
        type={messageType}
        message={message}
      />

      {/* Publish Status */}

      <div>
        <label className="mb-2 block font-semibold">
          Profile Status
        </label>

        <select
          value={formData.status}
          onChange={(e) =>
            handleChange("status", e.target.value)
          }
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
        >
          <option value="published">
            Published
          </option>

          <option value="draft">
            Draft
          </option>
        </select>
      </div>

      {/* Options */}

      <div className="space-y-4">

        <label className="flex items-center gap-3">

          <input
            type="checkbox"
            checked={formData.featured}
            onChange={() =>
              handleCheckbox("featured")
            }
          />

          Featured Profile

        </label>

        <label className="flex items-center gap-3">

          <input
            type="checkbox"
            checked={formData.showOnHomepage}
            onChange={() =>
              handleCheckbox("showOnHomepage")
            }
          />

          Show on Homepage

        </label>

        <label className="flex items-center gap-3">

          <input
            type="checkbox"
            checked={formData.showContact}
            onChange={() =>
              handleCheckbox("showContact")
            }
          />

          Show Contact Information

        </label>

        <label className="flex items-center gap-3">

          <input
            type="checkbox"
            checked={formData.showSocialLinks}
            onChange={() =>
              handleCheckbox("showSocialLinks")
            }
          />

          Show Social Links

        </label>

      </div>

      {/* Default Language */}

      <div>

        <label className="mb-2 block font-semibold">
          Default Website Language
        </label>

        <select
          value={formData.defaultLanguage}
          onChange={(e) =>
            handleChange(
              "defaultLanguage",
              e.target.value
            )
          }
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
        >
          <option value="bangla">
            🇧🇩 Bangla
          </option>

          <option value="english">
            🇬🇧 English
          </option>

          <option value="arabic">
            🇸🇦 العربية
          </option>

        </select>

      </div>

      <Button
        type="submit"
        disabled={saving}
      >
        {saving
          ? "Saving..."
          : "Save Settings"}
      </Button>

    </form>
  );
}