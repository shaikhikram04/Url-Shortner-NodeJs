const express = require("express");
const { handleGenerateNewShortURL, handleGetAllShortUrl, handleGetAnalytics, handleDeleteShortUrl } = require("../controllers/url")
const router = express.Router();

router.route('/').post(handleGenerateNewShortURL).get(handleGetAllShortUrl);

router.route('/:shortId').delete(handleDeleteShortUrl);

router.get("/analytics/:shortId", handleGetAnalytics);


module.exports = router