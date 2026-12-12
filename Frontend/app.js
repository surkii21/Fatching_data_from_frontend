const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.post("/submit", async (req, res) => {
  try {
    const response = await fetch(`${BACKEND_URL}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams(req.body)
    });

    const result = await response.json();

    if (!response.ok) {
      return res.status(response.status).send(`
        <h1>Submission failed</h1>
        <p>${result.error}</p>
        <a href="/">Go back</a>
      `);
    }

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Submission Successful</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <main class="card">
          <h1>Submission Successful</h1>
          <p>${result.message}</p>
          <ul>
            <li><strong>Name:</strong> ${result.data.name}</li>
            <li><strong>Email:</strong> ${result.data.email}</li>
            <li><strong>Message:</strong> ${result.data.message}</li>
          </ul>
          <a href="/">Submit another response</a>
        </main>
      </body>
      </html>
    `);
  } catch (error) {
    console.error(error);
    res.status(500).send(`
      <h1>Backend unavailable</h1>
      <p>Could not connect to the Flask backend.</p>
      <a href="/">Go back</a>
    `);
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Frontend running on http://localhost:${PORT}`);
});