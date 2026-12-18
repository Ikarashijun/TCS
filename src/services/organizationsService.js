const organizationsRepository = require("../repositories/organizationsRepository");

const getAllOrganizations = async () => {
  return await organizationsRepository.findAll();
};

module.exports = { getAllOrganizations };
