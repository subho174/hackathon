import mongoose, { model, Model, models, Schema } from "mongoose";
import { CommentDocument } from "../types/comment";

const commentSchema: Schema<CommentDocument> = new Schema(
  {
    text: {
      type: String,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
    },
  },
  { timestamps: true }
);

const Comment =
  (models.Comment as Model<CommentDocument>) ||
  model<CommentDocument>("Comment", commentSchema);

export default Comment;
