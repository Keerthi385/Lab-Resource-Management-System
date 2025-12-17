import mongoose from "mongoose";

const computerSchema = new mongoose.Schema({
  labId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Lab",
    required: true
  },
  computerTag: {
    type: String,
    required: true
  },
  audioReadiness: {
    type: Boolean,
    required: true
  },
  videoReadiness: {
    type: Boolean,
    requied: true
  },
  NICSpeed: {
    type: String,
    required: true
  },
  computerStatus: {
    type: String,
    required: true
  }
}, {timestamps: true})

const Computer = mongoose.model("Computer", computerSchema);

export default Computer;