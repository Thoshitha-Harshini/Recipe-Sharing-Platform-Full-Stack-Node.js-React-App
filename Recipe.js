const mongoose = require("mongoose");
const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: String,
  isveg:Boolean,
  ingredients: [String],
  steps:[String],
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // author
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // liked by
  comments: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
  ratings: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      value: { type: Number, min: 1, max: 5 }
    }
  ],
  image: String // filename of uploaded image
}, { timestamps: true });


module.exports = mongoose.model("Recipe", recipeSchema);
