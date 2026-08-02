import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { Book, BOOK_STATUSES, BookStatus } from "@/models/Book";

export async function GET(req: NextRequest) {
  const auth = requireAuth();
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const tag = searchParams.get("tag");

    const filter: Record<string, unknown> = { userId: auth.userId };

    if (status && BOOK_STATUSES.includes(status as BookStatus)) {
      filter.status = status;
    }

    if (tag) {
      filter.tags = tag;
    }

    const books = await Book.find(filter).sort({ updatedAt: -1 });

    return NextResponse.json({ books });
  } catch (error) {
    console.error("Get books error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = requireAuth();
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await req.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const author = typeof body.author === "string" ? body.author.trim() : "";
    const status =
      typeof body.status === "string" &&
      BOOK_STATUSES.includes(body.status as BookStatus)
        ? (body.status as BookStatus)
        : "Want to Read";

    let tags: string[] = [];
    if (Array.isArray(body.tags)) {
      tags = body.tags
        .filter((t: unknown) => typeof t === "string")
        .map((t: string) => t.trim())
        .filter(Boolean);
    } else if (typeof body.tags === "string") {
      tags = body.tags
        .split(",")
        .map((t: string) => t.trim())
        .filter(Boolean);
    }

    if (!title || !author) {
      return NextResponse.json(
        { error: "Title and author are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const book = await Book.create({
      userId: auth.userId,
      title,
      author,
      tags,
      status,
    });

    return NextResponse.json({ book }, { status: 201 });
  } catch (error) {
    console.error("Create book error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
