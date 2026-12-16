/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("idea_tags", function (table) {
    table.integer("idea_id").notNullable();
    table.foreign("idea_id").references("ideas.id");
    table.integer("tag_id").notNullable();
    table.foreign("tag_id").references("tags.id");
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("idea_tags");
};
