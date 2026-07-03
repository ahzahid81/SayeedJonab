"use client";

import { useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";
import InputField from "@/components/common/InputField";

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

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] =
    useState("success");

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

    // API Integration Next Step

    setTimeout(() => {
      setSaving(false);

      setMessageType("success");

      setMessage(
        "Responsibilities saved successfully."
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