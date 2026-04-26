import { NextRequest, NextResponse } from "next/server";
import { getVehicles, addVehicle } from "@/lib/data";
import { Vehicle } from "@/lib/types";
import { v4 as uuidv4 } from "uuid";

export const dynamic = "force-dynamic";

export async function GET() {
  const vehicles = getVehicles();
  return NextResponse.json(vehicles);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const vehicle: Vehicle = {
    ...body,
    id: `v${uuidv4().slice(0, 8)}`,
    currency: "PKR",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  addVehicle(vehicle);
  return NextResponse.json(vehicle, { status: 201 });
}
