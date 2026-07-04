import mongoose from "mongoose";

const contentSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        "khutbah",
        "lecture",
        "dars",
        "series",
        "interview",
        "short-video",
      ],
      required: true,
    },

    thumbnail: {
      type: String,
      default: "",
    },

    bangla: {
      title: String,
      description: String,
    },

    english: {
      title: String,
      description: String,
    },

    arabic: {
      title: String,
      description: String,
    },

    speaker: {
      type: String,
      default: "",
    },

    mosque: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      default: "",
    },

    country: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "",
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

    tags: [
      {
        type: String,
      },
    ],

    featured: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    publishDate: Date,
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Content ||
  mongoose.model("Content", contentSchema);