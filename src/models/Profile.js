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

    teachers: [
      {
        name: String,
        institute: String,
        country: String,
        period: String,
      },
    ],

    responsibilities: [
      {
        organization: String,
        designation: String,
        country: String,
        from: String,
        to: String,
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

      instagram: {
        type: String,
        default: "",
      },

      linkedin: {
        type: String,
        default: "",
      },

      tiktok: {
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

    whatsapp: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    officeAddress: {
      type: String,
      default: "",
    },

    country: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      default: "",
    },

    googleMap: {
      type: String,
      default: "",
    },

    officeHours: {
      type: String,
      default: "",
    },

    seo: {
      keywords: {
        type: String,
        default: "",
      },

      canonicalUrl: {
        type: String,
        default: "",
      },

      robots: {
        type: String,
        default: "index",
      },

      ogImage: {
        type: String,
        default: "",
      },

      bangla: {
        seoTitle: String,
        metaDescription: String,
      },

      english: {
        seoTitle: String,
        metaDescription: String,
      },

      arabic: {
        seoTitle: String,
        metaDescription: String,
      },
    },

    settings: {
      status: {
        type: String,
        enum: ["published", "draft"],
        default: "published",
      },

      featured: {
        type: Boolean,
        default: true,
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
        default: "bangla",
      },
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
