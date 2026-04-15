import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/ask", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.json({ answer: "Please enter a query." });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
       model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: `
Answer the medical query in this format:

1. Summary (simple language)
2. Detailed Explanation
3. Precautions
4. Treatments

Query: ${query}
`
          }
        ]
      })
    });

    const data = await response.json();

    // 🔍 Debug log (important if something breaks)
    console.log("API Response:", data);

    // ✅ Handle API errors safely
    if (!data.choices || !data.choices[0]) {
      return res.json({
        answer: "⚠️ AI Error: " + (data.error?.message || "Something went wrong")
      });
    }

    res.json({
      answer: data.choices[0].message.content
    });

  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({
      answer: "⚠️ Server error. Please try again."
    });
  }
});

// ✅ Start server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
app.get("/", (req, res) => {
  res.send("✅ Curalink AI Backend is running");
});
