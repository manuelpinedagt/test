const express = require("express");
const router = express.Router();
const { fetchPosts, groupPostsByUser } = require("./services");

router.get("/posts", async (req, res) => {
  const posts = await fetchPosts();
  if (!posts) return res.status(500).json({ error: "Failed to fetch external API" });

  const grouped = groupPostsByUser(posts);
  res.json(grouped);
});

module.exports = router;