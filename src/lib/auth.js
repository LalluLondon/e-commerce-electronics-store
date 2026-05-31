import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { encrypt, decrypt } from "./jwt";

const ADMIN_EMAIL = "admin@techbite.com";
const ADMIN_PASSWORD = "Admin@123";
const AUTH_COOKIE = "session"; // merged cookie name

export async function hashPassword(password) {
  return await bcrypt.hash(password, 10);
}

export async function verifyPassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

// Kept for backward compatibility with existing Admin routes if any
export async function authenticateAdmin(email, password) {
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return {
      id: "admin-001",
      email: ADMIN_EMAIL,
      name: "Admin User",
      role: "ADMIN",
    };
  }
  return null;
}

export async function createSession(user) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const session = await encrypt({ ...user, expires });

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, session, {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  
  // also clear legacy admin_session if it exists to prevent conflicts
  cookieStore.delete("admin_session");
  
  return session;
}

export async function getSession() {
  const cookieStore = await cookies();
  // Check new session format first, fallback to old admin_session format just in case
  let token = cookieStore.get(AUTH_COOKIE)?.value;
  
  if (!token) {
    token = cookieStore.get("admin_session")?.value;
    if (!token) return null;
    
    // Legacy base64 parsing fallback
    try {
      const data = JSON.parse(atob(token));
      if (data.exp < Date.now()) return null;
      return data;
    } catch {
      return null;
    }
  }

  // Decrypt new format
  return await decrypt(token);
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, "", {
    expires: new Date(0),
    path: "/",
  });
  cookieStore.delete("admin_session");
}
