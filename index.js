const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const { connectToMongoDB } = require("./connect");
const { checkForAuthentication, restrictTo } = require("./middlewares/auth");
const urlRoute = require("./routers/url");
const staticRoute = require("./routers/static_router");

const URL = require("./models/url");

const userRoute = require("./routers/user");

const app = express();
const PORT = 3000;

connectToMongoDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("Mongo DB connected")
);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));
app.use(checkForAuthentication);

app.use("/url", restrictTo(["NORMAL"]), urlRoute);
app.use("/", staticRoute);
app.use("/user", userRoute);

app.get("/url/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    }
  );

  res.redirect(entry.redirectUrl);
});

app.listen(PORT, () => console.log(`Server Started at PORT : ${PORT}`));
