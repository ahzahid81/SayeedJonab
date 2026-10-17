"use client";

import { useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";
import ImageUploader from "@/components/common/ImageUploader";
import InputField from "@/components/common/InputField";
import LanguageTabs from "@/components/profile/LanguageTabs";
import TextareaField from "@/components/common/TextareaField";

import {
  createProgram,
  updateProgram,
} from "@/services/programService";

const defaultData = {
  banner: "",

  bangla: {
    title: "",
    description: "",
  },

  english: {
    title: "",
    description: "",
  },

  arabic: {
    title: "",
    description: "",
  },

  programDate: "",

  startTime: "",
};

function toDateInput(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toISOString().slice(0, 10);
}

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

    programDate: toDateInput(initialData.programDate),
  };
}

export default function ProgramForm({
  initialData = null,
  isEdit = false,
}) {
  const [formData, setFormData] = useState(() =>
    buildInitialData(initialData)
  );

  const [activeLanguage, setActiveLanguage] =
    useState("bangla");

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] =
    useState("success");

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

    let result;

    if (isEdit) {
      result = await updateProgram(
        formData._id,
        formData
      );
    } else {
      result = await createProgram(formData);
    }

    if (result.success) {
      setMessageType("success");

      setMessage(
        isEdit
          ? "Program updated successfully."
          : "Program created successfully."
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
        label="Program Banner"
        folder="programs"
        value={formData.banner}
        onChange={(value) => handleChange("banner", value)}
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

      <div className="grid gap-6 md:grid-cols-2">
        <InputField
          label="Program Date"
          type="date"
          name="programDate"
          value={formData.programDate}
          onChange={(e) =>
            handleChange("programDate", e.target.value)
          }
        />

        <InputField
          label="Start Time"
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={(e) =>
            handleChange("startTime", e.target.value)
          }
        />
      </div>

      <TextareaField
        label="Description (Optional)"
        name="description"
        rows={6}
        value={formData[activeLanguage].description}
        onChange={(e) =>
          handleLanguageChange("description", e.target.value)
        }
      />

      <Button type="submit" disabled={saving}>
        {saving
          ? "Saving..."
          : isEdit
          ? "Update Program"
          : "Save Program"}
      </Button>
    </form>
  );
}
