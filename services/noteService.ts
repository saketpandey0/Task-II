import { connectDB } from "@/lib/db";
import { Note } from "@/models/Note";

export async function getNotes() {
  await connectDB();
  return Note.find().sort({ createdAt: -1 });
}

export async function createNote(data: {
  title: string;
  content: string;
}) {
  await connectDB();
  return Note.create(data);
}

export async function updateNote(
  id: string,
  data: { title: string; content: string }
) {
  await connectDB();
  return Note.findByIdAndUpdate(id, data, { new: true });
}

export async function deleteNote(id: string) {
  await connectDB();
  return Note.findByIdAndDelete(id);
}
