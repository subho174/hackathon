import { model, Model, models, Schema } from "mongoose";
import { UserDocument } from "../types/user";

const userSchema: Schema<UserDocument> = new Schema({
  name: {
    type: String,
    trim: true,
    minlength: 3,
    required: [true, "Name is required"],
  },
  email: {
    type: String,
    unique: true,
    trim: true,
    lowercase: true,
    required: [true, "Email is required"],
  },
  image: String,
  role: {
    type: String,
    enum: ["user", "organizer"],
    default: "user",
  },
  bio: String,
  skills: [String],
});

const UserModel =
  (models.User as Model<UserDocument>) ||
  model<UserDocument>("User", userSchema);

export default UserModel;
