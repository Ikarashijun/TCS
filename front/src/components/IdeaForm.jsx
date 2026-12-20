import { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Box,
  Chip,
  MenuItem,
} from "@mui/material";

// ここも本来APIから取得するようにリファクタリング必要
const PROCESSES = ["ボデー", "プレス", "組立", "塗装", "全工程共通"];

function IdeaForm({ onCreated }) {
  const [title, setTitle] = useState("");
  const [processName, setProcessName] = useState("全工程共通");
  const [tags, setTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [memo, setMemo] = useState("");

  useEffect(() => {
    fetch("/api/tags")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setTags(data));
  }, []);

  const handleToggleTag = (tagName) => {
    if (selectedTags.includes(tagName)) {
      // すでに選ばれていれば取り除く
      const nextTags = selectedTags.filter((t) => t !== tagName);
      setSelectedTags(nextTags);
    } else {
      // まだ選ばれていなければ追加する
      const nextTags = [...selectedTags, tagName];
      setSelectedTags(nextTags);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const payload = {
      title,
      process_name: processName,
      tag: selectedTags.join(", "),
      memo,
    };

    const res = await fetch("/api/ideas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const created = res.ok ? await res.json() : null;

    // リクエスト送信後、状態を初期状態にリセット
    setTitle("");
    setProcessName("全工程共通");
    setSelectedTags([]);
    setMemo("");
    if (onCreated) {
      const ideaData = created ? created : payload;
      onCreated(ideaData);
    }
  };

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        構想メモ投稿
      </Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="一言構想"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            fullWidth
          />

          <TextField
            select
            label="工程"
            value={processName}
            onChange={(e) => setProcessName(e.target.value)}
            fullWidth
          >
            {PROCESSES.map((proc) => (
              <MenuItem key={proc} value={proc}>
                {proc}
              </MenuItem>
            ))}
          </TextField>

          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
              技術タグ
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {tags.map((t) => {
                const label = typeof t === "string" ? t : t.name;
                const key = typeof t === "string" ? t : t.id;
                const selected = selectedTags.includes(label);
                return (
                  <Chip
                    key={key}
                    label={label}
                    size="small"
                    clickable
                    color={selected ? "primary" : "default"}
                    variant={selected ? "filled" : "outlined"}
                    onClick={() => handleToggleTag(label)}
                  />
                );
              })}
            </Box>
          </Box>

          <TextField
            label="メモ"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            multiline
            rows={3}
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            sx={{ alignSelf: "flex-start" }}
          >
            投稿する
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}

export default IdeaForm;
