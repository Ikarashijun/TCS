const usersRepository = require("../repositories/usersRepository");

const getAllUsers = async () => {
  return await usersRepository.findAll();
};

module.exports = { getAllUsers };
