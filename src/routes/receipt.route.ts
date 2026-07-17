import express from "express";
import multer from "multer";
import { extractReceipt } from "../services/gemini.service";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/receipt", upload.single("receipt"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Receipt image is required",
      });
    }

    const imageBase64 = req.file.buffer.toString("base64");

    const result = await extractReceipt(imageBase64, req.file.mimetype);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to process receipt",
    });
  }
});

export default router;
