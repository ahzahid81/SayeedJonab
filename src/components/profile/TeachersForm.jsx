"use client";

import { useEffect, useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";
import InputField from "@/components/common/InputField";
import Loader from "@/components/common/Loader";
import {
  getProfile,
  saveProfile,
} from "@/services/profileService";

const emptyTeacher = {
  name: "",
  institute: "",
  country: "",
  period: "",
};

export default function TeachersForm() {
  const [teachers, setTeachers] = useState([
    { ...emptyTeacher },
  ]);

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

    if (
      result.success &&
      result.data?.teachers?.length
    ) {
      setTeachers(result.data.teachers);
    }

    setLoading(false);
  }

  function handleChange(index, field, value) {
    const updated = [...teachers];

    updated[index][field] = value;

    setTeachers(updated);
  }

  function addTeacher() {
    setTeachers([
      ...teachers,
      { ...emptyTeacher },
    ]);
  }

  function removeTeacher(index) {
    if (teachers.length === 1) return;

    setTeachers(
      teachers.filter((_, i) => i !== index)
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);

    const current = await getProfile();
    const existing = current.data || {};

    const result = await saveProfile({
      ...existing,
      teachers,
    });

    setMessageType(
      result.success ? "success" : "error"
    );
    setMessage(
      result.success
        ? "Teachers saved successfully."
        : result.message
    );
    setSaving(false);
  }

  if (loading) {
    return <Loader text="Loading Teachers..." />;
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

      {teachers.map((teacher, index) => (
        <div
          key={index}
          className="space-y-5 rounded-xl border p-6"
        >
          <h3 className="text-lg font-semibold">
            Teacher #{index + 1}
          </h3>

          <InputField
            label="Teacher Name"
            name={`teacher-name-${index}`}
            value={teacher.name}
            onChange={(e) =>
              handleChange(
                index,
                "name",
                e.target.value
              )
            }
          />

          <InputField
            label="Institute"
            name={`teacher-institute-${index}`}
            value={teacher.institute}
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
            name={`teacher-country-${index}`}
            value={teacher.country}
            onChange={(e) =>
              handleChange(
                index,
                "country",
                e.target.value
              )
            }
          />

          <InputField
            label="Study Period"
            name={`teacher-period-${index}`}
            value={teacher.period}
            onChange={(e) =>
              handleChange(
                index,
                "period",
                e.target.value
              )
            }
          />

          <div className="flex gap-3">

            <Button
              type="button"
              variant="secondary"
              onClick={addTeacher}
            >
              + Add Teacher
            </Button>

            {teachers.length > 1 && (
              <Button
                type="button"
                variant="danger"
                onClick={() =>
                  removeTeacher(index)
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
          : "Save Teachers"}
      </Button>
    </form>
  );
}
