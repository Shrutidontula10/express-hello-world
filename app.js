const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

const html = `
<!DOCTYPE html>
<html>
  <head>
    <title>Hello from Render!</title>
    <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js"></script>
    <script>
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          disableForReducedMotion: true
        });
      }, 500);
    </script>
    <style>
      @import url("https://p.typekit.net/p.css?s=1&k=vnd5zic&ht=tk&f=39475.39476.39477.39478.39479.39480.39481.39482&a=18673890&app=typekit&e=css");
      @font-face {
        font-family: "neo-sans";
        src: url("https://use.typekit.net/af/00ac0a/00000000000000003b9b2033/27/l?primer=7cdcb44be4a7db8877ffa5c0007b8dd865b3bbc383831fe2ea177f62257a9191&fvd=n7&v=3") format("woff2"), url("https://use.typekit.net/af/00ac0a/00000000000000003b9b2033/27/d?primer=7cdcb44be4a7db8877ffa5c0007b8dd865b3bbc383831fe2ea177f62257a9191&fvd=n7&v=3") format("woff"), url("https://use.typekit.net/af/00ac0a/00000000000000003b9b2033/27/a?primer=7cdcb44be4a7db8877ffa5c0007b8dd865b3bbc383831fe2ea177f62257a9191&fvd=n7&v=3") format("opentype");
        font-style: normal;
        font-weight: 700;
      }
      html {
        font-family: neo-sans;
        font-weight: 700;
        font-size: calc(62rem / 16);
      }
      body {
        background: white;
      }
      section {
        border-radius: 1em;
        padding: 1.5em;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        max-width: 520px;
        width: 90%;
      }
      #chat-form {
        display: flex;
        gap: 8px;
        margin-top: 12px;
      }
      #prompt-input {
        flex: 1;
        padding: 8px 10px;
        font-size: 1rem;
      }
      #chat-reply {
        margin-top: 12px;
        white-space: pre-wrap;
        font-size: 1rem;
      }
    </style>
  </head>
  <body>
    <section>
      <h1>Hello from Render!</h1>
      <form id="chat-form">
        <input id="prompt-input" type="text" placeholder="Ask something..." required />
        <button type="submit">Send</button>
      </form>
      <pre id="chat-reply"></pre>
    </section>
    <script>
      const form = document.getElementById("chat-form");
      const input = document.getElementById("prompt-input");
      const replyBox = document.getElementById("chat-reply");

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const prompt = input.value.trim();
        if (!prompt) return;

        replyBox.textContent = "Thinking...";
        try {
          const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt })
          });
          const data = await res.json();
          replyBox.textContent = data.reply || data.error || "No reply";
        } catch (err) {
          replyBox.textContent = "Request failed";
        }
      });
    </script>
  </body>
</html>
`;

app.get("/", (req, res) => res.type("html").send(html));

app.post("/api/chat", async (req, res) => {
  const { prompt } = req.body || {};
  if (!prompt) {
    return res.status(400).json({ error: "prompt is required" });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return res.json({ reply: response.text });
  } catch (err) {
    return res.status(500).json({ error: "Failed to generate response" });
  }
});

const server = app.listen(port, () => console.log(\`Example app listening on port \${port}!\`));

server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;
`;

app.get("/", (req, res) => res.type("html").send(html));

app.post("/api/chat", async (req, res) => {
  const { prompt } = req.body || {};
  if (!prompt) {
    return res.status(400).json({ error: "prompt is required" });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return res.json({ reply: response.text });
  } catch (err) {
    return res.status(500).json({ error: "Failed to generate response" });
  }
});

const server = app.listen(port, () => console.log(\`Example app listening on port \${port}!\`));

server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;
