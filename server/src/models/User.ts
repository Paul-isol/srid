import { Document, model, Schema } from "mongoose";

export interface User extends Document {
  name: String;
  email: String;
  phone: String;
  photo: String;
  role: {
    type: String;
    enum: ["admin", "user"];
    default: "user";
  };
  password: String;
  isVerified: {
    type: Boolean;
    default: false;
  };
  createdAt: Date;
  updatedAt: Date;
}

const user = new Schema<User>(
  {
    name: {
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
      required: true,
      unique: true,
    },
    photo: {
      type: String,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    password: {
      type: String,
      required: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

const User = model<User>("User", user);

export default User;