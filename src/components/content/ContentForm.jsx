"use client";

import { useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";
import ImageUploader from "@/components/common/ImageUploader";
import InputField from "@/components/common/InputField";
import LanguageTabs from "@/components/profile/LanguageTabs";

import {
  createContent,
  updateContent,
} from "@/services/contentService";

const defaultData = {
  thumbnail: "",

  bangla: {
    title: "",
  },

  english: {
    title: "",
  },

  arabic: {
    title: "",
  },

  link: "",
};

function buildInitialData(initialData) {
  if (!initialData) return defaultData;

  return {
    ...initialData,

    bangla: {
      ...defaultData.bangla,
      ...initialData.bangla,
    },

    english: {
      ...defaultData.english,
      ...initialData.english,
    },

    arabic: {
      ...defaultData.arabic,
      ...initialData.arabic,
    },
  };
}

export default function ContentForm({
  initialData = null,
  isEdit = false,
}) {
  const [formData, setFormData] = useState(() =>
    buildInitialData(initialData)
  );

  const [activeLanguage, setActiveLanguage] =
    useState("bangla");

  const [saving, setSaving] = useState(false);

  const [messageType, setMessageType] =
    useState("success");

  const [message, setMessage] = useState("");

  function handleChange(field, value) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleLanguageChange(field, value) {
    setFormData((prev) => ({
      ...prev,

      [activeLanguage]: {
        ...prev[activeLanguage],
        [field]: value,
      },
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);

    setMessage("");

    let result;

    if (isEdit) {
      result = await updateContent(
        formData._id,
        formData
      );
    } else {
      result = await createContent(formData);
    }

    if (result.success) {
      setMessageType("success");

      setMessage(
        isEdit
          ? "Content updated successfully."
          : "Content created successfully."
      );
    } else {
      setMessageType("error");

      setMessage(result.message);
    }

    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <LanguageTabs
        activeLanguage={activeLanguage}
        setActiveLanguage={setActiveLanguage}
      />

      <Alert type={messageType} message={message} />

      <ImageUploader
        label="Thumbnail"
        folder="content"
        value={formData.thumbnail}
        onChange={(value) => handleChange("thumbnail", value)}
      />

      <InputField
        label="Title"
        name="title"
        required
        value={formData[activeLanguage].title}
        onChange={(e) =>
          handleLanguageChange("title", e.target.value)
        }
      />

      <InputField
        label="Link (YouTube / Facebook / Others)"
        name="link"
        value={formData.link || ""}
        onChange={(e) =>
          handleChange("link", e.target.value)
        }
      />

      <Button type="submit" disabled={saving}>
        {saving
          ? "Saving..."
          : isEdit
          ? "Update Content"
          : "Save Content"}
      </Button>
    </form>
  );
}
