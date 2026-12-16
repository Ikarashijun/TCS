/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("sync_requests").del();
  await knex("sync_requests").insert([{ idea_id: 1, requester_user_id: 4 }]);
};
