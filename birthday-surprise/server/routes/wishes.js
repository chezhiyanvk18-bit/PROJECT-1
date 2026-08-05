import { Router } from "express";
import Wish from "../models/Wish.js";

const router = Router();

// GET /api/wishes - list all wishes, newest first
router.get("/", async (req, res) => {
  try {
    const wishes = await Wish.find().sort({ createdAt: -1 }).limit(200);
    res.json(wishes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load wishes." });
  }
});

// POST /api/wishes - add a new wish
router.post("/", async (req, res) => {
  try {
    const { name, message } = req.body;

    if (!name || !name.trim() || !message || !message.trim()) {
      return res.status(400).json({ error: "Name and message are required." });
    }
    if (name.length > 60 || message.length > 500) {
      return res.status(400).json({ error: "Name or message is too long." });
    }

    const wish = await Wish.create({ name: name.trim(), message: message.trim() });
    res.status(201).json(wish);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save your wish." });
  }
});

export default router;
