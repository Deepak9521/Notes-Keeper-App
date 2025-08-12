const express = require("express")
const { body, validationResult } = require("express-validator")
const Note = require("../models/Note")
const auth = require("../middleware/auth")

const router = express.Router()

/**
 * @route   GET /api/notes
 * @desc    Get all notes for the authenticated user
 * @access  Private
 */
router.get("/", auth, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user._id }).sort({ updatedAt: -1 })

    res.json(notes)
  } catch (error) {
    console.error("Get notes error:", error.message)
    res.status(500).json({ message: "Server error while fetching notes" })
  }
})

/**
 * @route   GET /api/notes/:id
 * @desc    Get a specific note by ID
 * @access  Private
 */
router.get("/:id", auth, async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user._id,
    })

    if (!note) {
      return res.status(404).json({ message: "Note not found" })
    }

    res.json(note)
  } catch (error) {
    console.error("Get note error:", error.message)
    if (error.name === "CastError") {
      return res.status(404).json({ message: "Note not found" })
    }
    res.status(500).json({ message: "Server error while fetching note" })
  }
})

/**
 * @route   POST /api/notes
 * @desc    Create a new note
 * @access  Private
 */
router.post(
  "/",
  [
    auth,
    body("title").trim().isLength({ min: 1, max: 100 }).withMessage("Title must be between 1 and 100 characters"),
    body("content").trim().isLength({ min: 1, max: 5000 }).withMessage("Content must be between 1 and 5000 characters"),
    body("tags").optional().isArray().withMessage("Tags must be an array"),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const { title, content, tags } = req.body

      // Create new note
      const note = new Note({
        title,
        content,
        tags: tags || [],
        userId: req.user._id,
      })

      await note.save()

      res.status(201).json({
        message: "Note created successfully",
        note,
      })
    } catch (error) {
      console.error("Create note error:", error.message)
      res.status(500).json({ message: "Server error while creating note" })
    }
  },
)

/**
 * @route   PUT /api/notes/:id
 * @desc    Update a note
 * @access  Private
 */
router.put(
  "/:id",
  [
    auth,
    body("title")
      .optional()
      .trim()
      .isLength({ min: 1, max: 100 })
      .withMessage("Title must be between 1 and 100 characters"),
    body("content")
      .optional()
      .trim()
      .isLength({ min: 1, max: 5000 })
      .withMessage("Content must be between 1 and 5000 characters"),
    body("tags").optional().isArray().withMessage("Tags must be an array"),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const { title, content, tags } = req.body

      // Find and update note
      const note = await Note.findOneAndUpdate(
        { _id: req.params.id, userId: req.user._id },
        {
          ...(title && { title }),
          ...(content && { content }),
          ...(tags !== undefined && { tags }),
        },
        { new: true, runValidators: true },
      )

      if (!note) {
        return res.status(404).json({ message: "Note not found" })
      }

      res.json({
        message: "Note updated successfully",
        note,
      })
    } catch (error) {
      console.error("Update note error:", error.message)
      if (error.name === "CastError") {
        return res.status(404).json({ message: "Note not found" })
      }
      res.status(500).json({ message: "Server error while updating note" })
    }
  },
)

/**
 * @route   DELETE /api/notes/:id
 * @desc    Delete a note
 * @access  Private
 */
router.delete("/:id", auth, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    })

    if (!note) {
      return res.status(404).json({ message: "Note not found" })
    }

    res.json({ message: "Note deleted successfully" })
  } catch (error) {
    console.error("Delete note error:", error.message)
    if (error.name === "CastError") {
      return res.status(404).json({ message: "Note not found" })
    }
    res.status(500).json({ message: "Server error while deleting note" })
  }
})

module.exports = router
