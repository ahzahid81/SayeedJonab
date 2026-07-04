"use client";

import { useEffect, useState } from "react";

import Button from "@/components/common/Button";
import Alert from "@/components/common/Alert";
import Loader from "@/components/common/Loader";
import LanguageTabs from "@/components/profile/LanguageTabs";
import TextareaField from "@/components/common/TextareaField";
import {
  getProfile,
  saveProfile,
} from "@/services/profileService";

const initialBiography = {
  bangla: {
    description: "",
  },

  english: {
    description: "",
  },

  arabic: {
    description: "",
  },
};

export default function BiographyForm() {
  const [formData, setFormData] =
    useState(initialBiography);

  const [activeLanguage, setActiveLanguage] =
    useState("bangla");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] =
    useState("success");

  async function loadProfile() {
    setLoading(true);

    const result = await getProfile();

    if (result.success && result.data) {
      setFormData({
        bangla: {
          description:
            result.data.bangla?.description || "",
        },
        english: {
          description:
            result.data.english?.description || "",
        },
        arabic: {
          description:
            result.data.arabic?.description || "",
        },
      });
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProfile();
  }, []);

  function handleChange(value) {
    setFormData((prev) => ({
      ...prev,

      [activeLanguage]: {
        description: value,
      },
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);

    const current = await getProfile();
    const existing = current.data || {};

    const result = await saveProfile({
      ...existing,
      bangla: {
        ...existing.bangla,
        description: formData.bangla.description,
      },
      english: {
        ...existing.english,
        description: formData.english.description,
      },
      arabic: {
        ...existing.arabic,
        description: formData.arabic.description,
      },
    });

    setMessageType(
      result.success ? "success" : "error"
    );
    setMessage(
      result.success
        ? "Biography saved successfully."
        : result.message
    );
    setSaving(false);
  }

  if (loading) {
    return <Loader text="Loading Biography..." />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      <LanguageTabs
        activeLanguage={activeLanguage}
        setActiveLanguage={setActiveLanguage}
      />

      <Alert
        type={messageType}
        message={message}
      />

      <TextareaField
        label="Biography"
        name="description"
        rows={14}
        value={
          formData[activeLanguage].description
        }
        onChange={(e) =>
          handleChange(e.target.value)
        }
      />

      <Button
        type="submit"
        disabled={saving}
      >
        {saving
          ? "Saving..."
          : "Save Biography"}
      </Button>
    </form>
  );
}
