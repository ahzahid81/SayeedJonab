import mongoose from "mongoose";

const translationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "",
      trim: true,
    },

    shortDescription: {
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

const programSchema = new mongoose.Schema(
  {
    banner: {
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
      default: "conference",
      trim: true,
    },

    programDate: {
      type: Date,
      default: null,
    },

    startTime: {
      type: String,
      default: "",
    },

    venue: {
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

    organizer: {
      type: String,
      default: "",
      trim: true,
    },

    googleMap: {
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
        "published",
        "draft",
        "completed",
        "cancelled",
      ],
      default: "published",
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

export default mongoose.models.Program ||
  mongoose.model("Program", programSchema);
