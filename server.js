const path = require("path");
const express = require("express");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT || 3000;

// const ideasController = require("./src/controllers/ideasController");
const organizationsController = require("./src/controllers/organizationsController");
const usersController = require("./src/controllers/usersController");
const tagsController = require("./src/controllers/tagsController");
// const syncRequestsController = require("./src/controllers/syncRequestsController");

app.use(express.json());
app.use("/", express.static(path.join(__dirname, "public")));

// app.get("/api/ideas", ideasController.list);
// app.post("/api/ideas", ideasController.create);

app.get("/api/organizations", organizationsController.list);

app.get("/api/users", usersController.list);

app.get("/api/tags", tagsController.list);

// app.get("/api/sync-requests", syncRequestsController.list);
// app.post("/api/sync-requests", syncRequestsController.create);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
