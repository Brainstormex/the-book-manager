import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is required");
}

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    passwordHash: String,
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const BookSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    tags: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["Want to Read", "Reading", "Completed"],
      default: "Want to Read",
    },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Book = mongoose.models.Book || mongoose.model("Book", BookSchema);

async function seed() {
  await mongoose.connect(MONGODB_URI!);

  const email = "demo@example.com";
  const password = "password123";

  await Book.deleteMany({});
  await User.deleteMany({ email });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: "Demo Reader",
    email,
    passwordHash,
  });

  await Book.insertMany([
    {
      userId: user._id,
      title: "Atomic Habits",
      author: "James Clear",
      tags: ["self-help", "productivity"],
      status: "Completed",
    },
    {
      userId: user._id,
      title: "Project Hail Mary",
      author: "Andy Weir",
      tags: ["sci-fi", "fiction"],
      status: "Reading",
    },
    {
      userId: user._id,
      title: "Deep Work",
      author: "Cal Newport",
      tags: ["productivity", "career"],
      status: "Want to Read",
    },
    {
      userId: user._id,
      title: "The Midnight Library",
      author: "Matt Haig",
      tags: ["fiction", "fantasy"],
      status: "Want to Read",
    },
  ]);

  console.log("Seed complete");
  console.log(`Login with: ${email} / ${password}`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
