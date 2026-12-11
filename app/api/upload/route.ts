import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { v2 as cloudinary } from "cloudinary";
import { authOptions } from "@/lib/auth";

export const runtime = "nodejs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Admin only. Vercel functions accept ~4.5 MB bodies, so keep images under 4 MB.
export async function POST(req: Request) {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const file = (await req.formData()).get("file");
  if (!(file instanceof File) || !file.type.startsWith("image/") || file.size > 4_000_000)
    return NextResponse.json({ error: "Upload an image under 4 MB." }, { status: 400 });
  const buf = Buffer.from(await file.arrayBuffer());
  const url = await new Promise<string>((resolve, reject) =>
    cloudinary.uploader
      .upload_stream({ folder: "taste-haven/products", resource_type: "image" }, (e, r) => (e || !r ? reject(e) : resolve(r.secure_url)))
      .end(buf)
  );
  return NextResponse.json({ url });
}
