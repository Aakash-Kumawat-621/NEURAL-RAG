import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic"; // Ensure it never caches

export async function GET() {
  try {
    // Perform a very lightweight query to touch the database
    // This is enough to reset the 7-day inactivity timer in Supabase
    await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json({ 
      status: "healthy", 
      database: "connected",
      timestamp: new Date().toISOString()
    }, { status: 200 });
  } catch (error) {
    console.error("Health check failed:", error);
    return NextResponse.json({ 
      status: "unhealthy", 
      database: "disconnected",
      error: String(error)
    }, { status: 500 });
  }
}
