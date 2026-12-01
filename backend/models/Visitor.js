
const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    visitorId: {
      type: String,
      required: true,
    },

    device: {
      type: String,
    },

    browser: {
      type: String,
    },

    operatingSystem: {
      type: String,
    },

    screenResolution: {
      type: String,
    },

    networkType: {
      type: String,
    },

    pagesVisited: [
      {
        type: String,
      },
    ],

    totalTimeSpent: {
      type: Number,
      default: 0,
    },

    totalClicks: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Visitor", visitorSchema);
