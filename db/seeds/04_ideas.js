/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("ideas").del();
  await knex("ideas").insert([
    {
      id: 1,
      organization_id: 2,
      user_id: 2,
      process_name: "組立",
      title: "自律搬送AGVによる部品供給の無人化構想",
      memo: "ライン間の段取り替え搬送をAGVに置き換えたい。まだ仕様検討前の段階です。",
      created_at: new Date("2026-12-16T10:00:00Z"),
    },
    {
      id: 2,
      organization_id: 3,
      user_id: 3,
      process_name: "ボデー",
      title: "スポット溶接打点のAI画像外観検査の導入検討",
      memo: "目視検査の負荷が高いため、カメラによる自動判定をPoCレベルで試したい。",
      created_at: new Date("2026-12-14T15:00:00Z"),
    },
    {
      id: 3,
      organization_id: 4,
      user_id: 4,
      process_name: "全工程共通",
      title: "既存PLCからの稼働データ収集と予知保全ダッシュボード化",
      memo: "各工場でバラバラに作っている稼働監視の仕組みを共通基盤化できないか検討中。",
      created_at: new Date("2026-12-18T18:00:00Z"),
    },
  ]);
};
