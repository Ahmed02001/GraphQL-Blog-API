import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post",
  },

  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  body: {
    type: String,
    required: true,
  },
});

const commentModel = mongoose.model("Comment", commentSchema);

export default commentModel;
