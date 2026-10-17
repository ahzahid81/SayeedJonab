import mongoose from "mongoose";

const languageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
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

const educationSchema = new mongoose.Schema(
  {
    degree: {
      type: String,
      default: "",
      trim: true,
    },

    institute: {
      type: String,
      default: "",
      trim: true,
    },

    country: {
      type: String,
      default: "",
      trim: true,
    },

    year: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    _id: false,
  }
);

const teacherSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
      trim: true,
    },

    institute: {
      type: String,
      default: "",
      trim: true,
    },

    country: {
      type: String,
      default: "",
      trim: true,
    },

    period: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    _id: false,
  }
);

const responsibilitySchema = new mongoose.Schema(
  {
    organization: {
      type: String,
      default: "",
      trim: true,
    },

    designation: {
      type: String,
      default: "",
      trim: true,
    },

    country: {
      type: String,
      default: "",
      trim: true,
    },

    from: {
      type: String,
      default: "",
      trim: true,
    },

    to: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    _id: false,
  }
);

const socialLinksSchema = new mongoose.Schema(
  {
    website: { type: String, default: "" },
    facebook: { type: String, default: "" },
    youtube: { type: String, default: "" },
    x: { type: String, default: "" },
    instagram: { type: String, default: "" },
    telegram: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    tiktok: { type: String, default: "" },
  },
  {
    _id: false,
  }
);

const seoLanguageSchema = new mongoose.Schema(
  {
    seoTitle: {
      type: String,
      default: "",
      trim: true,
    },

    metaDescription: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    _id: false,
  }
);

const seoSchema = new mongoose.Schema(
  {
    keywords: {
      type: String,
      default: "",
      trim: true,
    },

    canonicalUrl: {
      type: String,
      default: "",
      trim: true,
    },

    robots: {
      type: String,
      enum: ["index", "noindex"],
      default: "index",
    },

    ogImage: {
      type: String,
      default: "",
    },

    bangla: {
      type: seoLanguageSchema,
      default: () => ({}),
    },

    english: {
      type: seoLanguageSchema,
      default: () => ({}),
    },

    arabic: {
      type: seoLanguageSchema,
      default: () => ({}),
    },
  },
  {
    _id: false,
  }
);

const settingsSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },

    featured: {
      type: Boolean,
      default: false,
    },

    showOnHomepage: {
      type: Boolean,
      default: true,
    },

    showContact: {
      type: Boolean,
      default: true,
    },

    showSocialLinks: {
      type: Boolean,
      default: true,
    },

    defaultLanguage: {
      type: String,
      enum: ["bangla", "english", "arabic"],
      default: "bangla",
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
      default: () => ({}),
    },

    english: {
      type: languageSchema,
      default: () => ({}),
    },

    arabic: {
      type: languageSchema,
      default: () => ({}),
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
      trim: true,
    },

    nationality: {
      type: String,
      default: "",
      trim: true,
    },

    currentPosition: {
      type: String,
      default: "",
      trim: true,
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
      type: String,
      default: "",
      trim: true,
    },

    officeAddress: {
      type: String,
      default: "",
      trim: true,
    },

    city: {
      type: String,
      default: "",
      trim: true,
    },

    country: {
      type: String,
      default: "",
      trim: true,
    },

    googleMap: {
      type: String,
      default: "",
      trim: true,
    },

    officeHours: {
      type: String,
      default: "",
      trim: true,
    },

    socialLinks: {
      type: socialLinksSchema,
      default: () => ({}),
    },

    education: {
      type: [educationSchema],
      default: [],
    },

    teachers: {
      type: [teacherSchema],
      default: [],
    },

    responsibilities: {
      type: [responsibilitySchema],
      default: [],
    },

    seo: {
      type: seoSchema,
      default: () => ({}),
    },

    settings: {
      type: settingsSchema,
      default: () => ({}),
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

export default mongoose.models.Biography ||
  mongoose.model("Biography", biographySchema);
