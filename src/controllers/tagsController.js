const tagsService = require("../services/tagsService");

const list = async (req, res) => {
  try {
    const tags = await tagsService.getAllTags();
    res.status(200).json(tags);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { list };
