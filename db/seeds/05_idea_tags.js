/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("idea_tags").del();
  await knex("idea_tags").insert([
    { idea_id: 1, tag_id: 1 },
    { idea_id: 1, tag_id: 3 },
    { idea_id: 2, tag_id: 2 },
    { idea_id: 2, tag_id: 3 },
    { idea_id: 3, tag_id: 5 },
    { idea_id: 3, tag_id: 6 },
  ]);
};
