import mongoose from "mongoose";
import bcrypt from "bcrypt";

const addressSchema = new mongoose.Schema({
  street: {
    type: String,
  },

  city: {
    type: String,
  },
});

const userSchema = new mongoose.Schema({
  // _id: {
  //   type: Number,
  //   unique: true,
  // },

  name: {
    type: String,
    required: true,
  },

  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },

  phone: {
    type: String,
  },

  address: addressSchema,
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 10);

  next;
});
const userModel = mongoose.model("User", userSchema);

export default userModel;
