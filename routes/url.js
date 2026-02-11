const express = require("express")
const { generateNewShortURL, analytics, redirectURL} = require("../controllers/url");
const router = express.Router();

router.post("/",generateNewShortURL)

router.get('/analytics/:shortId', analytics)

router.get('/:shortId', redirectURL)

module.exports = router;