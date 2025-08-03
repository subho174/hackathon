import { model, Model, models, Schema } from "mongoose";
import { EventDocument } from "../types/event";

const eventSchema: Schema<EventDocument> = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    description: {
      type: String,
      trim: true,
      minlength: 10,
      maxlength: 100,
    },
    date: {
      type: Date,
      required: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Tech",
        "Art",
        "Sports",
        "Music",
        "Education",
        "Social",
        "Gaming",
        "Culture",
        "Others",
      ],
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    rsvps: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

const Event =
  (models.Event as Model<EventDocument>) ||
  model<EventDocument>("Event", eventSchema);

export default Event;
