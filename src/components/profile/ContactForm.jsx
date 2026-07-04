"use client";

import { useEffect, useState } from "react";

import Alert from "@/components/common/Alert";
import Button from "@/components/common/Button";
import InputField from "@/components/common/InputField";
import TextareaField from "@/components/common/TextareaField";
import Loader from "@/components/common/Loader";
import {
  getProfile,
  saveProfile,
} from "@/services/profileService";

const initialData = {
  officeAddress: "",
  country: "",
  city: "",
  email: "",
  phone: "",
  whatsapp: "",
  googleMap: "",
  officeHours: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialData);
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

    if (result.success && result.data) {
      setFormData({
        officeAddress:
          result.data.officeAddress ||
          result.data.address ||
          "",
        country: result.data.country || "",
        city: result.data.city || "",
        email: result.data.email || "",
        phone: result.data.phone || "",
        whatsapp: result.data.whatsapp || "",
        googleMap: result.data.googleMap || "",
        officeHours: result.data.officeHours || "",
      });
    }

    setLoading(false);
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
      ...formData,
      address: formData.officeAddress,
    });

    setMessageType(
      result.success ? "success" : "error"
    );
    setMessage(
      result.success
        ? "Contact information saved successfully."
        : result.message
    );
    setSaving(false);
  }

  if (loading) {
    return <Loader text="Loading Contact..." />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <Alert
        type={messageType}
        message={message}
      />

      <TextareaField
        label="Office Address"
        name="officeAddress"
        rows={4}
        value={formData.officeAddress}
        onChange={(e) =>
          handleChange(
            "officeAddress",
            e.target.value
          )
        }
      />

      <div className="grid gap-6 md:grid-cols-2">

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

      <div className="grid gap-6 md:grid-cols-2">

        <InputField
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={(e) =>
            handleChange(
              "email",
              e.target.value
            )
          }
        />

        <InputField
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={(e) =>
            handleChange(
              "phone",
              e.target.value
            )
          }
        />

      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <InputField
          label="WhatsApp"
          name="whatsapp"
          value={formData.whatsapp}
          onChange={(e) =>
            handleChange(
              "whatsapp",
              e.target.value
            )
          }
        />

        <InputField
          label="Google Maps URL"
          name="googleMap"
          value={formData.googleMap}
          onChange={(e) =>
            handleChange(
              "googleMap",
              e.target.value
            )
          }
        />

      </div>

      <InputField
        label="Office Hours"
        name="officeHours"
        value={formData.officeHours}
        onChange={(e) =>
          handleChange(
            "officeHours",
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
          : "Save Contact"}
      </Button>

    </form>
  );
}
