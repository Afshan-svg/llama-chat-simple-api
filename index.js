import express from "express";
import chatRoutes from "./routes/chatRoutes.js";

const app = express();

app.use(express.json());

// routes
app.use("/api", chatRoutes);

// health check
app.get("/", (req, res) => {
  res.send("🦙 LLaMA Node API running");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
