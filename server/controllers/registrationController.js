const Event = require("../models/Event");
const Registration = require("../models/Registration");

const registerEvent = async (req, res) => {
  const event = await Event.findById(req.params.eventId);

  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }

  if (event.availableSeats <= 0) {
    res.status(400);
    throw new Error("No seats available");
  }

  event.availableSeats -= 1;
  await event.save();

  await Registration.create({
    user: req.user._id,
    event: event._id,
  });

  res.json({ message: "Registered successfully" });
};

const cancelRegistration = async (req, res) => {
  await Registration.findOneAndDelete({
    user: req.user._id,
    event: req.params.eventId,
  });

  const event = await Event.findById(req.params.eventId);
  event.availableSeats += 1;
  await event.save();

  res.json({ message: "Registration cancelled" });
};

const getMyEvents = async (req, res) => {
  const registrations = await Registration.find({
    user: req.user._id,
  }).populate("event");

  res.json(registrations);
};

module.exports = {
  registerEvent,
  cancelRegistration,
  getMyEvents,
};
