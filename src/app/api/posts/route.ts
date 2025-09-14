/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";

import dbConnect from "@/lib/dbConnect";
import { authMiddleware } from "@/lib/auth";
import Post from "@/models/Post";

export async function GET(req: NextRequest) {
  await dbConnect();

  const authError = await authMiddleware(req);
  if (authError) return authError;

  const user = (req as any).user;

  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1", 10);
  const limit = parseInt(url.searchParams.get("limit") || "10", 10);
  const skip = (page - 1) * limit;
  const days = parseInt(url.searchParams.get("days") || "0", 10);
  const search = url.searchParams.get("search")?.trim() || "";

  const filter: any = {};

  if (days > 0) {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - days);
    filter.createdAt = { $gte: fromDate };
  }

  if (search) {
    filter.content = { $regex: search, $options: "i" };
  }

  const [total, posts] = await Promise.all([
    Post.countDocuments(filter),
    Post.find(filter)
      .populate("author", "_id fullname")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
  ]);

  const result = posts.map((post: any) => ({
    ...post,
    isLiked: post.likes?.some(
      (likeId: any) => likeId.toString() === user.userId
    ),
  }));

  return NextResponse.json({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    data: result,
  });
}

export async function POST(req: NextRequest) {
  await dbConnect();

  const authError = await authMiddleware(req);
  if (authError) return authError;

  const author = (req as any).user;

  const { content } = await req.json();

  const post = await Post.create({
    content,
    author: author.userId,
  });

  return NextResponse.json(post, { status: 201 });
}
