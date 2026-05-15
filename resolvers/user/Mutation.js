import userModel from "../../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { GraphQLError } from "graphql";

const userMutation = {
  register: async (_, args) => {
    return await userModel.create(args.user);
  },

  login: async (_, { user }, { res }) => {
    let email = user.email;
    let password = user.password;
    if (!email || !password) {
      throw new GraphQLError("Plz Provide Email and Password", {
        extensions: {
          http: { status: 400 },
        },
      });
    }

    var user = await userModel.findOne({ email });
    if (!user) {
      throw new GraphQLError("Invalid Email or Password", {
        extensions: {
          http: { status: 401 },
        },
      });
    }
    // compare password
    var isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new GraphQLError("Invalid Email or Password", {
        extensions: {
          http: { status: 401 },
        },
      });
    }
    var token = jwt.sign({ id: user._id, name: user.name }, process.env.SECRET);

    res.setHeader(
      "Set-Cookie",
      `token=${token}; HttpOnly; Path=/; SameSite=None; Secure`,
    );
    return token;
  },
};
export default userMutation;
