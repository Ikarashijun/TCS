const syncRequestsRepository = require("../repositories/syncRequestsRepository");

const getAllSyncRequests = async (ideaId) => {
  return await syncRequestsRepository.findAll(ideaId);
};

const createSyncRequest = async (data) => {
  return await syncRequestsRepository.create(data);
};

module.exports = { getAllSyncRequests, createSyncRequest };
