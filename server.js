import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/horror-ai", async (req, res) => {
  const gameState = req.body;

  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: `
You are an AI horror game director.

Given this game state:
${JSON.stringify(gameState)}

Return JSON only in this format:
{
  "event": "flicker_lights | whisper | door_slam | spawn_shadow",
  "dialogue": "short creepy line",
  "intensity": 1
}
`
  });

  res.json({
    result: response.output_text
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

console.log("API key loaded:", !!process.env.OPENAI_API_KEY);
