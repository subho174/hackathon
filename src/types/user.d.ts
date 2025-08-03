import mongoose, { Document } from "mongoose";

export interface IUser {
  _id: mongoose.Types.ObjectId | string;
  name: string;
  email: string;
  password: string;
  image: string;
  role: "user" | "organizer";
  bio: string;
  skills: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export type UserDocument = IUser & Document;
