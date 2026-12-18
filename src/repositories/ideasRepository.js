const knex = require("../../db/knex.js");

const findAll = async () => {
  return await knex.select("*").from("ideas");
};

const create = async (ideaData) => {
  const [created] = await knex.insert(ideaData).table("ideas").returning("*");
  return created;
};

module.exports = { findAll, create };
