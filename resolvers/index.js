import userQuery from "./user/query.js";
import postQuery from "./post/Query.js";
import commentQuery from "./comment/Query.js";
import userMutation from "./user/Mutation.js";
import postMutation from "./post/Mutation.js";
import commentMutation from "./comment/Mutation.js";

const resolvers = {
  Query: {
    ...userQuery,
    ...postQuery,
    ...commentQuery,
  },

  Mutation: {
    ...userMutation,
    ...postMutation,
    ...commentMutation,
  },
};

export default resolvers;
