/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

exports.seed = async function (knex) {
  await knex("organizations").del();
  await knex("organizations").insert([
    { id: 1, company_name: "A社", department_name: "組立生技部" },
    { id: 2, company_name: "A社", department_name: "横断生技部" },
    { id: 3, company_name: "A社", department_name: "塗装生技部" },
    { id: 4, company_name: "A社", department_name: "横串生技部" },
  ]);
};
