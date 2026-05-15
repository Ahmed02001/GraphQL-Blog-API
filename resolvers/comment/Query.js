import commentModel from "../../models/comment.js";

const commentQuery = {
  comments: async () => {
    return await commentModel.find();
  },
  comment: async (_, { _id }) => {
    return await commentModel.findOne({ _id });
  },
};

export default commentQuery;
