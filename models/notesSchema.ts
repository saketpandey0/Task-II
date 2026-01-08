import mongoose, { Schema, model, models, Document } from "mongoose";

export interface INote extends Document {
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}

const NoteSchema = new Schema<INote>(
    {
        title: { type: String, required: true, trim: true },
        content: { type: String, required: true }
    },
    {
        timestamps: true,
        toJSON: {
            transform: (_, ret) => {
                const { _id, __v, ...rest } = ret;

                return {
                    id: _id.toString(),
                    ...rest
                };
            }
        }

    }
);

export const Note = models.Note || model<INote>("Note", NoteSchema);