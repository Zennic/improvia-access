import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/access", async (req, res) => {
  const token = req.query.token;

  if (!token) {
    return res.send("❌ No token provided.");
  }

  const response = await fetch("https://api.whop.com/api/v2/me", {
    headers: { Authorization: `Bearer ${process.env.WHOP_API_KEY}` },
  });

  if (response.status === 200) {
    res.redirect("https://lovable.app/YOURAPPID"); // replace YOURAPPID with your Lovable link
  } else {
    res.send("🚫 Access denied. Please purchase on Whop first.");
  }
});

app.listen(3000, () => console.log("✅ Server running"));
