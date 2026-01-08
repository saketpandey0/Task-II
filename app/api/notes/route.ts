import { NextResponse } from "next/server";
import { getNotes, createNote } from "../../../services/noteService";

export async function GET() {
  const notes = await getNotes();
  return NextResponse.json(notes);
}

export async function POST(req: Request) {
  const body = await req.json();
  const note = await createNote(body);
  return NextResponse.json(note, { status: 201 });
}
