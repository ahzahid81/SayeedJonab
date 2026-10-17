import mongoose from "mongoose";

const programSchema = new mongoose.Schema(
  {
    banner: {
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

    programDate: {
      type: String,
      default: "",
    },

    startTime: {
      type: String,
      default: "",
    },

    endTime: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Program ||
  mongoose.model("Program", programSchema);