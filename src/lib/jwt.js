import { SignJWT, jwtVerify } from "jose";

const AUTH_SECRET = process.env.JWT_SECRET || "techbite-admin-secret-key-2024";
const key = new TextEncoder().encode(AUTH_SECRET);

export async function encrypt(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);
}

export async function decrypt(input) {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    return null;
  }
}
