import { NextRequest, NextResponse } from "next/server"; // for App Router
import ApiResponse from "@/src/utils/ApiResponse";
import connectDB from "@/src/db/connectDB";
import Event from "@/src/model/event.model";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const eventId = searchParams.get("eventId");

    await connectDB();

    const event = await Event.findById(eventId)
      .select("title description location date category creator")
      .populate("creator", "name image")
      .lean();

    if (!event) {
      return NextResponse.json(new ApiResponse("Event not found"), {
        status: 404,
      });
    }

    return NextResponse.json(
      new ApiResponse("Event fetched successfully", event),
      {
        status: 200,
      }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(new ApiResponse("Failed to fetch event"), {
      status: 500,
    });
  }
}
