import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/src/db/connectDB";
import Comment from "@/src/model/comment.model";
import Event from "@/src/model/event.model";
import getAuthenticatedUser from "@/src/utils/getAuthenticatedUser";
import ApiResponse from "@/src/utils/ApiResponse";

export const GET = async (req: NextRequest) => {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const eventId = searchParams.get("eventId");

    if (!eventId) {
      return NextResponse.json(new ApiResponse("Event ID is required"), {
        status: 400,
      });
    }

    const comments = await Comment.find({ event: eventId }).select("event text user")
      .populate("user", "name image")
      .lean()
      .sort({ createdAt: -1 }); // Newest first

    return NextResponse.json(
      new ApiResponse("Comments fetched successfully", comments),
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(new ApiResponse("Failed to fetch comments"), {
      status: 500,
    });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    await connectDB();

    const user = await getAuthenticatedUser();
    if (!user) {
      return NextResponse.json(new ApiResponse("Unauthorized. Please Login"), {
        status: 401,
      });
    }

    const { text, eventId } = await req.json();
    console.log(text, eventId);

    if (!text || !eventId) {
      return NextResponse.json(
        new ApiResponse("Text and eventId are required"),
        { status: 400 }
      );
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return NextResponse.json(new ApiResponse("Event not found", null), {
        status: 404,
      });
    }
    console.log(event);

    const comment = await Comment.create({
      text,
      user: user.id,
      event: eventId,
    });

    if (!comment) {
      return NextResponse.json(new ApiResponse("Failed to add comment", null), {
        status: 400,
      });
    }

    return NextResponse.json(new ApiResponse("Comment added successfully"), {
      status: 201,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(new ApiResponse("Failed to add comment", null), {
      status: 500,
    });
  }
};
