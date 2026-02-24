const mongoose = require("mongoose");

const OptionSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
    },
    percent: {
      type: String,
      required: true,
    },

  },
  { _id: false }
);

const TrendingSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },

    question: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      lowercase: true,
      enum: ["trending"]
    },

    options: {
      type: [OptionSchema],
      required: true,
    },

    volume: {
      type: String,
      required: true,
    },

    rewards: {
      type: String,
      required: true,
    },

    yes: {
      type: String,
      default: "Yes",
    },

    no: {
      type: String,
      default: "No",
    },

    design: {
      type: String,
      required: true,
    },

    img: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      default: Date.now  
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trending", TrendingSchema);

