import { NextResponse } from "next/server";
import { createDietPlan, listDietPlans } from "@/lib/diet-plans";

export async function GET() {
  return NextResponse.json({ plans: listDietPlans() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const plan = createDietPlan({
      patientName: String(body.patientName ?? ""),
      title: String(body.title ?? ""),
      calories: Number(body.calories),
      notes: body.notes ? String(body.notes) : undefined,
    });

    return NextResponse.json({ plan }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to create diet plan.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
