const reviewSchema = new mongoose.Schema({
  reviewerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  revieweeId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  rating: Number,
  feedback: String,
});

module.exports = mongoose.model("Review", reviewSchema);