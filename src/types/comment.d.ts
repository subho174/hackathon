import mongoose, { Document } from "mongoose";

export interface IComment {
  _id?: mongoose.Schema.Types.ObjectId | string;
  text: string;
  user: mongoose.Schema.Types.ObjectId | string;
  event: mongoose.Schema.Types.ObjectId | string;
  createdAt?: Date;
  updatedAt?: Date
}

export type CommentDocument = IComment & Document
