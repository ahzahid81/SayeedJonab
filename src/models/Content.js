import mongoose from "mongoose";

const translationSchema = new mongoose.Schema(
  {
    title: {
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

const contentSchema = new mongoose.Schema(
  {
    thumbnail: {
      type: String,
      default: "",
    },

    bangla: {
      type: translationSchema,
      default: () => ({}),
    },

    english: {
      type: translationSchema,
      default: () => ({}),
    },

    arabic: {
      type: translationSchema,
      default: () => ({}),
    },

    type: {
      type: String,
      default: "khutbah",
      trim: true,
    },

    speaker: {
      type: String,
      default: "",
      trim: true,
    },

    mosque: {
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

    category: {
      type: String,
      default: "",
      trim: true,
    },

    tags: {
      type: [String],
      default: [],
    },

    publishDate: {
      type: Date,
      default: Date.now,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },

    youtubeUrl: {
      type: String,
      default: "",
    },

    facebookUrl: {
      type: String,
      default: "",
    },

    audioUrl: {
      type: String,
      default: "",
    },

    pdfUrl: {
      type: String,
      default: "",
    },

    link: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

export default mongoose.models.Content ||
  mongoose.model("Content", contentSchema);
