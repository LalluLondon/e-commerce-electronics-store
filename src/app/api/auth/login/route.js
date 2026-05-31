import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyPassword, createSession, authenticateAdmin } from "@/lib/auth";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check if it's the static admin
    const adminUser = await authenticateAdmin(email, password);
    if (adminUser) {
      await createSession({ userId: adminUser.id, role: adminUser.role, name: adminUser.name, email: adminUser.email });
      return NextResponse.json({ success: true, redirect: "/admin" }, { status: 200 });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const isValid = await verifyPassword(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Create secure session
    await createSession({ userId: user.id, role: user.role, name: user.name, email: user.email });

    return NextResponse.json({ success: true, redirect: "/account/dashboard" }, { status: 200 });
  } catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
