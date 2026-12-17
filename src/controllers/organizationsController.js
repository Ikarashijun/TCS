const organizationsService = require("../services/organizationsService");

const list = async (req, res) => {
  try {
    const orgs = await organizationsService.getAllOrganizations();
    res.status(200).json(orgs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { list };
