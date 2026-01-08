import { connectDB } from "@/lib/db";
import { Note } from "../models/notesSchema";

export async function getNotes() {
  try {
    await connectDB();
    const notes = await Note.find().sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(notes));
  } catch (error) {
    console.error('Error fetching notes:', error);
    throw new Error('Failed to fetch notes');
  }
}

export async function createNote(data: {
  title: string;
  content: string;
}) {
  try {
    await connectDB();
    const note = await Note.create(data);
    return JSON.parse(JSON.stringify(note));
  } catch (error) {
    console.error('Error creating note:', error);
    throw new Error('Failed to create note');
  }
}

export async function updateNote(
  id: string,
  data: { title: string; content: string }
) {
  try {
    await connectDB();
    const note = await Note.findByIdAndUpdate(id, data, { new: true }).lean();
    if (!note) {
      throw new Error('Note not found');
    }
    return JSON.parse(JSON.stringify(note));
  } catch (error) {
    console.error('Error updating note:', error);
    throw new Error('Failed to update note');
  }
}

export async function deleteNote(id: string) {
  try {
    await connectDB();
    const note = await Note.findByIdAndDelete(id);
    if (!note) {
      throw new Error('Note not found');
    }
    return { success: true };
  } catch (error) {
    console.error('Error deleting note:', error);
    throw new Error('Failed to delete note');
  }
}
