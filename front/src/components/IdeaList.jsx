import { Stack, Typography } from "@mui/material";
import IdeaCard from "./IdeaCard";

function IdeaList({ ideas, onOpenSync }) {
  if (ideas.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        アイディアがまだ登録されていません。
      </Typography>
    );
  }

  return (
    <Stack spacing={2}>
      {ideas.map((idea) => (
        <IdeaCard key={idea.id} idea={idea} onOpenSync={onOpenSync} />
      ))}
    </Stack>
  );
}

export default IdeaList;
