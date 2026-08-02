import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { Book, BOOK_STATUSES, BookStatus } from "@/models/Book";

type Params = { params: { id: string } };

export async function PUT(req: NextRequest, { params }: Params) {
  const auth = requireAuth();
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await req.json();
    await connectDB();

    const book = await Book.findOne({ _id: params.id, userId: auth.userId });
    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    if (typeof body.title === "string") {
      const title = body.title.trim();
      if (!title) {
        return NextResponse.json(
          { error: "Title cannot be empty" },
          { status: 400 }
        );
      }
      book.title = title;
    }

    if (typeof body.author === "string") {
      const author = body.author.trim();
      if (!author) {
        return NextResponse.json(
          { error: "Author cannot be empty" },
          { status: 400 }
        );
      }
      book.author = author;
    }

    if (
      typeof body.status === "string" &&
      BOOK_STATUSES.includes(body.status as BookStatus)
    ) {
      book.status = body.status as BookStatus;
    }

    if (Array.isArray(body.tags)) {
      book.tags = body.tags
        .filter((t: unknown) => typeof t === "string")
        .map((t: string) => t.trim())
        .filter(Boolean);
    } else if (typeof body.tags === "string") {
      book.tags = body.tags
        .split(",")
        .map((t: string) => t.trim())
        .filter(Boolean);
    }

    await book.save();
    return NextResponse.json({ book });
  } catch (error) {
    console.error("Update book error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const auth = requireAuth();
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();

    const book = await Book.findOneAndDelete({
      _id: params.id,
      userId: auth.userId,
    });

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Book deleted" });
  } catch (error) {
    console.error("Delete book error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
