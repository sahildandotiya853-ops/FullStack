import mongoose from "mongoose";

const helpSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true
    }
  },
  { timestamps: true }
);

const Help = mongoose.model("Help", helpSchema);

export { Help }


