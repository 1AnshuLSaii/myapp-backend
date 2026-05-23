const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  refreshToken: String   // 👈 add this
});

module.exports = mongoose.model("User", userSchema);
