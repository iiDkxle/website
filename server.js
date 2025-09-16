import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/ai-chat', async (req, res) => {
  const userMessage = req.body.message;

  try {
    // Public GPT-2 model (no API key needed)
    const response = await fetch('https://api-inference.huggingface.co/models/gpt2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inputs: userMessage,
        options: { wait_for_model: true }
      })
    });

    const data = await response.json();
    console.log("HF response:", data);

    if (Array.isArray(data) && data[0].generated_text) {
      res.json({ reply: data[0].generated_text });
    } else if (data.error) {
      console.error("HF API error:", data.error);
      res.json({ reply: `AI Error: ${data.error}` });
    } else {
      res.json({ reply: "Sorry, I couldn't generate a response." });
    }
  } catch (err) {
    console.error("Server error:", err);
    res.json({ reply: "Sorry, something went wrong on the server." });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
