import { NextRequest, NextResponse } from "next/server";
import {
  getSubmissions,
  addSubmission,
  updateSubmissionStatus,
} from "@/lib/data";
import { CustomerSubmission } from "@/lib/types";
import { v4 as uuidv4 } from "uuid";

export const dynamic = "force-dynamic";

export async function GET() {
  const submissions = getSubmissions();
  return NextResponse.json(submissions);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const submission: CustomerSubmission = {
    ...body,
    id: `s${uuidv4().slice(0, 8)}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  addSubmission(submission);
  return NextResponse.json(submission, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const { id, status } = await request.json();
  const submission = updateSubmissionStatus(id, status);
  if (!submission) {
    return NextResponse.json(
      { error: "Submission not found" },
      { status: 404 }
    );
  }
  return NextResponse.json(submission);
}
