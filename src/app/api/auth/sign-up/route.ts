import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";

export async function POST(req: Request) {
  await dbConnect();
  const { email, username, fullname, password } = await req.json();

  const existing = await User.findOne({ email });
  if (existing) {
    return NextResponse.json(
      { message: "Email already exists" },
      { status: 400 }
    );
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({
    email,
    username,
    fullname,
    password: hashed,
  });

  return NextResponse.json({
    message: "Sign up successful",
    data: {
      _id: user._id,
      email: user.email,
      username: user.username,
      fullname: user.fullname,
    },
  });
}
