"use client";

import { useState } from "react";

import Button from "@/components/common/Button";
import Alert from "@/components/common/Alert";
import Loader from "@/components/common/Loader";
import LanguageTabs from "@/components/profile/LanguageTabs";
import TextareaField from "@/components/common/TextareaField";

const initialBiography = {
  bangla: {
    biography: "",
  },

  english: {
    biography: "",
  },

  arabic: {
    biography: "",
  },
};

export default function BiographyForm() {
  const [formData, setFormData] =
    useState(initialBiography);

  const [activeLanguage, setActiveLanguage] =
    useState("bangla");

  const [loading] = useState(false);

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] =
    useState("success");

  function handleChange(value) {
    setFormData((prev) => ({
      ...prev,

      [activeLanguage]: {
        biography: value,
      },
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);

    // API Integration Next Step

    setTimeout(() => {
      setSaving(false);

      setMessageType("success");

      setMessage(
        "Biography saved successfully."
      );
    }, 500);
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
        name="biography"
        rows={14}
        value={
          formData[activeLanguage].biography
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