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

  type: "conference",

  bangla: {
    title: "",
    shortDescription: "",
    description: "",
  },

  english: {
    title: "",
    shortDescription: "",
    description: "",
  },

  arabic: {
    title: "",
    shortDescription: "",
    description: "",
  },

  programDate: "",

  startTime: "",

  endTime: "",

  country: "",

  city: "",

  venue: "",

  googleMap: "",

  organizer: "",

  registrationUrl: "",

  facebookEventUrl: "",

  youtubeLiveUrl: "",

  featured: false,

  status: "draft",
};

export default function ProgramForm({
  initialData = null,
  isEdit = false,
}) {
  const [formData, setFormData] = useState(
    initialData || defaultData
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
        label="Program Banner"
        folder="programs"
        value={formData.banner}
        onChange={(value) =>
          handleChange("banner", value)
        }
      />

      <div>
        <label className="mb-2 block font-semibold">
          Program Type
        </label>

        <select
          value={formData.type}
          onChange={(e) =>
            handleChange("type", e.target.value)
          }
          className="w-full rounded-lg border border-gray-300 p-3"
        >
          <option value="conference">
            Conference
          </option>

          <option value="friday-khutbah">
            Friday Khutbah
          </option>

          <option value="public-lecture">
            Public Lecture
          </option>

          <option value="seminar">
            Seminar
          </option>

          <option value="course">
            Course
          </option>

          <option value="dawah-tour">
            Dawah Tour
          </option>

          <option value="ramadan-program">
            Ramadan Program
          </option>

          <option value="hajj-program">
            Hajj Program
          </option>

          <option value="umrah-program">
            Umrah Program
          </option>
        </select>
      </div>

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

      <TextareaField
        label="Short Description"
        name="shortDescription"
        rows={3}
        value={
          formData[activeLanguage]
            .shortDescription
        }
        onChange={(e) =>
          handleLanguageChange(
            "shortDescription",
            e.target.value
          )
        }
      />

      <TextareaField
        label="Full Description"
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

      <div className="grid gap-6 md:grid-cols-2">

        <InputField
          label="Program Date"
          type="date"
          name="programDate"
          value={formData.programDate}
          onChange={(e) =>
            handleChange(
              "programDate",
              e.target.value
            )
          }
        />

        <InputField
          label="Organizer"
          name="organizer"
          value={formData.organizer}
          onChange={(e) =>
            handleChange(
              "organizer",
              e.target.value
            )
          }
        />

        <InputField
          label="Start Time"
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={(e) =>
            handleChange(
              "startTime",
              e.target.value
            )
          }
        />

        <InputField
          label="End Time"
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={(e) =>
            handleChange(
              "endTime",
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

      </div>

      <InputField
        label="Venue"
        name="venue"
        value={formData.venue}
        onChange={(e) =>
          handleChange(
            "venue",
            e.target.value
          )
        }
      />

      <InputField
        label="Google Map URL"
        name="googleMap"
        value={formData.googleMap}
        onChange={(e) =>
          handleChange(
            "googleMap",
            e.target.value
          )
        }
      />

      <InputField
        label="Registration URL"
        name="registrationUrl"
        value={formData.registrationUrl}
        onChange={(e) =>
          handleChange(
            "registrationUrl",
            e.target.value
          )
        }
      />

      <InputField
        label="Facebook Event URL"
        name="facebookEventUrl"
        value={formData.facebookEventUrl}
        onChange={(e) =>
          handleChange(
            "facebookEventUrl",
            e.target.value
          )
        }
      />

      <InputField
        label="YouTube Live URL"
        name="youtubeLiveUrl"
        value={formData.youtubeLiveUrl}
        onChange={(e) =>
          handleChange(
            "youtubeLiveUrl",
            e.target.value
          )
        }
      />

      <div className="grid gap-6 md:grid-cols-2">

        <div>
          <label className="mb-2 block font-semibold">
            Status
          </label>

          <select
            value={formData.status}
            onChange={(e) =>
              handleChange(
                "status",
                e.target.value
              )
            }
            className="w-full rounded-lg border border-gray-300 p-3"
          >
            <option value="draft">
              Draft
            </option>

            <option value="published">
              Published
            </option>

            <option value="completed">
              Completed
            </option>

            <option value="cancelled">
              Cancelled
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

            Featured Program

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
          ? "Update Program"
          : "Save Program"}
      </Button>

    </form>
  );
}