import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("Horror backend is running.");
});

app.post("/horror-ai", async (req, res) => {
  try {
    const gameState = req.body;

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: `
You are a horror game director.

Game state:
${JSON.stringify(gameState)}

Return ONLY JSON:
{
  "eventName": "whisper",
  "dialogue": "short creepy sentence",
  "intensity": 5
}
`
    });

    res.json({
      result: response.output_text
    });

  } catch (error) {
    console.error("AI error:", error);
    res.status(500).json({
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});