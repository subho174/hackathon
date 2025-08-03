import mongoose, { Document } from "mongoose";

export interface IEvent {
  _id?: mongoose.Schema.Types.ObjectId | string;
  title: string;
  description: string;
  date: Date;
  location: string;
  category:
    | "Tech"
    | "Art"
    | "Sports"
    | "Music"
    | "Education"
    | "Social"
    | "Gaming"
    | "Culture"
    | "Others";
  creator: mongoose.Schema.Types.ObjectId | string;
  rsvps: mongoose.Schema.Types.ObjectId[];
}

export type EventDocument = IEvent & Document;