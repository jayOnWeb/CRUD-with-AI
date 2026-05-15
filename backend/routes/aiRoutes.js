const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const axios = require("axios");

router.post("/add-note", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "Convert user input into JSON with title and content. Title should be short. Content should be a full sentence.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // 🔥 axios me directly data milta hai
    const aiText = response.data.choices[0].message.content;
    console.log(response);

    // 🔥 string → JSON
    const noteData = JSON.parse(aiText);

    // 🔥 save to MongoDB
    const newNote = await Note.create(noteData);

    res.json(newNote);

  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message);

    res.status(500).json({
      error: err.response?.data || err.message,
    });
  }
});

module.exports = router;