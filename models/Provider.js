const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  serviceType: { type: String },
});

module.exports = mongoose.model("Provider", providerSchema);
