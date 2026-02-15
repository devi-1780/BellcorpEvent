const express = require("express");
const {
  registerEvent,
  cancelRegistration,
  getMyEvents,
} = require("../controllers/registrationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/my-events", protect, getMyEvents);
router.post("/:eventId/register", protect, registerEvent);
router.delete("/:eventId/cancel", protect, cancelRegistration);

module.exports = router;
