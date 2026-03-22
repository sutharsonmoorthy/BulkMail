const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
    subject: String,
    message: String,
    recipients: [String]
});

module.exports = mongoose.model("History", historySchema);