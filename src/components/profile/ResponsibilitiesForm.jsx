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

const emptyResponsibility = {
  organization: "",
  designation: "",
  country: "",
  from: "",
  to: "",
};

export default function ResponsibilitiesForm() {
  const [items, setItems] = useState([
    { ...emptyResponsibility },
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
      result.data?.responsibilities?.length
    ) {
      setItems(result.data.responsibilities);
    }

    setLoading(false);
  }

  function handleChange(index, field, value) {
    const updated = [...items];

    updated[index][field] = value;

    setItems(updated);
  }

  function addItem() {
    setItems([
      ...items,
      { ...emptyResponsibility },
    ]);
  }

  function removeItem(index) {
    if (items.length === 1) return;

    setItems(
      items.filter((_, i) => i !== index)
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);

    const current = await getProfile();
    const existing = current.data || {};

    const result = await saveProfile({
      ...existing,
      responsibilities: items,
    });

    setMessageType(
      result.success ? "success" : "error"
    );
    setMessage(
      result.success
        ? "Responsibilities saved successfully."
        : result.message
    );
    setSaving(false);
  }

  if (loading) {
    return (
      <Loader text="Loading Responsibilities..." />
    );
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

      {items.map((item, index) => (
        <div
          key={index}
          className="space-y-5 rounded-xl border p-6"
        >
          <h3 className="text-lg font-semibold">
            Responsibility #{index + 1}
          </h3>

          <InputField
            label="Organization"
            name={`organization-${index}`}
            value={item.organization}
            onChange={(e) =>
              handleChange(
                index,
                "organization",
                e.target.value
              )
            }
          />

          <InputField
            label="Designation"
            name={`designation-${index}`}
            value={item.designation}
            onChange={(e) =>
              handleChange(
                index,
                "designation",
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

          <div className="grid gap-5 md:grid-cols-2">

            <InputField
              label="From"
              name={`from-${index}`}
              value={item.from}
              onChange={(e) =>
                handleChange(
                  index,
                  "from",
                  e.target.value
                )
              }
            />

            <InputField
              label="To"
              name={`to-${index}`}
              value={item.to}
              onChange={(e) =>
                handleChange(
                  index,
                  "to",
                  e.target.value
                )
              }
            />

          </div>

          <div className="flex gap-3">

            <Button
              type="button"
              variant="secondary"
              onClick={addItem}
            >
              + Add Responsibility
            </Button>

            {items.length > 1 && (
              <Button
                type="button"
                variant="danger"
                onClick={() =>
                  removeItem(index)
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
          : "Save Responsibilities"}
      </Button>

    </form>
  );
}
