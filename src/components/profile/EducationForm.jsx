"use client";

import { useState } from "react";

import Button from "@/components/common/Button";
import InputField from "@/components/common/InputField";
import Alert from "@/components/common/Alert";

const emptyEducation = {
  degree: "",
  institute: "",
  country: "",
  year: "",
};

export default function EducationForm() {
  const [educations, setEducations] = useState([
    { ...emptyEducation },
  ]);

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] =
    useState("success");

  function handleChange(index, field, value) {
    const updated = [...educations];

    updated[index][field] = value;

    setEducations(updated);
  }

  function addEducation() {
    setEducations([
      ...educations,
      { ...emptyEducation },
    ]);
  }

  function removeEducation(index) {
    if (educations.length === 1) return;

    setEducations(
      educations.filter((_, i) => i !== index)
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);

    // API Integration Next Step

    setTimeout(() => {
      setSaving(false);

      setMessageType("success");

      setMessage(
        "Education information saved successfully."
      );
    }, 500);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      <Alert
        type={messageType}
        message={message}
      />

      {educations.map((item, index) => (
        <div
          key={index}
          className="rounded-xl border p-6 space-y-5"
        >
          <h3 className="font-semibold text-lg">
            Education #{index + 1}
          </h3>

          <InputField
            label="Degree"
            name={`degree-${index}`}
            value={item.degree}
            onChange={(e) =>
              handleChange(
                index,
                "degree",
                e.target.value
              )
            }
          />

          <InputField
            label="Institute"
            name={`institute-${index}`}
            value={item.institute}
            onChange={(e) =>
              handleChange(
                index,
                "institute",
                e.target.value
              )
            }
          />

          <InputField
            label="Country"
            name={`country-${index}`}
            value={item.country}
            onChange={(e) =>
              handleChange(
                index,
                "country",
                e.target.value
              )
            }
          />

          <InputField
            label="Passing Year"
            name={`year-${index}`}
            value={item.year}
            onChange={(e) =>
              handleChange(
                index,
                "year",
                e.target.value
              )
            }
          />

          <div className="flex gap-3">

            <Button
              type="button"
              variant="secondary"
              onClick={addEducation}
            >
              + Add More
            </Button>

            {educations.length > 1 && (
              <Button
                type="button"
                variant="danger"
                onClick={() =>
                  removeEducation(index)
                }
              >
                Remove
              </Button>
            )}

          </div>
        </div>
      ))}

      <Button
        type="submit"
        disabled={saving}
      >
        {saving
          ? "Saving..."
          : "Save Education"}
      </Button>
    </form>
  );
}