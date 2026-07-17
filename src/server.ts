import express from "express";
import cors from "cors";
import receiptRouter from "./routes/receipt.route";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/test", (req, res) => {
  console.log("Test route hit");

  res.json({ success: true });
});

app.use("/api", receiptRouter);

app.get("/", (_, res) => {
  res.send("BillPilot API Running 🚀");
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
