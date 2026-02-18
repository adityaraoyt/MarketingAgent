import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "website-chatbot-api" });
});

app.get("/", (req, res) => {
  res.status(200).send("OK - marketing-agent api");
});

// Lead endpoint (temporary stub)
app.post("/lead", (req, res) => {
  console.log("Lead received:", req.body);

  res.status(201).json({
    success: true,
    message: "Lead received (not yet stored in SharePoint)",
    received: req.body
  });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
