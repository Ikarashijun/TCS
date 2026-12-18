import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

export function IdeaList() {
  //ideasテーブルにまだ何もなければ、「まだ投稿されていません」を出力

  return (
    <Box sx={{ width: "100%" }}>
      <Stack spacing={2}>
        <Item>ここにideasを配置する</Item>
        <Item>ここにideasを配置する</Item>
        <Item>ここにideasを配置する</Item>
      </Stack>
    </Box>
  );
}
