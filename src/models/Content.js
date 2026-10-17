import mongoose from "mongoose";

const contentSchema = new mongoose.Schema(
  {


    thumbnail: {
      type: String,
      default: "",
    },

    bangla: {
      title: String,
    },

    english: {
      title: String,
    },

    arabic: {
      title: String,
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

    link: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Content ||
  mongoose.model("Content", contentSchema);