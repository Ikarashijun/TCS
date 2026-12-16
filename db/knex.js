const knex = require("knex");
const knexfile = require("../knexfile");

const environment = process.env.NODE_ENV || "development";
const db = knex(knexfile[environment]); //knexfile[environment] と書くことで、開発環境では development の設定を、Render 本番環境（NODE_ENV=production）では production の設定を自動で選び出して接続できる

module.exports = db;

// const config = require('../knexfile');
// const knex = require('knex')(config);

// module.exports = knex;
