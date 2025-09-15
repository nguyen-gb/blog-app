/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";

import dbConnect from "@/lib/dbConnect";
import { authMiddleware } from "@/lib/auth";
import Post from "@/models/Post";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string; }> }
) {
  await dbConnect();

  const authError = await authMiddleware(req);
  if (authError) return authError;

  const user = (req as any).user;

  const { id } = await context.params;
  const post = await Post.findById(id)
    .populate("author", "_id fullname")
    .populate("comments.author", "_id fullname")
    .lean();

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const result = {
    ...post,
    isLiked: (post as any).likes?.some(
      (likeId: any) => likeId.toString() === user.userId
    ),
  };

  return NextResponse.json(result);
}
