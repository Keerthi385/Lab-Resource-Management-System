import mongoose from "mongoose";

const labSchema = new mongoose.Schema(
  {
    labName: {
      type: String,
      required: true,
    },
    labLocation: {
      type: String,
      required: true,
    },
    labCapacity: {
      type: Number,
      required: true,
    },
    powerBackup: {
      type: Boolean,
      required: true,
    },
    internetDetails: {
      type: String,
      bandwidth: Number,
      required: true,
    },
    AVReadiness: {
      type: Boolean,
      required: true,
    },
  },
  { timestamps: true }
);

const Lab = mongoose.model("Lab", labSchema);

export default Lab;
