const mongoose = require("mongoose");

const wordSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      default: "test-user"
    },

    word: {
      type: String,
      required: true,
      unique: true
    },

    definition: {
      type: String,
      required: true
    },

    example: {
      type: String,
      default: "No example available"
    },

    nextReviewDate: {
      type: Date,
      default: Date.now
    },

    reviewInterval: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Word", wordSchema);