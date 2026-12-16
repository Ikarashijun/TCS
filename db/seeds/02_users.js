/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("users").del();
  await knex("users").insert([
    { id: 1, organization_id: 1, name: "田中 太郎" },
    { id: 2, organization_id: 2, name: "佐藤 花子" },
    { id: 3, organization_id: 3, name: "鈴木 一郎" },
    { id: 4, organization_id: 4, name: "高橋 美咲" },
  ]);
};
