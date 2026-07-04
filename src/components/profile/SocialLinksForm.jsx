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

const initialData = {
  website: "",
  facebook: "",
  youtube: "",
  x: "",
  instagram: "",
  telegram: "",
  linkedin: "",
  tiktok: "",
};

export default function SocialLinksForm() {
  const [formData, setFormData] =
    useState(initialData);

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

    if (result.success && result.data?.socialLinks) {
      setFormData({
        ...initialData,
        ...result.data.socialLinks,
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
      socialLinks: formData,
    });

    setMessageType(
      result.success ? "success" : "error"
    );
    setMessage(
      result.success
        ? "Social links saved successfully."
        : result.message
    );
    setSaving(false);
  }

  if (loading) {
    return <Loader text="Loading Social Links..." />;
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

      <InputField
        label="Official Website"
        name="website"
        value={formData.website}
        onChange={(e) =>
          handleChange(
            "website",
            e.target.value
          )
        }
      />

      <InputField
        label="Facebook"
        name="facebook"
        value={formData.facebook}
        onChange={(e) =>
          handleChange(
            "facebook",
            e.target.value
          )
        }
      />

      <InputField
        label="YouTube"
        name="youtube"
        value={formData.youtube}
        onChange={(e) =>
          handleChange(
            "youtube",
            e.target.value
          )
        }
      />

      <InputField
        label="X (Twitter)"
        name="x"
        value={formData.x}
        onChange={(e) =>
          handleChange(
            "x",
            e.target.value
          )
        }
      />

      <InputField
        label="Instagram"
        name="instagram"
        value={formData.instagram}
        onChange={(e) =>
          handleChange(
            "instagram",
            e.target.value
          )
        }
      />

      <InputField
        label="Telegram"
        name="telegram"
        value={formData.telegram}
        onChange={(e) =>
          handleChange(
            "telegram",
            e.target.value
          )
        }
      />

      <InputField
        label="LinkedIn"
        name="linkedin"
        value={formData.linkedin}
        onChange={(e) =>
          handleChange(
            "linkedin",
            e.target.value
          )
        }
      />

      <InputField
        label="TikTok"
        name="tiktok"
        value={formData.tiktok}
        onChange={(e) =>
          handleChange(
            "tiktok",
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
          : "Save Social Links"}
      </Button>
    </form>
  );
}
