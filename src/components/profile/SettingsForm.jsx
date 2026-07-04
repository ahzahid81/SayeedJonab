"use client";

import { useEffect, useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";
import Loader from "@/components/common/Loader";
import {
  getProfile,
  saveProfile,
} from "@/services/profileService";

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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] =
    useState("success");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    setLoading(true);

    const result = await getProfile();

    if (result.success && result.data?.settings) {
      setFormData({
        ...initialData,
        ...result.data.settings,
      });
    }

    setLoading(false);
  }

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

    const current = await getProfile();
    const existing = current.data || {};

    const result = await saveProfile({
      ...existing,
      settings: formData,
      isPublished: formData.status === "published",
    });

    setMessageType(
      result.success ? "success" : "error"
    );
    setMessage(
      result.success
        ? "Settings saved successfully."
        : result.message
    );
    setSaving(false);
  }

  if (loading) {
    return <Loader text="Loading Settings..." />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      <Alert type={messageType} message={message} />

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
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["featured", "Featured Profile"],
          ["showOnHomepage", "Show on Homepage"],
          ["showContact", "Show Contact Information"],
          ["showSocialLinks", "Show Social Links"],
        ].map(([field, label]) => (
          <label
            key={field}
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3"
          >
            <input
              type="checkbox"
              checked={formData[field]}
              onChange={() => handleCheckbox(field)}
            />
            {label}
          </label>
        ))}
      </div>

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
          <option value="bangla">Bangla</option>
          <option value="english">English</option>
          <option value="arabic">Arabic</option>
        </select>
      </div>

      <Button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save Settings"}
      </Button>
    </form>
  );
}
