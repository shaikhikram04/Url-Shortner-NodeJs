const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function handleGenerateNewShortURL(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "url is required" });
  const shortId = nanoid(8);

  await URL.create({
    shortId: shortId,
    redirectUrl: body.url,
    visitedHistory: [],
    createdBy: req.user._id,
  });

  return res.render("home", {
    id: shortId,
  });
}

async function handleGetAllShortUrl(req, res) {
  const allUrls = await URL.find({});

  return res.json(allUrls);
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

async function handleDeleteShortUrl(req, res) {
  const shortId = req.params.shortId;
  await URL.deleteOne({ shortId });
  return res.json({ message: "URL deleted successfully" });
}

module.exports = {
  handleGenerateNewShortURL,
  handleGetAllShortUrl,
  handleGetAnalytics,
  handleDeleteShortUrl,
};
