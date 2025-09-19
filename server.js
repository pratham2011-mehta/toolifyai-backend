
import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
app.use(bodyParser.json());

const OPENAI_API_KEY = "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";

app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    res.json({ text: data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
