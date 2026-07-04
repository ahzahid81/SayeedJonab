import mongoose from "mongoose";

const websiteSettingsSchema = new mongoose.Schema(
    {
        websiteName: {
            bangla: {
                type: String,
                default: "",
            },

            english: {
                type: String,
                default: "",
            },

            arabic: {
                type: String,
                default: "",
            },
        },

        logo: {
            type: String,
            default: "",
        },

        favicon: {
            type: String,
            default: "",
        },

        email: {
            type: String,
            default: "",
            trim: true,
        },

        phone: {
            type: String,
            default: "",
            trim: true,
        },

        whatsapp: {
            type: String,
            default: "",
            trim: true,
        },

        address: {
            bangla: {
                type: String,
                default: "",
            },

            english: {
                type: String,
                default: "",
            },

            arabic: {
                type: String,
                default: "",
            },
        },

        social: {
            facebook: {
                type: String,
                default: "",
            },

            youtube: {
                type: String,
                default: "",
            },

            telegram: {
                type: String,
                default: "",
            },
        },

        footerCopyright: {
            bangla: {
                type: String,
                default: "",
            },

            english: {
                type: String,
                default: "",
            },

            arabic: {
                type: String,
                default: "",
            },
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.WebsiteSettings ||
    mongoose.model(
        "WebsiteSettings",
        websiteSettingsSchema
    );