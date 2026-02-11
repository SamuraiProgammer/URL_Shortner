const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function generateNewShortURL(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ message: "url is required" });
  const shortID = nanoid(8);
  
  await URL.create({
    shortId: shortID,
    redirectedURL: body.url,
    history: [],
    createdBy: req.user._id 
  });
  const allUrls = await URL.find({createdBy: req.user._id});
  return res.render("home", { id: shortID, urls: allUrls });
  //return res.json({id: shortID})
}

async function analytics(req, res) {
  const shortId = req.params.shortId;
  console.log(shortId);
  const data = await URL.findOne({ shortId });
  return res.json({ totalClicks: data.history.length, details: data.history });
}

async function redirectURL(req, res) {
  const shortId = req.params.shortId;
  const data = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        history: {
          timestamp: Date.now(),
        },
      },
    }
  );
  res.redirect(data.redirectedURL);
}

module.exports = {
  generateNewShortURL,
  analytics,
  redirectURL,
};
