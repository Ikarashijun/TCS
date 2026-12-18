const syncRequestService = require("../services/syncRequestsService");

const list = async (req, res) => {
  try {
    const numIdeaId = Number(req.query.idea_id);
    const ideaId = numIdeaId ? numIdeaId : null;
    const requests = await syncRequestService.getAllSyncRequests(ideaId);
    res.status(200).json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const created = await syncRequestService.createSyncRequest(req.body);
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { list, create };
