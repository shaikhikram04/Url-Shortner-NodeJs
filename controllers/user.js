const { v4: uuidv4 } = require("uuid");
const User = require("../models/user");
const { setUser, getUser } = require("../service/auth");

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;
  await User.create({
    name: name,
    email: email,
    password: password,
  });

  return res.render("home");
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({
    email: email,
    password: password,
  });

  if (!user)
    return res.render("login", {
      error: "Invalid email or password",
    });

  const token = setUser(user);
  res.cookie("token", token);

  console.log("Going to /");

  return res.redirect("/");
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};
