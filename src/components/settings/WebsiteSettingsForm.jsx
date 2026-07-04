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
    getWebsiteSettings,
    saveWebsiteSettings,
} from "@/services/websiteSettingsService";

const initialData = {
    websiteName: {
        bangla: "",
        english: "",
        arabic: "",
    },

    logo: "",

    favicon: "",

    email: "",

    phone: "",

    whatsapp: "",

    address: {
        bangla: "",
        english: "",
        arabic: "",
    },

    social: {
        facebook: "",
        youtube: "",
        telegram: "",
    },

    footerCopyright: {
        bangla: "",
        english: "",
        arabic: "",
    },
};

export default function WebsiteSettingsForm() {
    const [formData, setFormData] =
        useState(initialData);

    const [activeLanguage, setActiveLanguage] =
        useState("bangla");

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    const [message, setMessage] =
        useState("");

    const [messageType, setMessageType] =
        useState("success");

    useEffect(() => {
        loadSettings();
    }, []);

    async function loadSettings() {
        setLoading(true);

        const result =
            await getWebsiteSettings();

        if (result.success && result.data) {
            setFormData({
                ...initialData,
                ...result.data,
            });
        }

        setLoading(false);
    }

    function handleLanguageField(
        section,
        value
    ) {
        setFormData((prev) => ({
            ...prev,

            [section]: {
                ...prev[section],

                [activeLanguage]: value,
            },
        }));
    }

    function handleSocialChange(
        field,
        value
    ) {
        setFormData((prev) => ({
            ...prev,

            social: {
                ...prev.social,

                [field]: value,
            },
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setSaving(true);

        setMessage("");

        const result =
            await saveWebsiteSettings(formData);

        if (result.success) {
            setMessageType("success");

            setMessage(result.message);
        } else {
            setMessageType("error");

            setMessage(result.message);
        }

        setSaving(false);
    }

    if (loading) {
        return (
            <Loader text="Loading Website Settings..." />
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-10"
        >
            <LanguageTabs
                activeLanguage={activeLanguage}
                setActiveLanguage={
                    setActiveLanguage
                }
            />

            <Alert
                type={messageType}
                message={message}
            />

            {/* GENERAL */}

            <div className="rounded-xl border p-6">

                <h2 className="mb-6 text-xl font-bold">
                    General
                </h2>

                <div className="grid gap-6 lg:grid-cols-2">

                    <InputField
                        label="Website Name"
                        name="websiteName"
                        value={
                            formData.websiteName[
                            activeLanguage
                            ]
                        }
                        onChange={(e) =>
                            handleLanguageField(
                                "websiteName",
                                e.target.value
                            )
                        }
                    />

                    <div></div>

                    <ImageUploader
                        label="Website Logo"
                        folder="settings"
                        value={formData.logo}
                        onChange={(value) =>
                            setFormData((prev) => ({
                                ...prev,
                                logo: value,
                            }))
                        }
                    />

                    <ImageUploader
                        label="Favicon"
                        folder="settings"
                        value={formData.favicon}
                        onChange={(value) =>
                            setFormData((prev) => ({
                                ...prev,
                                favicon: value,
                            }))
                        }
                    />

                </div>

            </div>

            {/* CONTACT */}

            <div className="rounded-xl border p-6">

                <h2 className="mb-6 text-xl font-bold">
                    Contact Information
                </h2>

                <div className="grid gap-6 md:grid-cols-2">

                    <InputField
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                            setFormData((prev) => ({
                                ...prev,
                                email: e.target.value,
                            }))
                        }
                    />

                    <InputField
                        label="Phone"
                        name="phone"
                        value={formData.phone}
                        onChange={(e) =>
                            setFormData((prev) => ({
                                ...prev,
                                phone: e.target.value,
                            }))
                        }
                    />

                    <InputField
                        label="WhatsApp"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={(e) =>
                            setFormData((prev) => ({
                                ...prev,
                                whatsapp: e.target.value,
                            }))
                        }
                    />

                </div>

            </div>

            {/* ADDRESS */}

            <div className="rounded-xl border p-6">

                <h2 className="mb-6 text-xl font-bold">
                    Office Address
                </h2>

                <TextareaField
                    label={`Address (${activeLanguage})`}
                    name="address"
                    rows={4}
                    value={
                        formData.address[
                        activeLanguage
                        ]
                    }
                    onChange={(e) =>
                        handleLanguageField(
                            "address",
                            e.target.value
                        )
                    }
                />

            </div>

            {/* SOCIAL */}

            <div className="rounded-xl border p-6">

                <h2 className="mb-6 text-xl font-bold">
                    Social Media
                </h2>

                <div className="grid gap-6">

                    <InputField
                        label="Facebook"
                        name="facebook"
                        value={formData.social.facebook}
                        onChange={(e) =>
                            handleSocialChange(
                                "facebook",
                                e.target.value
                            )
                        }
                    />

                    <InputField
                        label="YouTube"
                        name="youtube"
                        value={formData.social.youtube}
                        onChange={(e) =>
                            handleSocialChange(
                                "youtube",
                                e.target.value
                            )
                        }
                    />

                    <InputField
                        label="Telegram"
                        name="telegram"
                        value={formData.social.telegram}
                        onChange={(e) =>
                            handleSocialChange(
                                "telegram",
                                e.target.value
                            )
                        }
                    />

                </div>

            </div>

            {/* FOOTER */}

            <div className="rounded-xl border p-6">

                <h2 className="mb-6 text-xl font-bold">
                    Footer
                </h2>

                <TextareaField
                    label={`Copyright (${activeLanguage})`}
                    name="footerCopyright"
                    rows={3}
                    value={
                        formData.footerCopyright[
                        activeLanguage
                        ]
                    }
                    onChange={(e) =>
                        handleLanguageField(
                            "footerCopyright",
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="flex justify-end">

                <Button
                    type="submit"
                    disabled={saving}
                >
                    {saving
                        ? "Saving..."
                        : "Save Website Settings"}
                </Button>

            </div>

        </form>
    );
}