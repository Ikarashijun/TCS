/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("sync_requests", (table) => {
    table.increments("id").primary();
    table.integer("idea_id").notNullable();
    table.foreign("idea_id").references("ideas.id");
    table.integer("requester_user_id").notNullable();
    table.foreign("requester_user_id").references("users.id");
    table.timestamp("created_at").defaultTo(knex.fn.now()).notNullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("sync_requests");
};
