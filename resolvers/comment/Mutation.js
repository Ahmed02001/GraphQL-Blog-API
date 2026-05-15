import { GraphQLError } from "graphql";
import commentModel from "../../models/comment.js";

const commentMutation = {
  addComment: async (_, { postId, comment }, context) => {
    if (!context.user.id) {
      throw new GraphQLError("You dont have access, Plz login First", {
        extensions: {
          http: { status: 401 },
        },
      });
    }
    comment.postId = postId;
    return await commentModel.create(comment);
  },

  updateComment: async (_, { id, comment }) => {
    await commentModel.updateOne({ _id: id }, comment);
    return await commentModel.findById(id);
  },

  deleteComment: async (_, { id }) => {
    const comment = await commentModel.findById(id);
    if (!comment) {
      throw new GraphQLError("Comment Not Found", {
        extensions: {
          http: { status: 404 },
        },
      });
    }
    await commentModel.deleteOne({ _id: id });

    return "Comment Deleted Successfully!!!!";
  },
};

export default commentMutation;
