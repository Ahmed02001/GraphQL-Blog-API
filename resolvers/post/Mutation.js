import { GraphQLError } from "graphql";
import postModel from "../../models/post.js";

const postMutation = {
  addPost: async (_, { post }, context) => {
    if (!context.user.id) {
      throw new GraphQLError("You dont have access, Plz login First", {
        extensions: {
          http: { stataus: 401 },
        },
      });
    }
    post.userId = context.user.id;
    return await postModel.create(post);
  },

  updatePost: async (_, { id, post }) => {
    const newPst = await postModel.updateOne(
      { _id: id },
      {
        $set: {
          title: post.title,
          body: post.body,
        },
      },
    );
    return await postModel.findById(id);
  },
  deletePost: async (_, { id }) => {
    const post = await postModel.findById(id);
    if (!post) {
      throw new GraphQLError("Post Not Found", {
        extensions: {
          http: { status: 404 },
        },
      });
    }
    await postModel.deleteOne({ _id: id });

    return "Post Deleted Successfully!!!!";
  },
};

export default postMutation;
