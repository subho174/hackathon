import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/src/db/connectDB";
import Event from "@/src/model/event.model";
import ApiResponse from "@/src/utils/ApiResponse";
import getAuthenticatedUser from "@/src/utils/getAuthenticatedUser";

export const POST = async (req: NextRequest) => {
  try {
    await connectDB();

    const { eventId } = await req.json();

    if (!eventId) {
      return NextResponse.json(new ApiResponse("Event ID is required"), {
        status: 400,
      });
    }

    const user = await getAuthenticatedUser(); // Optional: if RSVP is user-specific
    if (!user) {
      return NextResponse.json(new ApiResponse("Unauthorized. Please Login"), {
        status: 401,
      });
    }

    const event = await Event.findById(eventId).lean();
    if (!event) {
      return NextResponse.json(new ApiResponse("Event not found"), {
        status: 404,
      });
    }
console.log(event);

    // Check if user already RSVPed
    if (event.rsvps.map((rsvp) => rsvp.toString()).includes(user.id)) {
      return NextResponse.json(new ApiResponse("Already RSVPed"), {
        status: 400,
      });
    }

    const updatedRSVPs = await Event.findByIdAndUpdate(
      eventId,
      { $addToSet: { rsvps: user.id } } // ✅ correct usage for array field
    );

    if (!updatedRSVPs) {
      return NextResponse.json(new ApiResponse("Failed to update RSVPs"), {
        status: 400,
      });
    }

    return NextResponse.json(new ApiResponse("RSVP successful"), {
      status: 200,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(new ApiResponse("Something went wrong"), {
      status: 500,
    });
  }
};
