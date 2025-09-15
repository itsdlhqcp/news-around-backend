const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const redis = require("redis");
const axios = require("axios");

// Redis client
const client = redis.createClient();
client.connect().catch(console.error);

const FINAL_ANSWER_URL = "https://final-reply.onrender.com";

const app = express();
app.use(cors());
app.use(bodyParser.json());



// Create a new session
app.post("/session", async (req, res) => {
  try {
    const sessionId = uuidv4();
    await client.set(sessionId, JSON.stringify([]), { EX: 3600 }); 
    res.json({ sessionId });
  } catch (error) {
    console.error("Error creating session:", error);
    res.status(500).json({ error: "Failed to create session" });
  }
});

// Get session history
app.get("/session/:id", async (req, res) => {
  const data = await client.get(req.params.id);
  res.json({ messages: data ? JSON.parse(data) : [] });
});

// Send a chat message
app.post("/chat/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    let history = await client.get(id);
    history = history ? JSON.parse(history) : [];

    // Add user message
    history.push({ sender: "user", message: query });

    // Call final-answer service for RAG processing
    const ragResponse = await axios.post(`${FINAL_ANSWER_URL}/chat`, { query });

    // Add bot response to history with context
    history.push({ 
      sender: "bot", 
      message: ragResponse.data.answer, 
      context: ragResponse.data.context 
    });

    await client.set(id, JSON.stringify(history), { EX: 3600 });

    res.json({ 
      query: ragResponse.data.query,
      answer: ragResponse.data.answer,
      context: ragResponse.data.context,
      history: history
    });
  } catch (error) {
    console.error("Error in chat endpoint:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Direct chat endpoint (for testing with Postman)
app.post("/chat", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    // Call final-answer service for RAG processing
    const ragResponse = await axios.post(`${FINAL_ANSWER_URL}/chat`, { query });

    res.json(ragResponse.data);
  } catch (error) {
    console.error("Error in chat endpoint:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Reset session
app.delete("/session/:id", async (req, res) => {
  try {
    await client.del(req.params.id);
    res.json({ message: "Session cleared" });
  } catch (error) {
    console.error("Error clearing session:", error);
    res.status(500).json({ error: "Failed to clear session" });
  }
});

app.listen(9000, () => console.log("Server running on http://localhost:9000"));
