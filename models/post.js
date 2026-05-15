import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  title: {
    type: String,
    required: true,
  },

  body: {
    type: String,
    required: true,
  },
});

const postModel = mongoose.model("Post", postSchema);

export default postModel;
