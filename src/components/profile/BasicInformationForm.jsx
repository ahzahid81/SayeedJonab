"use client";

import { useEffect, useState } from "react";

import Button from "@/components/common/Button";
import InputField from "@/components/common/InputField";
import TextareaField from "@/components/common/TextareaField";
import ImageUploader from "@/components/common/ImageUploader";
import Loader from "@/components/common/Loader";
import Alert from "@/components/common/Alert";

import LanguageTabs from "@/components/profile/LanguageTabs";

import {
  getProfile,
  saveProfile,
} from "@/services/profileService";

const initialData = {
  profileImage: "",
  coverImage: "",

  bangla: {
    name: "",
    title: "",
    shortBio: "",
    description: "",
  },

  english: {
    name: "",
    title: "",
    shortBio: "",
    description: "",
  },

  arabic: {
    name: "",
    title: "",
    shortBio: "",
    description: "",
  },
};

export default function BasicInformationForm() {
  const [formData, setFormData] = useState(initialData);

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
        ...initialData,
        ...result.data,

        bangla: {
          ...initialData.bangla,
          ...result.data.bangla,
        },

        english: {
          ...initialData.english,
          ...result.data.english,
        },

        arabic: {
          ...initialData.arabic,
          ...result.data.arabic,
        },
      });
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProfile();
  }, []);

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

    const result = await saveProfile(formData);

    if (result.success) {
      setMessageType("success");

      setMessage("Profile saved successfully.");
    } else {
      setMessageType("error");

      setMessage(result.message);
    }

    setSaving(false);
  }

  if (loading) {
    return <Loader text="Loading Profile..." />;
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

      <ImageUploader
        label="Profile Image"
        folder="profile"
        value={formData.profileImage}
        onChange={(value) =>
          setFormData((prev) => ({
            ...prev,
            profileImage: value,
          }))
        }
      />

      <ImageUploader
        label="Cover Image"
        folder="profile"
        value={formData.coverImage}
        onChange={(value) =>
          setFormData((prev) => ({
            ...prev,
            coverImage: value,
          }))
        }
      />

      <InputField
        label="Name"
        name="name"
        value={formData[activeLanguage].name}
        onChange={(e) =>
          handleLanguageChange(
            "name",
            e.target.value
          )
        }
      />

      <InputField
        label="Title / Designation"
        name="title"
        placeholder="Da'ee • Khateeb • Muhaddith"
        value={formData[activeLanguage].title}
        onChange={(e) =>
          handleLanguageChange(
            "title",
            e.target.value
          )
        }
      />

      <TextareaField
        label="Short Biography"
        name="shortBio"
        rows={4}
        value={formData[activeLanguage].shortBio}
        onChange={(e) =>
          handleLanguageChange(
            "shortBio",
            e.target.value
          )
        }
      />

      <TextareaField
        label="Long Biography"
        name="description"
        rows={12}
        value={formData[activeLanguage].description}
        onChange={(e) =>
          handleLanguageChange(
            "description",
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
          : "Save Information"}
      </Button>
    </form>
  );
}