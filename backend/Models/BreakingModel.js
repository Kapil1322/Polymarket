const mongoose = require("mongoose");

// Sub-schema for options (Yes / No / Multiple outcomes)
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

const BreakingSchema = new mongoose.Schema(
  {
    id: {
      type: Number, 
      required: true,
      unique: true,
    },

    question: {
      type: String,
      required: true,
    },

    options: {
      type: [OptionSchema],
      required: true,
    },

    volume: {
      type: String, // "$1.2M"
      required: true,
    },

    rewards: {
      type: String, // "$50k"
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
      type: String, // UI theme / card style
      required: true,
    },

    img: {
      type: String, // image URL
      required: true,
    },

    category: {
      type: String,
      default: "breaking", // breaking | politics | war | elections
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    active: {
      type: Boolean,
      required: true,
    },

    closed: {
      type: Boolean,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Breaking", BreakingSchema);
