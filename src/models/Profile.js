import mongoose from "mongoose";

const languageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      default: "",
      trim: true,
    },

    shortBio: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    _id: false,
  }
);

const biographySchema = new mongoose.Schema(
  {
    bangla: {
      type: languageSchema,
      required: true,
    },

    english: {
      type: languageSchema,
      required: true,
    },

    arabic: {
      type: languageSchema,
      required: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    coverImage: {
      type: String,
      default: "",
    },

    dateOfBirth: {
      type: String,
      default: "",
    },

    nationality: {
      type: String,
      default: "",
    },

    currentPosition: {
      type: String,
      default: "",
    },

    education: [
      {
        degree: String,
        institute: String,
        country: String,
        year: String,
      },
    ],

    socialLinks: {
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

      x: {
        type: String,
        default: "",
      },

      website: {
        type: String,
        default: "",
      },
    },

    email: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Biography ||
  mongoose.model("Biography", biographySchema);