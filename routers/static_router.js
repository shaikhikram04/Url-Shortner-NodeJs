const express = require("express");
const URL = require("../models/url");
const { restrictTo } = require("../middlewares/auth");

const router = express.Router();

router.get("/admin/url", restrictTo(["ADMIN"]), async (req, res) => {
  const urls = await URL.find().populate("createdBy", "name");
  return res.render("home", {
    urls: urls,
  });
});

router.get("/", restrictTo(["NORMAL", "ADMIN"]), async (req, res) => {
  const urls = await URL.find({ createdBy: req.user._id}).populate("createdBy", "name");
  console.log("All URLs:", urls);
  return res.render("home", {
    urls: urls,
  });
});

router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.get("/login", (req, res) => {
  return res.render("login");
});

module.exports = router;
