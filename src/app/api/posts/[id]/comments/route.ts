import { NextRequest, NextResponse } from "next/server";

import dbConnect from "@/lib/dbConnect";
import { authMiddleware } from "@/lib/auth";
import Post from "@/models/Post";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string; }> }
) {
  await dbConnect();

  const authError = await authMiddleware(req);
  if (authError) return authError;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const author = (req as any).user.userId;
  const { text, parent } = await req.json();

  if (!author || !text) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const { id } = await context.params;
  const post = await Post.findById(id);
  if (!post)
    return NextResponse.json({ error: "Post not found" }, { status: 404 });

  post.comments.push({ author, text, parent: parent || null });
  await post.save();

  return NextResponse.json(post.comments, { status: 201 });
}
