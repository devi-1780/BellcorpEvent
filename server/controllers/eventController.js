const Event = require("../models/Event");

const getEvents = async (req, res) => {
  const { search, location, category, page = 1 } = req.query;

  const query = {};

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  if (location) query.location = location;
  if (category) query.category = category;

  const events = await Event.find(query)
    .sort({ date: 1 })
    .skip((page - 1) * 10)
    .limit(10);

  res.json(events);
};

const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }
  res.json(event);
};

module.exports = { getEvents, getEventById };
