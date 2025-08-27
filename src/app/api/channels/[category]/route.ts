import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";


export async function GET(
  req: NextRequest,
  context: any
) {
  const category = context.params.category;

  try {
    const filePath = path.join(process.cwd(), "public", "data", `${category}.json`);
    const file = await fs.readFile(filePath, "utf-8");
    const data = JSON.parse(file);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Category not found" }, { status: 404 });
  }
}