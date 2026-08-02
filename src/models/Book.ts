import mongoose, { Schema, models, model } from "mongoose";

export const BOOK_STATUSES = [
  "Want to Read",
  "Reading",
  "Completed",
] as const;

export type BookStatus = (typeof BOOK_STATUSES)[number];

export interface IBook {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  title: string;
  author: string;
  tags: string[];
  status: BookStatus;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    tags: { type: [String], default: [] },
    status: {
      type: String,
      enum: BOOK_STATUSES,
      default: "Want to Read",
    },
  },
  { timestamps: true }
);

export const Book = models.Book || model<IBook>("Book", BookSchema);
