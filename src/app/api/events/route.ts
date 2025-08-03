import { NextRequest, NextResponse } from "next/server"; // for App Router
import { addEventSchema } from "@/src/schemas/addEventSchema";
import { ZodError } from "zod";
import ApiResponse from "@/src/utils/ApiResponse";
import connectDB from "@/src/db/connectDB";
import Event from "@/src/model/event.model";

export async function GET() {
  try {
    await connectDB();

    const events = await Event.find({ date: { $gte: new Date() } }).select("-__v -createdAt -updatedAt").lean();

    if (!events) {
      return NextResponse.json(new ApiResponse("No upcoming events found"), {
        status: 404,
      });
    }

    return NextResponse.json(
      new ApiResponse("Fetched upcoming events successfully", events),
      {
        status: 200,
      }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(new ApiResponse("Failed to fetch upvoming events"), {
      status: 500,
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const data = addEventSchema.parse(body);
    console.log(data);

    await connectDB();

    const event = await Event.create({ ...data, date: new Date(data.date) });

    return NextResponse.json(
      new ApiResponse("Added Event successfully", { id: event._id.toString() }),
      {
        status: 201,
      }
    );
  } catch (err) {
    if (err instanceof ZodError) {
      return NextResponse.json(new ApiResponse("Validation failed"), {
        status: 400,
      });
    }

    return NextResponse.json(new ApiResponse("Server Error"), {
      status: 500,
    });
  }
}
