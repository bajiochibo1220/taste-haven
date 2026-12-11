import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { rateLimit } from "./ratelimit";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(creds, req) {
        const ip = (req.headers?.["x-forwarded-for"] as string | undefined)?.split(",")[0] ?? "unknown";
        if (!rateLimit(`login:${ip}`, 5, 15 * 60_000)) return null;
        if (!creds?.email || !creds?.password) return null;
        const admin = await prisma.admin.findUnique({ where: { email: creds.email } });
        if (!admin || !(await bcrypt.compare(creds.password, admin.password))) return null;
        return { id: admin.id, email: admin.email };
      },
    }),
  ],
};
