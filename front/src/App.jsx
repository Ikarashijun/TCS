import { useEffect, useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import Header from "./components/Header";
import IdeaForm from "./components/IdeaForm";
import IdeaList from "./components/IdeaList";
import SyncList from "./components/SyncList";
import SyncRequestDialog from "./components/SyncRequestDialog";

function App() {
  const [ideas, setIdeas] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [users, setUsers] = useState([]);
  const [matchedIdeas, setMatchedIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);

  const fetchIdeas = async () => {
    const res = await fetch("/api/ideas");
    const data = await res.json();
    setIdeas(data);
    return data;
  };

  useEffect(() => {
    fetch("/api/ideas")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setIdeas(data));

    fetch("/api/organizations")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setOrganizations(data));

    fetch("/api/users")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setUsers(data));
  }, []);

  // 構想メモに部署名・ユーザー名を付与（APIで書くべきかも、後でリファクタリング）
  const attachMeta = (idea) => {
    const org = organizations.find((o) => o.id === idea.organization_id);
    const user = users.find((u) => u.id === idea.user_id);
    const result = { ...idea }; //元データを書き換えないようにコピー

    if (!result.organization_name && org) {
      result.organization_name = org.department_name;
    }

    if (!result.user_name && user) {
      result.user_name = user.name;
    }

    return result;
  };

  // 投稿完了時に一覧を再取得し、「あなたに近い構想」を3件表示（APIのサービス層に後で入れる）
  const handleIdeaCreated = async (created) => {
    // 最新の一覧を取得する
    const latestIdeas = await fetchIdeas();

    // 自分が今投稿したものを候補から除く
    let candidates = latestIdeas;
    if (created && created.id) {
      candidates = latestIdeas.filter((idea) => idea.id !== created.id);
    }

    // 1件ずつ部署名・担当者名を付け、マッチング率を計算する
    const scored = [];
    for (const idea of candidates) {
      const ideaWithMeta = attachMeta(idea);

      let matchRate = 40;
      if (
        created &&
        created.process_name &&
        idea.process_name === created.process_name
      ) {
        matchRate = matchRate + 30;
      }

      scored.push({
        ...ideaWithMeta,
        matchRate: matchRate,
      });
    }

    // マッチング率が高い順に並べ替える
    scored.sort((a, b) => b.matchRate - a.matchRate);

    // 上位3件だけを取り出して画面に反映する
    const topThree = scored.slice(0, 3);
    setMatchedIdeas(topThree);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      <Header />

      <Box sx={{ display: "flex", gap: 2, p: 2, alignItems: "flex-start" }}>
        {/* 左カラム：構想メモ投稿 + あなたに近い構想 */}
        <Box sx={{ flex: 7, display: "flex", flexDirection: "column", gap: 2 }}>
          <IdeaForm onCreated={handleIdeaCreated} />
          <SyncList matchedIdeas={matchedIdeas} onOpenSync={setSelectedIdea} />
        </Box>

        {/* 右カラム：構想メモ一覧（全件・縦スクロール） */}
        <Paper
          variant="outlined"
          sx={{
            bgcolor: "background.paper",
            boxShadow: 1,
            borderRadius: 2,
            p: 2,
            minWidth: 300,
          }}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            構想メモ一覧
          </Typography>
          <Box sx={{ overflowY: "auto", flexGrow: 1, pr: 1 }}>
            <IdeaList ideas={ideas} onOpenSync={setSelectedIdea} />
          </Box>
        </Paper>
      </Box>

      <SyncRequestDialog
        open={Boolean(selectedIdea)}
        idea={selectedIdea}
        onClose={() => setSelectedIdea(null)}
        onCreated={fetchIdeas}
      />
    </Box>
  );
}

export default App;
