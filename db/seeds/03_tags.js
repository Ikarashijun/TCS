/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("tags").del();
  await knex("tags").insert([
    { id: 1, name: "AGV・自律搬送" },
    { id: 2, name: "AI検査" },
    { id: 3, name: "省人化" },
    { id: 4, name: "協働ロボット" },
    { id: 5, name: "兆候管理" },
    { id: 6, name: "省エネ" },
    { id: 7, name: "フィジカルAI" },
  ]);
};
