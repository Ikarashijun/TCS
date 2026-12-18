const knex = require("../../db/knex.js");
//?idea_id=1 のような条件が来たときだけ WHERE idea_id = 1 を付け、来なければ全件取得
const findAll = async (ideaId = null) => {
  const query = knex.select("*").from("sync_requests");
  if (ideaId) {
    query.where("idea_id", ideaId);
  }
  return await query;
};

const create = async (requestsData) => {
  const [created] = await knex
    .insert(requestsData)
    .table("sync_requests")
    .returning("*");
  return created;
};

module.exports = { findAll, create };
