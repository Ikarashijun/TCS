import {
  Paper,
  Typography,
  Stack,
  Card,
  CardContent,
  CardActions,
  Chip,
  Box,
  Button,
} from "@mui/material";

function SyncList({ matchedIdeas, onOpenSync }) {
  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 1.5 }}>
        あなたに近い構想
      </Typography>

      {matchedIdeas.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          構想メモを投稿すると、近い構想が表示されます。
        </Typography>
      ) : (
        <Stack spacing={1.5}>
          {matchedIdeas.map((item) => (
            <Card key={item.id} variant="outlined" sx={{ textAlign: "left" }}>
              <CardContent sx={{ py: 1.5, "&:last-child": { pb: 1.5 } }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 0.5,
                  }}
                >
                  <Typography variant="subtitle2" fontWeight="bold">
                    {item.title}
                  </Typography>
                  <Chip
                    label={`マッチング率 ${item.matchRate}%`}
                    size="small"
                    color="primary"
                  />
                </Box>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", mb: 0.5 }}
                >
                  部署：{item.organization_name || "未設定"} ／ 担当：
                  {item.user_name || "未設定"}
                </Typography>

                {item.tag && (
                  <Chip
                    label={item.tag}
                    size="small"
                    variant="outlined"
                    sx={{ mb: 0.5 }}
                  />
                )}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ whiteSpace: "pre-wrap" }}
                >
                  {item.memo}
                </Typography>
              </CardContent>
              <CardActions sx={{ pt: 0 }}>
                <Button
                  size="small"
                  onClick={() => onOpenSync && onOpenSync(item)}
                >
                  すり合わせ希望
                </Button>
              </CardActions>
            </Card>
          ))}
        </Stack>
      )}
    </Paper>
  );
}

export default SyncList;
