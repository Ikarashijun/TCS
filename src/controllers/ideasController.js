const ideasService = require("../services/ideasService");

const list = async (req, res) => {
  try {
    const ideas = await ideasService.getAllIdeas();
    res.status(200).json(ideas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const created = await ideasService.createIdea(req.body);
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { list, create };
