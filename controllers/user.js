const User = require("../models/user");
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/auth"); //setUser returns the jwt token

async function handleUserSignup(req, res) {
  const { fullname, email, password } = req.body;
  await User.create({ fullname, email, password });
  return res.redirect("/login");
}

async function handleUserlogin(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) {
    return res.render("login", { error: "Invalid email or password" });
  }
  //const sessionId = uuidv4(); uncomment for session based auth
  //setUser(sessionId, user);
  //console.log("sessionId:", sessionId);
  //res.cookie("uid", sessionId /*{ httpOnly: true }*/);

  const token = setUser(user);
  res.cookie("uid", token);
  return res.redirect("/");
}

module.exports = { handleUserSignup, handleUserlogin };
