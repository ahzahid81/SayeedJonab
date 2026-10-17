import mongoose from "mongoose";

const languageSchema = new mongoose.Schema(
  {
    name: {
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


  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Biography ||
  mongoose.model("Biography", biographySchema);
