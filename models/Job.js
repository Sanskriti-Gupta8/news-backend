
const mongoose = require("mongoose");

const BlogSchema = mongoose.Schema(
  {
    title: {
      type: String,
      maxlength: 50,
      required: [true, "Please provide Company Name"],
    },
    content: {
      type: String,
      maxlength: 100,
      required: [true, "Please provide position"],
    },
    category: {
      type: String,
      enum: ["All","Entertainment","Business","Technology","Health","Politics"],
      default: "pending",
    },
    desc: {
      type: String,
    },
    createdBy: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: [true, "Please provide User"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", BlogSchema);
