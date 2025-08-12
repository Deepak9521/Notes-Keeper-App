const mongoose = require("mongoose")

/**
 * Note model schema
 * Handles note data with user association and tagging system
 */
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      maxlength: [5000, "Content cannot exceed 5000 characters"],
    },
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
        maxlength: [20, "Tag cannot exceed 20 characters"],
      },
    ],
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
)

// Index for better search performance
noteSchema.index({ userId: 1, createdAt: -1 })
noteSchema.index({ title: "text", content: "text" })
noteSchema.index({ tags: 1 })

// Remove duplicate tags before saving
noteSchema.pre("save", function (next) {
  if (this.tags) {
    // Remove duplicates and empty tags
    this.tags = [...new Set(this.tags.filter((tag) => tag.trim().length > 0))]
  }
  next()
})

module.exports = mongoose.model("Note", noteSchema)
