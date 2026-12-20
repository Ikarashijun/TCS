import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Button,
} from "@mui/material";

function IdeaCard({ idea, onOpenSync }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {idea.title}
        </Typography>
        {idea.tag && <Chip label={idea.tag} size="small" sx={{ mb: 1 }} />}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ whiteSpace: "pre-wrap" }}
        >
          {idea.memo}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => onOpenSync && onOpenSync(idea)}>
          すり合わせ希望
        </Button>
      </CardActions>
    </Card>
  );
}

export default IdeaCard;
