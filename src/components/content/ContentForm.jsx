"use client";

import { useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";
import ImageUploader from "@/components/common/ImageUploader";
import InputField from "@/components/common/InputField";
import TextareaField from "@/components/common/TextareaField";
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

  youtubeUrl: "",

  facebookUrl: "",

  audioUrl: "",

  pdfUrl: "",

  link: "",
};

export default function ContentForm({
  initialData = null,
  isEdit = false,
}) {
  const [formData, setFormData] = useState(() => {
    if (!initialData) return defaultData;

    return {
      ...initialData,
    };
  });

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

    const payload = {
      ...formData,

      link: formData.link || formData.youtubeUrl || formData.facebookUrl || formData.audioUrl || formData.pdfUrl || "",
    };

    let result;

    if (isEdit) {
      result = await updateContent(
        payload._id,
        payload
      );
    } else {
      result = await createContent(payload);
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

      {/* Thumbnail */}

      <ImageUploader
        label="Thumbnail"
        folder="content"
        value={formData.thumbnail}
        onChange={(value) =>
          handleChange("thumbnail", value)
        }
      />

      {/* Title */}

      <InputField
        label="Title"
        name="title"
        value={formData[activeLanguage].title}
        onChange={(e) =>
          handleLanguageChange(
            "title",
            e.target.value
          )
        }
      />

      {/* Link - can be Facebook, YouTube, or other */}

      <InputField
        label="Link (Facebook / YouTube / Others)"
        name="link"
        value={formData.link || ""}
        onChange={(e) =>
          handleChange(
            "link",
            e.target.value
          )
        }
      />



      <Button
        type="submit"
        disabled={saving}
      >
        {saving
          ? "Saving..."
          : isEdit
          ? "Update Content"
          : "Save Content"}
      </Button>
    </form>
  );
}