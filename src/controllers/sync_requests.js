// const syncRequestService = require("../services/syncRequestService");

// const list = async (req, res) => {
//   try {
//     // const ideaId = req.query.idea_id ? Number(req.query.idea_id) : null;
//     const numIdeaId = Number(req.query.idea_id);
//     const ideaId = numIdeaId ? numIdeaId : null;
//     const requests = await syncRequestService.getSyncRequests(ideaId);
//     res.status(200).json(requests);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

// const create = async (req, res) => {
//   try {
//     const created = await syncRequestService.createSyncRequest(req.body);
//     res.status(201).json(created);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

// module.exports = { list, create };
