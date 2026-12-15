const mongoose =require("mongoose");
const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  rolesRequired: [String],
  budget: Number,
  location: String,
  createdBy:{type: mongoose.Schema.Types.ObjectId,
    ref: "User"}
})
module.exports = mongoose.model("Project", projectSchema);