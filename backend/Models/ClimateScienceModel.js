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

const ClimateScienceSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    question: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      lowercase: true,
      enum: ["climate-science"]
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

    category: {
      type: String,
      enum: ["climate-science"],
      required: true,
      lowercase: true
    },

    date: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("climate-science", ClimateScienceSchema);

