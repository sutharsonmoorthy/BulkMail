const mongoose = require("mongoose")
const credentialSchema = new mongoose.Schema({}, { strict: false })

module.exports = mongoose.model("credential", credentialSchema, "bulkmail")