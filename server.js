import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import riskRoutes from "./routes/riskRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/risk", riskRoutes);

app.get("/", (req, res) => {
  res.json({
    status: "Adaptive Security Backend Running"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
