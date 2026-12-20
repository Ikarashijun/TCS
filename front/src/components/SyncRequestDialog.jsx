import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  TextField,
  Stack,
  Divider,
  Typography,
} from "@mui/material";

function SyncRequestDialog({ open, idea, onClose, onCreated }) {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open || !idea) return;

    fetch(`/api/sync-requests?idea_id=${idea.id}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setRequests(data));
  }, [open, idea]);

  const handleClose = () => {
    setRequests([]);
    setMessage("");
    onClose && onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!idea) return;

    await fetch("/api/sync-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idea_id: idea.id,
        message: message.trim(),
      }),
    });

    onCreated && onCreated();
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Sync Requests{idea ? `：${idea.title}` : ""}</DialogTitle>
      <DialogContent dividers>
        {requests.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            まだリクエストはありません。
          </Typography>
        ) : (
          <List dense>
            {requests.map((req) => (
              <ListItem key={req.id} divider>
                <ListItemText primary={req.message || `Request #${req.id}`} />
              </ListItem>
            ))}
          </List>
        )}

        <Divider sx={{ my: 2 }} />

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="メッセージ"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              fullWidth
              size="small"
            />
            <Button
              type="submit"
              variant="contained"
              sx={{ alignSelf: "flex-start" }}
            >
              リクエスト送信
            </Button>
          </Stack>
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>閉じる</Button>
      </DialogActions>
    </Dialog>
  );
}

export default SyncRequestDialog;
