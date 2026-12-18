const knex = require("../../db/knex.js");

const findAll = async () => {
  return await knex.select("*").from("users");
};

module.exports = { findAll };
