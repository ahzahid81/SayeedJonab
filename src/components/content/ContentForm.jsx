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
  type: "khutbah",

  thumbnail: "",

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

  speaker: "",

  mosque: "",

  city: "",

  country: "",

  category: "",

  publishDate: "",

  youtubeUrl: "",

  facebookUrl: "",

  audioUrl: "",

  pdfUrl: "",

  tags: "",

  featured: false,

  status: "draft",
};

export default function ContentForm({
  initialData = null,
  isEdit = false,
}) {
  const [formData, setFormData] = useState(() => {
    if (!initialData) return defaultData;

    return {
      ...initialData,
      tags: Array.isArray(initialData.tags)
        ? initialData.tags.join(", ")
        : initialData.tags || "",
    };
  });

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

    setMessage("");

    const payload = {
      ...formData,
      tags: String(formData.tags || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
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

      {/* Content Type */}

      <div>
        <label className="mb-2 block font-semibold">
          Content Type
        </label>

        <select
          className="w-full rounded-lg border border-gray-300 p-3"
          value={formData.type}
          onChange={(e) =>
            handleChange("type", e.target.value)
          }
        >
          <option value="khutbah">Khutbah</option>
          <option value="lecture">Lecture</option>
          <option value="dars">Dars</option>
          <option value="series">Series</option>
          <option value="interview">Interview</option>
          <option value="short-video">
            Short Video
          </option>
        </select>
      </div>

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

      {/* Description */}

      <TextareaField
        label="Description"
        name="description"
        rows={8}
        value={
          formData[activeLanguage].description
        }
        onChange={(e) =>
          handleLanguageChange(
            "description",
            e.target.value
          )
        }
      />

      {/* Information */}

      <div className="grid gap-6 md:grid-cols-2">
        <InputField
          label="Speaker"
          name="speaker"
          value={formData.speaker}
          onChange={(e) =>
            handleChange(
              "speaker",
              e.target.value
            )
          }
        />

        <InputField
          label="Mosque"
          name="mosque"
          value={formData.mosque}
          onChange={(e) =>
            handleChange(
              "mosque",
              e.target.value
            )
          }
        />

        <InputField
          label="City"
          name="city"
          value={formData.city}
          onChange={(e) =>
            handleChange(
              "city",
              e.target.value
            )
          }
        />

        <InputField
          label="Country"
          name="country"
          value={formData.country}
          onChange={(e) =>
            handleChange(
              "country",
              e.target.value
            )
          }
        />

        <InputField
          label="Category"
          name="category"
          value={formData.category}
          onChange={(e) =>
            handleChange(
              "category",
              e.target.value
            )
          }
        />

        <InputField
          label="Publish Date"
          type="date"
          name="publishDate"
          value={formData.publishDate}
          onChange={(e) =>
            handleChange(
              "publishDate",
              e.target.value
            )
          }
        />
      </div>

      {/* Media */}

      <InputField
        label="YouTube URL"
        name="youtubeUrl"
        value={formData.youtubeUrl}
        onChange={(e) =>
          handleChange(
            "youtubeUrl",
            e.target.value
          )
        }
      />

      <InputField
        label="Facebook Video URL"
        name="facebookUrl"
        value={formData.facebookUrl}
        onChange={(e) =>
          handleChange(
            "facebookUrl",
            e.target.value
          )
        }
      />

      <InputField
        label="Audio URL"
        name="audioUrl"
        value={formData.audioUrl}
        onChange={(e) =>
          handleChange(
            "audioUrl",
            e.target.value
          )
        }
      />

      <InputField
        label="PDF URL"
        name="pdfUrl"
        value={formData.pdfUrl}
        onChange={(e) =>
          handleChange(
            "pdfUrl",
            e.target.value
          )
        }
      />

      <InputField
        label="Tags (comma separated)"
        name="tags"
        value={formData.tags}
        onChange={(e) =>
          handleChange(
            "tags",
            e.target.value
          )
        }
      />

      {/* Settings */}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block font-semibold">
            Status
          </label>

          <select
            className="w-full rounded-lg border border-gray-300 p-3"
            value={formData.status}
            onChange={(e) =>
              handleChange(
                "status",
                e.target.value
              )
            }
          >
            <option value="draft">
              Draft
            </option>

            <option value="published">
              Published
            </option>
          </select>
        </div>

        <div className="flex items-center pt-8">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) =>
                handleChange(
                  "featured",
                  e.target.checked
                )
              }
            />

            Featured Content
          </label>
        </div>
      </div>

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