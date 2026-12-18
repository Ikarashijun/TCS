const tagsRepository = require("../repositories/tagsRepository");

const getAllTags = async () => {
  return await tagsRepository.findAll();
};

module.exports = { getAllTags };
