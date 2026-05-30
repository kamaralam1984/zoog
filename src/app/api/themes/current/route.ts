import { NextResponse } from "next/server";
import { getThemesForDate } from "@/lib/themes/calendar";

export function GET() {
  const themes = getThemesForDate(new Date());
  return NextResponse.json({
    date: new Date().toISOString().split("T")[0],
    active: themes[0] || null,
    all: themes,
    count: themes.length,
  });
}
