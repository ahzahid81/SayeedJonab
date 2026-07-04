"use client";

import { useEffect, useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";
import InputField from "@/components/common/InputField";
import TextareaField from "@/components/common/TextareaField";
import LanguageTabs from "@/components/profile/LanguageTabs";
import ImageUploader from "@/components/common/ImageUploader";
import Loader from "@/components/common/Loader";
import {
  getProfile,
  saveProfile,
} from "@/services/profileService";

const initialData = {
  keywords: "",
  canonicalUrl: "",
  robots: "index",

  ogImage: "",

  bangla: {
    seoTitle: "",
    metaDescription: "",
  },

  english: {
    seoTitle: "",
    metaDescription: "",
  },

  arabic: {
    seoTitle: "",
    metaDescription: "",
  },
};

export default function SeoForm() {
  const [formData, setFormData] =
    useState(initialData);

  const [activeLanguage, setActiveLanguage] =
    useState("bangla");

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

    if (result.success && result.data?.seo) {
      setFormData({
        ...initialData,
        ...result.data.seo,
        bangla: {
          ...initialData.bangla,
          ...result.data.seo.bangla,
        },
        english: {
          ...initialData.english,
          ...result.data.seo.english,
        },
        arabic: {
          ...initialData.arabic,
          ...result.data.seo.arabic,
        },
      });
    }

    setLoading(false);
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
      seo: formData,
    });

    setMessageType(
      result.success ? "success" : "error"
    );
    setMessage(
      result.success
        ? "SEO information saved successfully."
        : result.message
    );
    setSaving(false);
  }

  if (loading) {
    return <Loader text="Loading SEO..." />;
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

      <InputField
        label="SEO Title"
        name="seoTitle"
        value={formData[activeLanguage].seoTitle}
        onChange={(e) =>
          handleLanguageChange(
            "seoTitle",
            e.target.value
          )
        }
      />

      <TextareaField
        label="Meta Description"
        name="metaDescription"
        rows={5}
        value={
          formData[activeLanguage].metaDescription
        }
        onChange={(e) =>
          handleLanguageChange(
            "metaDescription",
            e.target.value
          )
        }
      />

      <InputField
        label="Keywords"
        name="keywords"
        value={formData.keywords}
        onChange={(e) =>
          handleChange(
            "keywords",
            e.target.value
          )
        }
      />

      <InputField
        label="Canonical URL"
        name="canonicalUrl"
        value={formData.canonicalUrl}
        onChange={(e) =>
          handleChange(
            "canonicalUrl",
            e.target.value
          )
        }
      />

      <ImageUploader
        label="Open Graph Image"
        folder="seo"
        value={formData.ogImage}
        onChange={(value) =>
          handleChange("ogImage", value)
        }
      />

      <div>
        <label className="mb-2 block text-sm font-semibold">
          Search Engine Indexing
        </label>

        <select
          value={formData.robots}
          onChange={(e) =>
            handleChange(
              "robots",
              e.target.value
            )
          }
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
        >
          <option value="index">
            Index
          </option>

          <option value="noindex">
            No Index
          </option>
        </select>
      </div>

      <Button
        type="submit"
        disabled={saving}
      >
        {saving
          ? "Saving..."
          : "Save SEO"}
      </Button>
    </form>
  );
}
