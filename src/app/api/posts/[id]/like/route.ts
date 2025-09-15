import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongoose";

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
  const userId = (req as any).user.userId;
  if (!userId) {
    return NextResponse.json({ error: "Missing user" }, { status: 400 });
  }

  const { id } = await context.params;
  const post = await Post.findById(id);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const hasLiked = post.likes.some((u: ObjectId) => u.toString() === userId);

  if (hasLiked) {
    post.likes = post.likes.filter((u: ObjectId) => u.toString() !== userId);
  } else {
    post.likes.push(userId);
  }

  await post.save();

  return NextResponse.json({
    likes: post.likes.length,
    liked: !hasLiked,
  });
}
