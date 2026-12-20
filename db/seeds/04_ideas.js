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
      organization_id: 1,
      user_id: 1,
      process_name: "ボデー",
      title: "ボデー溶接打点の画像自動検査",
      memo: "カメラ画像からスポット溶接の品質不良をリアルタイム判定し、手直し工程を短縮したい。",
      created_at: new Date("2026-12-16T11:30:00Z"),
    },
    {
      id: 3,
      organization_id: 1,
      user_id: 3,
      process_name: "プレス",
      title: "プレス金型の異常振動予兆検知",
      memo: "加速度センサーで金型摩耗や異常振動を事前検知し、突発停止を減らす構想です。",
      created_at: new Date("2026-12-17T09:00:00Z"),
    },
    {
      id: 4,
      organization_id: 2,
      user_id: 2,
      process_name: "塗装",
      title: "塗装ブースのエネルギー最適化制御",
      memo: "温湿度センサーと連動して空調・乾燥炉の出力を自動調整し、電力消費を抑えたい。",
      created_at: new Date("2026-12-17T14:00:00Z"),
    },
    {
      id: 5,
      organization_id: 1,
      user_id: 1,
      process_name: "全工程共通",
      title: "AGV搬送経路のリアルタイム最適化",
      memo: "工程間の渋滞状況に応じて搬送ロボットのルートを動的変更し、供給遅延を解消したい。",
      created_at: new Date("2026-12-16T10:00:00Z"),
    },
    {
      id: 6,
      organization_id: 2,
      user_id: 3,
      process_name: "ボデー",
      title: "ボデー部品の搬入ラベル自動照合",
      memo: "固定カメラで部品ラベルを読み取り、誤投入をライン投入前に防止したい。",
      created_at: new Date("2026-12-14T16:00:00Z"),
    },
  ]);
};
