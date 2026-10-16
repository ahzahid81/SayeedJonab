import mongoose from "mongoose";

const programSchema = new mongoose.Schema(
  {
    banner: {
      type: String,
      default: "",
    },

    type: {
      type: String,
      enum: [
        "conference",
        "friday-khutbah",
        "public-lecture",
        "seminar",
        "course",
        "dawah-tour",
        "ramadan-program",
        "hajj-program",
        "umrah-program",
      ],
      default: "conference",
    },

    bangla: {
      title: String,
      shortDescription: String,
      description: String,
    },

    english: {
      title: String,
      shortDescription: String,
      description: String,
    },

    arabic: {
      title: String,
      shortDescription: String,
      description: String,
    },

    programDate: {
      type: Date,
      required: true,
    },

    startTime: {
      type: String,
      default: "",
    },

    endTime: {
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

    venue: {
      type: String,
      default: "",
    },

    googleMap: {
      type: String,
      default: "",
    },

    organizer: {
      type: String,
      default: "",
    },

    registrationUrl: {
      type: String,
      default: "",
    },

    facebookEventUrl: {
      type: String,
      default: "",
    },

    youtubeLiveUrl: {
      type: String,
      default: "",
    },

    featured: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: [
        "draft",
        "published",
        "completed",
        "cancelled",
      ],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Program ||
  mongoose.model("Program", programSchema);