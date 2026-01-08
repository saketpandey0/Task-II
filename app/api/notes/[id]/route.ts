import { NextResponse } from "next/server";
import { updateNote, deleteNote } from "../../../../services/noteService";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  const updated = await updateNote(params.id, body);
  return NextResponse.json(updated);
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  await deleteNote(params.id);
  return NextResponse.json({ success: true });
}
